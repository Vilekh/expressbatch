// url routing & method checking

import http from 'http';
import url from 'url';

const urlRoute="<h2>Click to redirect!!!</h2><a href='/home'>Home</a><br/><br/><a href='/about'>About</a><br/><br/><a href='/contact'>Contact</a><br/><br/><a href='/service'>Service</a><br/><br/><a href='/register'>Register</a><br/><br/><a href='/login'>Login</a>";

http.createServer((req,res)=>{
 const urlObj=url.parse(req.url,true);
 var msg;   
 if(urlObj.pathname=="/" || urlObj.pathname=="/home")
    msg="<h1>/ or /home url invoked</h1>";
 else if(urlObj.pathname=="/about")
    msg="<h1>/about url invoked</h1>";
 else if(urlObj.pathname=="/contact")
    msg="<h1>/contact url invoked</h1>";   
 else if(urlObj.pathname=="/service")
 {   
    if(req.method=="GET")
        msg="<h1>/service url invoked & method GET</h1>";
    else if(req.method=="POST")
        msg="<h1>/service url invoked & method POST</h1>";
    else if(req.method=="PATCH")
        msg="<h1>/service url invoked & method PATCH</h1>";
    else if(req.method=="DELETE")
        msg="<h1>/service url invoked & method DELETE</h1>";
    else 
        msg="<h1>/service url invoked & method Anonymous</h1>";
 }
 else if(urlObj.pathname=="/register")
    msg="<h1>/register url invoked</h1>";
 else if(urlObj.pathname=="/login")
    msg="<h1>/login url invoked</h1>";
 else
    msg="<h1>Invalid url invoked</h1>";
 res.write(msg+urlRoute);
 res.end();
}).listen(8081);
console.log("Server invoked at port http://localhost:8081");    
