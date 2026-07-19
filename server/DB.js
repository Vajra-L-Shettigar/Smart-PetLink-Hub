const mongoose = require("mongoose");

const ConnectURL = "mongodb://127.0.0.1:27017/petadopt";

const ConnectToMongoDb = async ()=>{
    try {
        await mongoose.connect(ConnectURL);
        console.log("Connection to mongo is a success");
    } catch (error) {
        console.log("Connection to mongo is Unsuccessful",error);
        
    }
};

module.exports = ConnectToMongoDb;


// Module description
// Name: Rashmi M
// Project title: FurEverCare – Pet Adoption and Veterinary System
// 1. ADMIN
//  Login
//  Manage Users (Pet Seekers, Vets)
//  Manage Pet Listings
//  View & Approve Adoption Requests
//  Monitor Forum & Blog Content
//  View Reports and Feedback
// 2. VETERINARIAN
//  Login
//  View Appointments
//  Manage Schedule & Availability
//  Access Patient History
//  View Feedback
// 3. PET SEEKER ( USER)
//  Register & Login
//  Browse & Apply for Pet Adoptions
//  Book Veterinary Appointments
//  Read Blogs & Ask in Forum
//  Report Lost/Found Pets
//  Make Payments for Services
//  Give Ratings & Feedback