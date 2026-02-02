/*const http=require('http');
const server=http.createServer((req,res)=>{
    if(req.url=="/home"){
        res.end("welcome to home page");
    }

    if(req.url=="/profile")
    {
        res.end("welcome to profile page");
    }
});
server.listen(3000);*/
const express=require('express');
const app=express();
app.get('/',(req,res)=>{
    res.send("this is from expres ...........---------")

});
app.get('/profile',(req,res)=>{
    res.send("this is profile page");
});
app.get('/home',(req,res)=>{
    res.send("this is home page");
});
app.listen(8000,()=>{
    console .log("the port is running 8000");
});