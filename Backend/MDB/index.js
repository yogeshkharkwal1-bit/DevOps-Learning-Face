const express = require("express");
const app = express();
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const path = require('path');
require("dotenv").config();

const port = 8000;
const Chat = require("./models/chat.js")

app.use(express.urlencoded({extended:true }));
app.use(express.json());

app.use(methodOverride("_method"))
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
// style.css yahin rakho: public/css/style.css  ->  browser mein /style.css se milegi
app.use(express.static(path.join(__dirname,"public/css")));

// async route mein error aaye to server crash na ho, error handler tak pahunch jaye
const wrapAsync = (fn) => (req, res, next) => fn(req, res, next).catch(next);


main()
    .then(() =>{
        console.log("successfully conntected");
    })
    .catch((err) => console.log(err));

async function main(){
    await mongoose.connect(process.env.MONGO_URL);
}


// newest chat sabse upar (social feed jaisa)
app.get("/chats" , wrapAsync(async (req,res) => {
    let chats = await Chat.find().sort({ created_at: -1 });
    res.render("index.ejs",{chats});
}));

app.get("/chats/new",(req,res) => {
    res.render("newchat.ejs");
});

// we call the Chat function frun method file 
app.post("/chats" , wrapAsync(async (req,res) => {
    let {from ,msg,to} = req.body;
    let newChat = new Chat ({
        from :from,
        msg:msg,
        to: to,
        created_at :new Date()
    });
    // save hone ka wait karo, tab redirect karo, warna naya chat list mein kabhi-kabhi nahi dikhta
    await newChat.save();
    console.log("successfully saved");
    res.redirect("/chats");
}));


app.get("/chats/:id/edit", wrapAsync(async (req,res) => {
    let {id} = req.params;
    let chat = await Chat.findById(id);
    if (!chat) return res.status(404).send("Chat not found");
    res.render("edit.ejs",{chat});
}));

app.put("/chats/:id" , wrapAsync(async (req,res) =>{
    let {id} =  req.params;
    let {newMsg} = req.body;
    let updateChat = await Chat.findByIdAndUpdate(
        id ,{msg:newMsg},
        {new:true,runValidators:true}
    );
    if (!updateChat) return res.status(404).send("Chat not found");

    console.log(updateChat)
    res.redirect("/chats");
}));


app.delete("/chats/:id" , wrapAsync(async (req,res) =>{
    let {id} =  req.params;
    let deleteChat = await Chat.findByIdAndDelete(id);

    console.log(deleteChat);
    res.redirect("/chats");
}));


// sabse last mein: koi bhi error yahin aayega
app.use((err, req, res, next) => {
    console.log(err);
    if (err.name === "CastError") return res.status(404).send("Chat not found");
    res.status(500).send("Something went wrong");
});


app.listen(port,(req,res) =>{

    console.log("server started at port : ", port);
});
