/* url parsing : mechanism to extract info from url route */

import http from 'http';
import url from 'url';

const urlRoute="<h2>Click to redirect!!!</h2><a href='/home'>Home</a><br/><br/><a href='/about'>About</a><br/><br/><a href='/contact'>Contact</a><br/><br/><a href='/service'>Service</a><br/><br/><a href='/register'>Register</a><br/><br/><a href='/login'>Login</a>";

http.createServer((req,res)=>{
 const urlObj=url.parse(req.url,true);
 //console.log(urlObj);
 var msg;   
 if(urlObj.pathname=="/" || urlObj.pathname=="/home")
    msg="<h1>/ or /home url invoked</h1>";
 else if(urlObj.pathname=="/about")
    msg="<h1>/about url invoked</h1>";
 else if(urlObj.pathname=="/contact")
    msg="<h1>/contact url invoked</h1>";   
 else if(urlObj.pathname=="/service")
    msg="<h1>/service url invoked</h1>";
 else if(urlObj.pathname=="/register")
    msg="<h1>/register url invoked</h1>";
 else if(urlObj.pathname=="/login")
 {
    const users=urlObj.query;
    console.log("Username :",users.username);
    console.log("Password :",users.password);  
    msg="<h1>/login url invoked</h1>";
 }
 else
    msg="<h1>Invalid url invoked</h1>";
 res.write(msg+urlRoute);
 res.end();
}).listen(8081);
console.log("Server invoked at port http://localhost:8081");    
