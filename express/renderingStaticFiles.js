const express = require('express');
const app =express();
const path =require("path");
const public=path.join(__divname,"public");
app.use(express.static(public));
app.get("/",(req,res)=>{
res.sendFile(`${public}/index.html`);
})
app.get("/services",(req,res)=>{
    res.sendFile(`${public}/services.html`);
})
app.get("/about",(req,res)=>{
    res.sendFile(`${public}/about.html`);
})
app.listen(3000,()=>{
    console.log("Server is running on port 300");
});