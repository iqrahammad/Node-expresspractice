const http =require("http");
http.createServer((request,response)=>{
response.write("My first Sever");
response.end();
}).listen(3000);