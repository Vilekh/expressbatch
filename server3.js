import http from 'http';

/*request : it is object used to handle upcoming request on server
& used for url routing , path checking , method handelling , 
data proccess etc. */     
 
http.createServer((req,res)=>{
 res.write("<h1>Welcome to world of Node server , http request</h1>");
 //console.log(req.url);
 console.log(req.method);
 res.end();
}).listen(8081);
console.log("Server invoked at port http://localhost:8081");    
