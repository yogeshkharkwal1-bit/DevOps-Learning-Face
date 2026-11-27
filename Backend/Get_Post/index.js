const express = require("express");
const app = express();
// Note: Creates an Express app to handle GET and POST requests at /register
const path = require("path");

const port = 8080;

// Note: Middleware to parse URL-encoded form data so req.body contains POST fields
app.use(express.urlencoded({extended:true}));
// Note: Middleware to parse JSON request bodies — needed before reading req.body for JSON payloads
app.use(express.json());

app.listen(port, ()=>{
    console.log(`Server is running on port ${port}`);
});


// Note: GET /register — data comes via query string (visible in URL)
app.get("/register",(req,res) => {
    let {user,password} = req.query;
    // Note: Query params are extracted from req.query, not req.body
    res.send(`Get req accepted for user: ${user}, password: ${password}`);
});

// Note: POST /register — data comes in the request body (hidden from URL)
app.post("/register",(req,res) => {
    let {user,password} = req.body;
    // Note: Body params are extracted from req.body, not req.query — more secure for passwords
    res.send(`Post req accepted for user: ${user}, password: ${password}`);
});