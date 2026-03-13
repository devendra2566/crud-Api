const express=require('express')
const app=express()
app.use(express.json())
let user=[
    {    
        id:1,
        name:123,
      
    },   {    
        id:2,
        name:345,
       
    }

]

app.get('/',(req,res)=>{
    res.send('day 2 api is runnning')
})

app.get('/user',(req,res)=>{
    res.json(user)
})

app.post('/user',(req,res)=>{
    const newUser={
        id:user.length+1,
        name:req.body.name
    }

    user.push(newUser)
    res.json(user)
})

app.delete('/user/:id',(req,res)=>{
let id=parseInt(req.params.id)
let userData=   user.filter((item)=>item.id!==id)
user=userData
res.json({
        message:"User deleted successfully",
        data:user
    })

    
})

app.listen(3000,()=>{
    console.log('port is running on 3000')
})