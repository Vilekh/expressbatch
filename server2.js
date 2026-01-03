import http from 'http';

//response : it is a callback parameter which will used to handle response of callback , to end response proccess end() is used
//to handle multiple response header is used   
 
http.createServer((req,res)=>{
 res.writeHead(200,{"Content-Type":"text/html"});
 //res.write("hello");
 res.write("<h1>Welcome to world of Node server</h1>");
 res.write("<h1>This is server side working</h1>");
 console.log(req);
 res.end();
}).listen(8081);
console.log("Server invoked at port http://localhost:8081");    
