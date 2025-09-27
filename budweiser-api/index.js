const express= require('express');
const app= express();
const cors= require('cors');
const port= 9898;
app.get('/',(request,response)=>{
    response.send("hiii, I am a dynamic server")
});

app.use(cors({
    origin:'http://localhost:3000',
    methods: ['GET','POST','PUT','DELETE'],
    credentials: true
}));

app.use(express.json());
app.use('/user',require('./routes/userroutes'));
app.listen(port,()=>{
    console.log(`server runs at ${port}`)
});