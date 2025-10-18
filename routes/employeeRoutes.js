

const express = require("express")
const router = express.Router()
const employeeController= require("../controllers/myformControllers")
const employeeModel=require("../models/Employee")

// Methods we work in Routes Get post put/patch delete

router.post('/add-emply',employeeController.createEmployee)

module.exports=router

