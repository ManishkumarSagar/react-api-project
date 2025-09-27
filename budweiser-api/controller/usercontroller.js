const mongo= require('../config/mongoose-connect');
const multer= require('multer');
exports.userlist= async (request,response)=>{
    const allusersdata= await mongo.find();
    response.send(JSON.stringify({"message":allusersdata}))
};

exports.singleuserlist= async (request,response)=>{
    const userid= request.params.id;
    const userdata= await mongo.findById(userid);
    response.send(JSON.stringify({"message":userdata}))
};

exports.registration= (request,response)=>{
    let regformdata= {"firstname":request.body.firstname,"lastname":request.body.lastname,
        "mobileno":request.body.mobileno,"email":request.body.email,"password":request.body.password};
    let mydatabase= mongo(regformdata);
    mydatabase.save();
    response.send(JSON.stringify({message:mydatabase}))
};

exports.login= async (request,response)=>{
    let email1= request.body.email;
    let password= request.body.password;
    const userdata= await mongo.findOne({email:email1});
    // response.send(JSON.stringify({"message":userdata}))
    if(!userdata){
        response.send(JSON.stringify({"message":'email not found'}))
    }else
    if(userdata.password !== password){
        response.send(JSON.stringify({"message":'password is not correct'}))
    }else{
        response.send(JSON.stringify({"message":userdata}))
    }
};

exports.userdelete= async (request,response)=>{
    const userid= request.params.id;
    await mongo.findByIdAndDelete(userid);
    response.send(JSON.stringify({"message":'data deleted successfully'}))
};

exports.userupdate= async (request,response)=>{
    let updatelist= {"firstname":request.body.firstname,"lastname":request.body.lastname,
        "mobileno":request.body.mobileno,"email":request.body.email,"password":request.body.password}
    const userid= request.params.id;
    const mydata= await mongo.findByIdAndUpdate(userid,updatelist);
    response.send(JSON.stringify({"message":mydata}))
};

const storage= multer.diskStorage({
    destinations:(req,file,cb)=>{cb(null,'./images')},
    filename:(req,file,cb)=>{cb(null,file.originalname)}
});
exports.uploadimage= multer({storage:storage}).single('image');