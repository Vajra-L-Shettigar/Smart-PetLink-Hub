
const CategorySchema = require('../Model/category')
    const Insert = async(req,res)=>{

        try{
            console.log(req.body,"mydata")
        const {name,description} = req.body;
        const category = new CategorySchema({

            name:name,
            description:description
            

        });

        const savedCat = await category.save();
        console.log(savedCat)
        res.send(savedCat)
    }catch(err){

        console.log(err)

    }
    }

    const View =async(req,res)=>{
        try{
            const data = await CategorySchema.find();
            console.log(data);
            res.json(data)
        }catch (error){
            console.log(error)
        }
    }
    
    const SingleView = async(req,res)=>{
        try{
            console.log("hi")
         let category = await CategorySchema.findById(req.params.id)
         if(!category){
            console.log("category not found with this id");
            res.json({
                success:false,
                message:"category not found with id",

            });
         }else{
            res.json({
                success:true,
                message:"category details fetched succeccfully",
                data:category,

            });

         }
        }catch(error){
            console.log(error)

        }
    }
   

    const Delete = async(req,res)=>{
        try{
            let data = await CategorySchema.findById(req.params.id);

            if(!data){
                console.log("Data not found with this id");
                return res.status(484).send("data does not exists wiht this id")
            }else{
                data= await CategorySchema.findByIdAndDelete(req.params.id);
                console.log("data deleted successfully");
                res.json({"success":true,"deleted data":data})

                
            }

        }catch(error){
            console.error("some error occured"+error);
            res.status(500).json("some internal error!!")

        }
        
    }

    const Update = async(req,res)=>{
        try {
            let id = req.params.id;
            const { name,description}= req.body;
            let Updatedata = await CategorySchema.findById(id);
            if(!Updatedata){
                return res.json({ success: false,message:" data is not found"})
            }
            let newData ={}
            if(name){newData.name = name}
            if(description){newData.description = description}
            let Updatestatus = await CategorySchema.findByIdAndUpdate(id, {$set: newData},{new:true})
            res.json({success:true,Updatestatus})
            console.log("updated successfully")
        }catch(error){
            res.json({success:false,message:"internal server error"})
            console.log(error)
        }
    }
    module.exports={Insert,View,SingleView,Delete,Update}