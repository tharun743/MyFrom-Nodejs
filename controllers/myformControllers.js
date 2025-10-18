
const Employee=require('../models/Employee')

const createEmployee= async(req,res)=>{
    try{
        const{name,email,phone,city}=req.body
        const employe = new Employee({
            name,
            email,
            phone,
            city,
        })
        await employe.save()
        res.status(201).json({message:"data save"})
        
    }
    catch(error){
        console.log(error)
        res.status(500).json({message:"server error"})

    }

}
module.exports={createEmployee}