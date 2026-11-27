let arr = [{
    name : "adam",
    marks:98
},{
    name : "bob",
    marks:89
},{
    name : "charlie",
    marks:92
}];
console.log("forEach method");

function print (student){
    console.log(student.name);
    console.log(student.marks);
};

arr.forEach(print);

// arr.forEach((student) => {
//     console.log(student.marks);
// });
console.log("map method");

let arr2 = [1,2,3,4,5];

let double = arr2.map((el) =>el**2);

console.log(double);


console.log("filter method");

let num = [1,2,3,4,5];
let even = num.filter((el) => el%2 === 0);
console.log(even);

let max = num.reduce((max,el) =>{
    if(el > max){
        return el;
    } else{
        return max;
    };
});

console.log(`Maximum: ${max}`);




