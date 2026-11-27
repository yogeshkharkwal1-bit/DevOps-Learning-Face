const express = require("express");
const app = express();
const ExpressError = require("./ExpressError")


// middleware that create a layer that secure there route for security and check authentication
app.use("/api",(req,res,next) => {
    let {token} = req.query;
    if(token === process.env.ACCESS_TOKEN){
        next ();
    }
    throw new ExpressError(401,"ACCESS DENIED");
});

app.get("/api", (req,res) => {
    res.send("data");
});

app.get("/admin",(req,res) =>{
    throw new ExpressError(403,"Access to admin is Forbidden");
});

// this error handling middleware works for every route who use the ExpressError class 
app.use((err,req,res,next) => {
    console.log(".....ERROR......");
    let {status,message} = err;
    res.status(status).send(message);
    
});

// for 404 port
app.use((req,res) => {
    res.status(404).send("page not found");
});

app.listen(8000, () => {
    console.log("app is listining");
});