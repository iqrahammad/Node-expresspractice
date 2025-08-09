const express = require('express');
const app = express();
app.get("/home",(req,res)=>{
    res.send("<h1>Welcome to home page</h1>")

})
app.get("/data",(req,res)=>{
res.send([
    {name: "Ahmed", age: 9},
    {name: "Ahmer", age: 10},
    {name: "Ahaan", age: 11}
]);
})
app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})