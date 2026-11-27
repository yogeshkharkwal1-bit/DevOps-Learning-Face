const { faker } = require('@faker-js/faker');
const methodOverride = require("method-override")
const mysql = require('mysql2');
const express = require('express');
const app = express();
const path = require('path')
const {v4:uuidv4 } = require('uuid')
require('dotenv').config();

const port = 8000;
app.use(express.urlencoded({extended:true }));
app.use(express.json());

app.use(methodOverride("_method"))
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));


const connection = mysql.createConnection({
    host : process.env.DB_HOST,
    user: process.env.DB_USER,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD
});

let getRandomUser = () =>{
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
  ];
}

// Home Route 
app.get(("/"),(req,res) =>{
  let q = "SELECT count(*) FROM fakedata";

  try{
    connection.query(q,(err,result) =>{
      if(err) throw err;
      let count = result[0]["count(*)"];
      res.render("home.ejs",{count});
    });
  }catch(err){
      console.log(err);
      res.send("some error occure in the code");

  }
});

// Get the all User Data 
app.get("/user" ,(req,res) =>{
  let q = "SELECT * FROM fakedata";

  try{
    connection.query(q,(err,users) =>{
      if(err) throw err;
      res.render("users.ejs" ,{users})
    });
  }catch(err){
      console.log(err);
      res.send("some error occure in the code");

  }
});

// Edit Route 
app.get("/user/:id/edit" ,(req,res) =>{
  let {id} = req.params;
  let q =`SELECT * FROM fakedata WHERE id='${id}'`;
  try{
    connection.query(q,(err,result) =>{
      if(err) throw err;
      let user = result[0];
      res.render("edit.ejs" ,{user})
    });
  }catch(err){
      console.log(err);
      res.send("some error occure in the code");

  }
});

// Update Route
app.patch("/user/:id" ,(req,res) =>{
   let {id} = req.params;
   let {password:formPass ,username:newusername } = req.body;
  let q =`SELECT * FROM fakedata WHERE id='${id}'`;
  try{
    connection.query(q,(err,result) =>{
      if(err) throw err;
      let user = result[0];
      console.log(user.password);
      if (formPass != user.password){
          res.send("wrong password")
      }else{
        let q2 =`UPDATE fakedata SET username='${newusername}' WHERE id = '${id}' `;
        connection.query(q2 ,(err,result) =>{
          if(err) throw err;
          res.send(result);
        });
      }
    });

  }catch(err){
      console.log(err);
      res.send("some error occure in the code");

  }
});

app.get("/newuser" ,(req,res ) =>{
  res.render("newuser.ejs");
});

app.post("/newdata" ,(req,res) =>{
    let id = uuidv4();
    let {username,password,email} = req.body;
    let q = `INSERT INTO fakedata (id, username, password, email) VALUES (?, ?, ?, ?)`;
    
    // Values ko array mein pass karein
    let values = [id, username, password, email];
  try{
    connection.query(q,values,(err,result) =>{
      if(err) throw err;
      res.redirect("/user")
    });
  }catch(err){
      console.log(err);
      res.send("some error occure in the code");

  }
});

app.delete("/user/:id" ,(req,res) =>{
   let {id} = req.params;
  let q =`DELETE FROM fakedata WHERE id='${id}'`;
  try{
    connection.query(q,(err,result) =>{
      if(err) throw err;
      res.redirect("/user");
    });

  }catch(err){
      console.log(err);
      res.send("some error occure in the code");

  }
});




app.listen(port,(req,res) => {
  console.log('app is running');
});


