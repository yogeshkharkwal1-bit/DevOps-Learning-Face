const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');

const connection = mysql.createConnection({
    host : 'localhost',
    user:'root',
    database:'sigma',
    password:'Mniysk@2006'
});


// let q = "INSERT INTO user(id,username,email,password) VALUES ?";
// let user = [
//         ["123a" ,"aman123a","aman@123a" , "123a"],
//         ["123b" ,"aman123b","aman@123b" , "123b"],
//         ["123c" ,"aman123c","aman@123c" , "123c"],
// ];



try{
  connection.query(q,[user],(err,result) =>{
    if(err) throw err;
    console.log(result);
    
  });
}catch(err){
    console.log(err);
}
connection.end();


let getRandomUser = () =>{
  return {
    id: faker.string.uuid(),
    username: faker.internet.username(),
    email: faker.internet.email(),
    password: faker.internet.password(),
  };
}

