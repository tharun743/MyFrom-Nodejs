
const express = require("express")
const bodyparser=require("body-parser")
const mongoose = require("mongoose")
const dotenv=require("dotenv")
const emplyeeRoutes=require("./routes/employeeRoutes")
const app = express()
const PORT = process.env.PORT || 5000;
const cors = require("cors");
app.use(cors());
dotenv.config()
app.use(bodyparser.json())
app.use('/employe',emplyeeRoutes)
mongoose.connect(process.env.MONGOURL)
.then(()=>{
    console.log("Mogosse Connceted")
})
.catch((error)=>{
    console.log(error)

})
app.listen(PORT,()=>{
    console.log("Server Running ")
})