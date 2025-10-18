const mongoose= require("mongoose")

const myformSchema= new mongoose.Schema({
   name:{
    type:String,
    required: true
   },
    email:{
    type:String,
    required: true
   },
     phone:{
    type:Number,
    required: true
   },
     city:{
    type:String,
    required: true
   }
})
const Employee = mongoose.model("Employee", myformSchema);


module.exports=Employee