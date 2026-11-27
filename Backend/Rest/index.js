const express = require('express');
const methodOverride = require("method-override")
const app = express();
const path = require("path");
const port = 8000;
const {v4:uuidv4 } = require('uuid')

app.use(express.urlencoded({extended:true }));
app.use(methodOverride("_method"))

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));

let posts = [
    {
        id:uuidv4(),
        username:"demo user",
        content :"i am learing a backend rest topic"
    },
    {
        id:uuidv4(),
        username:"rahul singh",
        content :"i am learing a fruntend "
    },
    {
        id:uuidv4(),
        username:"manish singh",
        content :"i am learing a AI"
    },
]

// show all posts 
app.get("/posts" ,(req,res) =>{
    res.render("index.ejs",{posts:posts});
});

// create a new user 
app.get("/posts/new" ,(req,res) =>{
    res.render("new.ejs");
});


// add the new user to the data base 
// redirect krte time Api ki url send krte hai ,na ki file name
app.post("/posts" ,(req,res) =>{
    let {username , content} =req.body;
    let id = uuidv4();
    posts.push({id,username , content});
    res.redirect("/posts?notice=created");

})

// // Show the single post
app.get("/posts/:id" ,(req,res) =>{
    let {id} = req.params ;
    console.log(id);
    let post = posts.find((p) => id === p.id);
    res.render("show.ejs",{post:post})
});

// to edit our post 
app.patch("/posts/:id" ,(req,res) =>{
    let {id} = req.params ;
    let newContent = req.body.content;
    let post = posts.find((p) => id === p.id);
    post.content = newContent;
    console.log(post);
    res.redirect("/posts?notice=edited");
});


app.get("/posts/:id/edit" ,(req,res) =>{
    let {id} = req.params ;
    let post = posts.find((p) => id === p.id);
    res.render("edit.ejs",{post});
});


// Delete postt 
app.delete("/posts/:id" ,(req,res) =>{
    let {id} = req.params ;
    posts = posts.filter((p) => id !== p.id);
    res.redirect("/posts?notice=deleted");
});

app.listen(port,() =>{
    console.log(`app is running at port: ${port}`);
});