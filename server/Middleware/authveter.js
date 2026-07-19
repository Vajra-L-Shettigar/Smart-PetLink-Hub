const jwt = require("jsonwebtoken");
const SECRETE_KEY = "ADOPTION";

const authVet = (req,res,next)=>{
    const token = req.header("auth-token");
    if(!token){
        return res.status(401).json({ error: "Token not found" }); 
    }

    try{
        const vetid = jwt.verify(token, SECRETE_KEY);
        req.vet = vetid;
        next();
    }catch(err){
        return res.status(401).json({ error: "Invalid token" });
    }
};

module.exports = authVet;
