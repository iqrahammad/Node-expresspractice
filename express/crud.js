const dbconnection = require('./confg/dbconnection');
const userModel = require('./Models/usermodel');

dbconnection();

// Create
// const addUser = async ()=>{
//     try{
//         await userModel.insertOne({
//             name:"hajra",
//             email:"hajra@gmail.com"
//         });
//         console.log("User added successfully");

//     }
//     catch(err){
//         console.log(err);
//     }
// }
// addUser();
//read
const getUser = async ()=>{
    try{
        const users = await userModel.find();
        console.log(users);
    }
    catch(err){
        console.log(err);
    }
}
getUser();