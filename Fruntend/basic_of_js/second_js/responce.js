// let arr = [1,2,3,4,5];
// let arr2 = [1,2,3,4,5];
// newarr = [...arr, ...arr2];

// console.log(newarr);


// #spred method
const data ={
    email :"abc.email.com",
    passward: "your_password_here"
};

const datacopy = {...data,id:123};

console.log(datacopy);


// #rest method

function sum(...args){
    squre = [];
    return args.forEach((el) => sum + el);
}

console.log(sum(1,23,345,215));


// #destructure 
// all other names are stored in others array


let names = ['tony','steve','bruce','bruv','charlie'];
let [winner,runnerup,...others] = names;

console.log(winner);
console.log(runnerup);
console.log(others);

// #destructure in object

let student ={
    name:"Adam",
    age:24,
    class:"10th",
    subjects: ['maths','science','english'] ,
    username: "adam123",
    password: "your_password_here"
};
let {username:user,password:pass} = student;
console.log("the username is :",user);
console.log("the password is :",pass);


function arrSqure(...args){
    squre = [];
    args.forEach((el) => squre.push(el*el));
    return squre;
}

console.log(arrSqure(1,23,345,215));


function mapping(...args){
    newArr = args.map((el) => el+5);
    return newArr;
}

console.log(mapping(1,23,345,215));



function filtered(...args){
    newArr = args.filter((el) => el == el.toUpperCase());
    return newArr;
}

console.log(filtered("hello", "WORLD", "javascript"));



let student2 ={
    name:"Adam",
    age:24,
    class:"10th",
    subjects: ['maths','science','english'] ,
    username: "adam123",
    password: "your_password_here"
};

let student3 ={
    name:"Bob",
    age:24,
    class:"10th",
    subjects: ['maths','science','english'] ,
    username: "bob123",
    password: "your_password_here"
};

studentData = {...student2,...student3};
console.log(studentData);
