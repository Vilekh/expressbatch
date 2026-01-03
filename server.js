/* http module : it is used to implement server side for 
web based application */

import http from 'http';

const server = http.createServer((request,response)=>{
 response.write("<h1>Welcome to world of Node server</h1>");
 response.end();
});

server.listen(8081,(error)=>{
 if(error)
    console.log(error);
 else
    console.log("Server invoked at port http://localhost:8081");    
});
