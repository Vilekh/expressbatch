//UI page loading
//To handle files in response we use fs module

import http from 'http';
import fs from 'fs';

http.createServer((req,res)=>{
 fs.readFile("./views/demo.html",(err,data)=>{
    if(err)
        res.write("<h1>Resource Not Found</h1>");
    else
        res.write(data);
    res.end();   
 });   
}).listen(8081);
console.log("Server invoked at port http://localhost:8081");    
