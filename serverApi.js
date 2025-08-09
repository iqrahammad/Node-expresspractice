const http =require("http");
http.createServer((request,response)=>{
    response.writeHead(200,{"content-type":"application/Json"});
    response.write(JSON.stringify(
        [
            {name:"Ahmed",age:9},
            {name:"Ahmer",age:10},
            {name:"Ahaan",age:11}
        ]
    ))
    response.end()
}).listen(2000);