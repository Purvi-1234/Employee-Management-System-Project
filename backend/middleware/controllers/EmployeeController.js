const EmployeeModel = require("../Models/EmployeeModel");

const createEmployee = async (req, res) => {
    try {
        const body = req.body;
        body.profileImage = req.file ? req.file.path : null; // Fixed optional chaining
        console.log(body);

        const emp = new EmployeeModel(body);
        await emp.save();

        res.status(201).json({
            message: "Employee created",
            success: true, // Fixed typo
            employee: emp, // Return created employee
        });

    } catch (err) {
        res.status(500).json({
            message: "Internal server error",
            success: false, // Fixed typo
            error: err.message, // Return only error message
        });
    }
};

const getAllEmployees = async (req, res) => {
    try {


        let { page, limit, search } = req.query;

        // Set default values if they are not provided
        page = parseInt(page) || 1;
        limit = parseInt(limit) || 5;

        // Calculate the number of documents to skip
        const skip = (page - 1) * limit;

        // Build the search criteria
        let searchCriteria = {};
        if (search) {
            searchCriteria = {
                name: {
                    $regex: search,
                    $options: 'i' // case insensitive
                }
            }
        }

      


        const totalEmployees= await EmployeeModel.countDocuments(searchCriteria);

        const emps= await EmployeeModel.find(searchCriteria)
        
        .skip(skip)
        .limit(limit)
        .sort({ updatedAt: -1 });


         
          const totalPages = Math.ceil(totalEmployees / limit);


        res.status(200).json({
            message: "All Employees",
            success: true, // Fixed typo
            data: {
                employees: emps,
                pagination: {
                    totalEmployees,
                    currentPage: page,
                    totalPages,
                    pageSize: limit
                }
            }
        });

    } catch (err) {
        res.status(500).json({
            message: "Internal server error",
            success: false, // Fixed typo
            error: err.message, // Return only error message
        });
    }



    
};


const getEmployeeById = async (req, res) => {
    try {

        const {id} = req.params;
        const emp = await EmployeeModel.findOne({_id: id}); // Fetch all employees

        res.status(200).json({
            message: "Get Employees Details",
            success: true, // Fixed typo
            data: emp, // Corrected variable reference
        });

    } catch (err) {
        res.status(500).json({
            message: "Internal server error",
            success: false, // Fixed typo
            error: err.message, // Return only error message
        });
    }



    
};


const deleteEmployeeById = async (req, res) => {
    try {

        const {id} = req.params;
        const emp = await EmployeeModel.findOneAndDelete({_id: id}); 

        res.status(200)
        .json({
            message: "Employee Deleted",
            success: true, // Fixed typo
          
        });

    } catch (err) {
        res.status(500).json({
            message: "Internal server error",
            success: false, // Fixed typo
            error: err.message, // Return only error message
        });
    }
};




    const updateEmployeeById = async (req, res) => {
        try {
            const {name,phone,email,salary,department} = req.body;
            const {id} = req.params;
             let updateData={
                name,phone,email,salary,department,updatedAt: new Date()
             }

             if(req.file){
                updateData.profileImage = req.file.path;
             }


             const updateEmployee = await  EmployeeModel.findByIdAndUpdate(
             id,
             updateData,
             {new: true}
             )

             if(!updateEmployee){
                return res.status(404).json({message: 'Employee Not Found'});
             }
    
           
    
            res.status(200)
            .json({
                message: "Employee updated",
                success: true, // Fixed typo
                data: updateEmployee
            });
    
        } catch (err) {
            res.status(500).json({
                message: "Internal server error",
                success: false, // Fixed typo
                error: err.message, // Return only error message
            });
        }
    };

    





module.exports = {
    createEmployee,
    getAllEmployees,
    getEmployeeById,
    deleteEmployeeById,
    updateEmployeeById
};
