import express from 'express';

const app = express()
const PORT= 5000

app.use(express.json())

app.listen(PORT, ()=>{
    console.log(`Listening on port: ${PORT}`)
    console.log("Something to display")
})

app.post("/users",(req, res)=>{
    const {name, password, email} = req.body

    if(!password){
        res.status(404).json({
            message:"Password is not provided"
        })
        return;
    }
    console.log(name, password, email)
    res.json({
        user:{
            name,
            email
        }
    }).status(201)
})


app.get("/", (req,res)=>{
    res.json({
        message:"Hello, it's me Elyah :)"
    })
})


