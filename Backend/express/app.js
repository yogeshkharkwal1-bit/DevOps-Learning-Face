const express = require('express');
const app = express();
// Note: Creates an Express app instance — the foundation for defining routes and middleware

let port = 8000;

// Note: Binds the server to a port and starts listening for incoming HTTP requests
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

// No1 - Listen on the specified port
// No2 - Req Pass  
// app.use((req, res, ) => {
//     // for send a output to the client
//     // res.send("server running");

// Exp2 - pass A object

//     // res.send({
//     //     name:"yogesh",
//     //     age:23
//     // });

// Exp3 - pass a html code

//     const code = ("<h1>Hello, Express!</h1>");
//     res.send(code);
// });

// No3 - Req Routing
app.get("/",(req,res) => {
    // Note: Route handler for GET / — sends a plain text response to the client
    res.send("you visited the home page")
});

app.get("/nav",(req,res) => {
    // Note: Route handler for GET /nav — demonstrates a secondary static route
    res.send("you visited the nav page")
});

app.get("/about",(req,res) => {
    // Note: Route handler for GET /about — another example of a static GET route
    res.send("you visited the about page")
});

app.get("/contact",(req,res) => {
    // Note: Route handler for GET /contact — returns same text as home (likely a typo to fix later)
    res.send("you visited the home page")
});

// jbh koi bhi route name match na kare to us time pe 

// app.get("{*path}", (req, res) => {
//     res.send("Page not found");
// });


// No4 - Req Params and suitable responce 
// Note: Route with URL params — extracts username and id from the URL path dynamically
app.get("/:username/:id", (req, res) => {
    let {username,id} = req.params;
    // Note: Uses the captured username param to send a dynamic welcome message
    res.send(`Welcome ${username} to this platform`);
});
