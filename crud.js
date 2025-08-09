const fs = require('fs');
const path = require('path');
const crudPath = path.join(__dirname, 'crud');
const filePath = `${crudPath}/crud.txt`;

//create
// fs.writeFileSync(filesPath, 'This is a CRUD file.');
//read
// fs.readFile(filePath,"utf-8",(err,data)=>{
//     console.log(data.toString());
// })
//update
// fs.appendFile(filePath,"inNodeJs",(err)=>{
//     if(!err){
//         console.log("File updated successfully.");
//     }
// })
//delete
fs.unlinkSync(filePath);