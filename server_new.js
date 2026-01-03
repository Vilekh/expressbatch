//UI page loading
//To handle files in response we use fs module

import http from 'http';
import fs from 'fs';

http.createServer((req,res)=>{
 try {   
  var data=fs.readFileSync("./views/demo11.html");
 }
 catch {
  var data="<h1>Resource not found</h1>";   
 }
 res.write(data);
 res.end();   
}).listen(8081);
console.log("Server invoked at port http://localhost:8081");    
