const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');
const express = require('express');
const app = express();

const port = 8000;

const connection = mysql.createConnection({
    host : 'localhost',
    user:'root',
    database:'sigma',
    password:'Mniysk@2006'
});

let getRandomUser = () =>{
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
  ];
}

let q = "INSERT INTO fakedata (id,username,email,password) VALUES ?";

let data = [];
for(let i=1;i<=100;i++){
  data.push(getRandomUser());
}


try{
  connection.query(q,[data],(err,result) =>{
    if(err) throw err;
    console.log(result);
    
  });
}catch(err){
    console.log(err);
}
connection.end();


app.listen(port,(res,req) => {
  console.log('app is running')
});

