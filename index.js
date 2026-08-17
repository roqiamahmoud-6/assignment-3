const fs=require("node:fs")
const path =require("node:path")
const express = require("express");
const app = express();
let data= JSON.parse(fs.readFileSync("user.json","utf-8"));

app.delete("/user/:Id",(req,res,next)=>{
   const idExist =data.find((dataa)=>{
    return req.params.Id ==dataa.id
   })
    if (idExist){
     data = data.filter((dataa)=>{
        return req.params.Id != dataa.id
    })
    fs.writeFileSync("user.json",JSON.stringify(data,null,2),"utf-8");
     res.send("user removed successfully")
   }else{
    res.send("user not found")
   }
   
    next();
})

app.get("/user/getByName",(req,res,next)=>{
    let orderdData =data.filter((dataa)=>{
       return req.query.name==dataa.name 
    })
    res.send(JSON.stringify(orderdData))

    next()
})

app.get("/user",(req,res,next)=>{
    res.send (JSON.stringify(data))
    next()
})

app.get("/user/filter",(req,res,next)=>{
    const minAge = req.query.minage ;
    const dataBYage =data.filter((dataa)=>{
      return minAge < dataa.age
   })
   res.send(JSON.stringify(dataBYage))
   next()
})

app.get("/user/:id",(req,res,next)=>{
    const dataBYid =data.find((dataa)=>{
      return req.params.id == dataa.id
   })
   res.send(JSON.stringify(dataBYid))
   next()
})

app.use(express.json())

app.post("/user" , (req,res,next)=>{
    const emailExict=data.find((dataa)=>{
        return req.body.email === dataa.email;
    })
    if(!emailExict) {
      const newdata=req.body;
      data.push(newdata)
     fs.writeFileSync("user.json",JSON.stringify(data,null,2),"utf-8");
     res.send("user added successfully")
   
    }else{
        res.send("email already exist")
    }
    next()
})
app.patch("/user/:Id",(req,res,next)=>{
    const userData = data.find((dataa)=>{
        if(req.params.Id == dataa.id){
            return dataa
        }
    })
    if(userData){
      if(req.body.name){
        userData.name=req.body.name
      } if(req.body.age){
        userData.age=req.body.age
      } if(req.body.email){
        userData.email=req.body.email
      }
      fs.writeFileSync( "user.json",JSON.stringify(data, null, 2),"utf-8" )
       res.send("User updated successfully");
    }else{
        req.send("user not found")
    }
    next()
   
})

app.use((req,res)=>{
    console.log("invalid")
})


app.listen(3002,()=>{
    console.log("server was created ")
})