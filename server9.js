// Node app with template pages

import http from 'http';
import url from 'url';
import fs from 'fs';

http.createServer((req,res)=>{
 const urlObj=url.parse(req.url,true);
 var data;   
 if(urlObj.pathname=="/" || urlObj.pathname=="/home")
    data=fs.readFileSync("./views/home.html");
 else if(urlObj.pathname=="/about")
    data=fs.readFileSync("./views/about.html");
 else if(urlObj.pathname=="/contact")
    data=fs.readFileSync("./views/contact.html");   
 else if(urlObj.pathname=="/service")
    data=fs.readFileSync("./views/service.html");
 else if(urlObj.pathname=="/register")
    data=fs.readFileSync("./views/register.html");
 else if(urlObj.pathname=="/login")
    data=fs.readFileSync("./views/login.html");
 else
    data=fs.readFileSync("./views/pnf.html");
 res.write(data);
 res.end();
}).listen(8081);
console.log("Server invoked at port http://localhost:8081");    
