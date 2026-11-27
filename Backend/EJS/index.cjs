const express = require("express");
const app = express();
const path = require("path");

let port = 8000;

// #use the public page for css and js files
app.use(express.static(path.join(__dirname,"/public/css")));
app.use(express.static(path.join(__dirname,"/public/js")));

// #use the views page for html pages
app.set("view engine", "ejs");
app.set("views",path.join(__dirname,"/views"));

app.get("/",(req,res) => {
    res.render("home.ejs");
});

app.get("/ig/:userData", (req, res) => {
    let { userData } = req.params;
    const instaData = require("./data.json");
    const data = instaData[userData];

    if (data) {
        res.render("instagram.ejs", { data });
    } else {
        res.render("error.ejs"); // Or send a 404 response
    }
});

// app.get("/dice",(req,res) => {
//     let number = Math.floor(Math.random()*6)+1;
//     res.render("dice.ejs",{number});
// });


app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

