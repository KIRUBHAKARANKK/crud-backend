const express=require('express');
const app=express()
const users=require('./sample.json');
const cors=require('cors')
const fs=require('fs');

app.use(express.json());
//dispaly all users
app.use(
    cors({
        origin:"http://localhost:5173",
        methods:["GET","POST","PATCH","DELETE"],
    })
);
app.get('/users',(req,res)=>{
    return res.json(users);
})
//delete user detail
app.delete("/users/:id",(req,res)=>{
    let id=Number(req.params.id);
    let filteredusers=users.filter((user)=>user.id !== id);
    fs.writeFile("./sample.json",JSON.stringify(filteredusers),(err,data)=>{
        return res.json(filteredusers);
    })
})
app.post("/users",(req,res)=>{
    let {name,age,city}=req.body;
    if(!name ||!age ||!city){
        res.status(400).send({message:"all feilds required"});
    }
    let id=Date.now();
    users.push({id,name,age,city});
    fs.writeFile("./sample.json",JSON.stringify(users),
        (err,data)=>{
              return res.json({"message": "user detail added success"});
        });
    
});

//update user
    app.patch("/users/:id",(req,res)=>{
        let id=Number(req.params.id);
    let {name,age,city}=req.body;
    if(!name ||!age ||!city){
        res.status(400).send({message:"all feilds required"});
    }
   let index=users.findIndex((user)=>user.id==id);
   users.splice(index,1, {...req.body});
    fs.writeFile("./sample.json",JSON.stringify(users),
        (err,data)=>{
              return res.json({"message": "user detail updated success"});
        });
    
});


const port=8000;
app.listen(port,(err,res)=>{
    console.log(`app is runnning in port ${port}`)
})