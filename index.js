require("dotenv").config()
const express = require ("express")
const app = express();


app.use(express.json());
app.use (express.urlencoded({extended:true}));


const db = require('./app/config/Db')
db()


const apirouter= require ("./app/router/apirouter")
 app.use("/api",apirouter)




const port = process.env.PORT || 5009;

 app.listen(port , ()=>{

    console.log(`Server Running at ${port}`)
 }) 