const mongoose= require("mongoose");
mongoose.connect("mongodb://localhost:27017/budweiser",{});
const userSchema= {
    firstname: String,
    lastname: String,
    mobileno: String,
    email: String,
    password: String,
    salary: String,
    role: String,
    designation: String,
    image:String
};
const mongo= mongoose.model('buds',userSchema);
module.exports= mongo;