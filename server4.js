/* url routing : it is a mechanism to redirect from one application url to another , used to create web applications */

import http from 'http';

const urlRoute="<h2>Click to redirect!!!</h2><a href='/home'>Home</a><br/><br/><a href='/about'>About</a><br/><br/><a href='/contact'>Contact</a><br/><br/><a href='/service'>Service</a><br/><br/><a href='/register'>Register</a><br/><br/><a href='/login'>Login</a>"

http.createServer((req,res)=>{
 var msg;   
 if(req.url=="/" || req.url=="/home")
    msg="<h1>/ or /home url invoked</h1>";
 else if(req.url=="/about")
    msg="<h1>/about url invoked</h1>";
 else if(req.url=="/contact")
    msg="<h1>/contact url invoked</h1>";   
 else if(req.url=="/service")
    msg="<h1>/service url invoked</h1>";
 else if(req.url=="/register")
    msg="<h1>/register url invoked</h1>";
 else if(req.url=="/login")
    msg="<h1>/login url invoked</h1>";
 else
    msg="<h1>Invalid url invoked</h1>";
 res.write(msg+urlRoute);
 res.end();
}).listen(8081);
console.log("Server invoked at port http://localhost:8081");    
