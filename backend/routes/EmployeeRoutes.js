const express = require('express');
const { createEmployee, getAllEmployees, getEmployeeById,deleteEmployeeById,updateEmployeeById} = require('../Controllers/EmployeeController'); 
const { cloudinaryFileUploader } = require('../Middlewares/FileUploader');

const router = express.Router();

router.get('/', getAllEmployees); 
router.post('/', cloudinaryFileUploader.single('profileImage'), createEmployee);

router.put('/:id', cloudinaryFileUploader.single('profileImage'), updateEmployeeById);

router.get('/:id', getEmployeeById); 
router.delete('/:id', deleteEmployeeById); 

module.exports = router;




