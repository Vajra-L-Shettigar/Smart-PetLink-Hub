from flask import Flask, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from bson import ObjectId
import numpy as np
from sklearn.neighbors import NearestNeighbors

app = Flask(__name__)
CORS(app)

# MongoDB connection
client = MongoClient("mongodb://127.0.0.1:27017/")
db = client["petadopt"]

pets_col = db["pets"]
categories_col = db["categories"]
requests_col = db["adopt_requests"]

# -----------------------------------------------------------
# Utility: Convert pet document to JSON serializable format
# -----------------------------------------------------------
def serialize_pet(doc):
    return {
        "_id": str(doc["_id"]),
        "name": doc.get("name"),
        "DOB": doc.get("DOB"),
        "breed": doc.get("breed"),
        "age": doc.get("age"),
        "price": doc.get("price"),
        "gender": doc.get("gender"),
        "description": doc.get("description"),
        "image": doc.get("image"),
        "adoptstatus": doc.get("adoptstatus"),
        "vaccination": doc.get("vaccination"),
        "date": doc.get("date"),
        "category": str(doc.get("category")),
        "category_name": doc.get("category_name")
    }


# -----------------------------------------------------------
# Encode gender and vaccination
# -----------------------------------------------------------
def encode_gender(g):
    return 0 if g.lower() == "male" else 1

def encode_vaccination(v):
    return 1 if v.lower() == "yes" else 0


# -----------------------------------------------------------
# FIXED FUNCTION — Build ML Feature Matrix For KNN
# -----------------------------------------------------------
def build_feature_matrix():
    pets = list(pets_col.find({}))

    if not pets:
        return None, None, None

    # ---- FIXED BREED MAPPING ----
    unique_breeds = list({p.get("breed", "") for p in pets})
    breeds = {b: idx for idx, b in enumerate(unique_breeds)}

    # Category mapping
    unique_cats = {str(cat["_id"]): idx for idx, cat in enumerate(categories_col.find({}))}

    feature_list = []
    pet_ids = []

    for pet in pets:
        pet_ids.append(pet["_id"])

        category_id = unique_cats.get(str(pet.get("category")), 0)
        breed_id = breeds.get(pet.get("breed"), 0)

        # Convert strings → integers
        try:
            age_val = int(pet.get("age", "0"))
        except:
            age_val = 0

        try:
            price_val = int(pet.get("price", "0"))
        except:
            price_val = 0

        gender_val = encode_gender(pet.get("gender", "Male"))
        vacc_val = encode_vaccination(pet.get("vaccination", "Yes"))

        feature_vector = [
            category_id,
            breed_id,
            age_val,
            price_val,
            gender_val,
            vacc_val
        ]

        feature_list.append(feature_vector)

    feature_matrix = np.array(feature_list)

    return feature_matrix, pet_ids, pets


# -----------------------------------------------------------
# NEW USER fallback: ALL available pets (Not Paid)
# -----------------------------------------------------------
def get_all_available_pets():
    paid_pets = set(r["petId"] for r in requests_col.find({"status": "Paid"}))

    pets = pets_col.find({"_id": {"$nin": list(paid_pets)}})

    results = []
    for pet in pets:
        cat = categories_col.find_one({"_id": pet["category"]})
        pet["category_name"] = cat["name"] if cat else None
        results.append(serialize_pet(pet))

    return results


# -----------------------------------------------------------
# MAIN HYBRID RECOMMENDATION ENDPOINT
# -----------------------------------------------------------
@app.route("/recommend/<userId>", methods=["GET"])
def recommend_pets(userId):

    try:
        user_obj_id = ObjectId(userId)
    except:
        return jsonify({"error": "Invalid User ID"}), 400

    #Fetch user's adoption requests (except Paid)
    user_reqs = list(requests_col.find({
        "userId": user_obj_id,
        "status": {"$ne": "Paid"}
    }))

    # NEW USER → return ALL available pets
    if len(user_reqs) == 0:
        return jsonify({
            "userId": userId,
            "is_new_user": True,
            "recommendations": get_all_available_pets()
        })

    # 2️⃣ Identify user's adopted categories + pets
    user_categories = set()
    user_pets = []

    for req in user_reqs:
        pet = pets_col.find_one({"_id": req["petId"]})
        if pet:
            user_categories.add(pet["category"])
            user_pets.append(pet)

    # 3️⃣ Collaborative Filtering → categories adopted by others
    other_reqs = list(requests_col.find({"status": {"$ne": "Paid"}}))
    other_categories = set()

    for req in other_reqs:
        if req["userId"] == user_obj_id:
            continue

        pet = pets_col.find_one({"_id": req["petId"]})
        if pet:
            other_categories.add(pet["category"])

    recommend_categories = list(other_categories - user_categories)

    # 4️⃣ KNN MODEL — Pet Similarity
    feature_matrix, pet_ids, pets_full = build_feature_matrix()

    knn_model = NearestNeighbors(n_neighbors=3, metric='euclidean')
    knn_model.fit(feature_matrix)

    similar_pet_ids = set()

    for pet in user_pets:
        index = pet_ids.index(pet["_id"])
        distances, indices = knn_model.kneighbors([feature_matrix[index]])

        for idx in indices[0]:
            similar_pet_ids.add(pet_ids[idx])

    # 5️⃣ Final filtering: remove Paid pets
    paid_pets = set(r["petId"] for r in requests_col.find({"status": "Paid"}))

    final_recommendations = []

    # Add collaborative category-based pets
    if recommend_categories:
        cat_pets = pets_col.find({
            "category": {"$in": recommend_categories},
            "_id": {"$nin": list(paid_pets)}
        })

        for pet in cat_pets:
            cat = categories_col.find_one({"_id": pet["category"]})
            pet["category_name"] = cat["name"] if cat else None
            final_recommendations.append(serialize_pet(pet))

    # Add KNN similar pets
    for pid, pet in zip(pet_ids, pets_full):
        if pid in similar_pet_ids and pid not in paid_pets:
            cat = categories_col.find_one({"_id": pet["category"]})
            pet["category_name"] = cat["name"] if cat else None
            final_recommendations.append(serialize_pet(pet))

    # Remove duplicates
    unique = {}
    for pet in final_recommendations:
        unique[pet["_id"]] = pet

    return jsonify({
        "userId": userId,
        "recommendations": list(unique.values())
    })

if __name__ == "__main__":
    app.run(port=5005, debug=True)
