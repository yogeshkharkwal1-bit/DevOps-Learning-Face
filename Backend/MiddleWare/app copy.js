const express = require("express");
const app = express();

// MIDDLEWARE = special type of function that are run before the server send res to the client 

// middleware for all 
app.use((req,res,next) => {
    console.log(req.method);
    // next method is run the next req 
    return next();
});

// root route
app.get("/", (req,res) => {
    res.send("hi there,i am root");
});

app.get("/random", (req,res) => {
    res.send("hello");
});


// middleware that create a layer that secure there route for security and check authentication
app.use("/api",(req,res,next) => {
    let {token} = req.query;
    if(token === process.env.ACCESS_TOKEN){
        next ();
    }
    res.send("ACCESS DENIED");
});


app.get("/api", (req,res) => {
    res.send("data");
});


// route for clear the error-handling concept 
app.get("/err", (req,res) => {
    abcd = abcd ;
});

// for error handling - here the err is targeted to the error route not err msg
app.use((err,req,res,next) => {
    console.log(".....ERROR......");
    next(err);
});


// if the all pages are not work or the route is path is unknwn that time this code run 
// for 404 port
app.use((req,res) => {
    res.send("page not found");
});

app.listen(8000, () => {
    console.log("app is listining");
});



// Example 2 for middleware 
