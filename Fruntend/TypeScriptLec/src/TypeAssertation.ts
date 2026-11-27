// WHEN WE FORCEFULLY PUT THE TYPE IN THE VALUES CALLED : TYPE ASSERTION 


// We forse fully define the type 
let responce:any = "42";
let numLength:number = (responce as string).length

// Example2
type  book = {
    name:string
}

// when we forcefully define the data type {type book} => thats helps for get suggection
let bookString = `{"name":"one thing"}`
let bookObject = JSON.parse(bookString) as book

console.log(bookObject)

// Example 3 , in the  input element we define the input type that helps to get sugection
// Note: `as HTMLInputElement` asserts the DOM element type — gives you .value, .focus() etc. without casting
const inputElementElement = document.getElementById("username") as HTMLInputElement 


// DIFFERENT BETWEEN ANY AND UNKNOWN 

// usecase of any => in the any type we simply write the uppercase method and can not get error in the code time
let value:any 

value = "aman"
value = [13,3,4,5]
value = 3.4
// value.toUpperCase()

// usecase of unknown => in the unknown type we can not write the uppercase method and get error 
let value2:unknown 

value2 = "aman"
value2 = [13,3,4,5]
value2 = 3.4
// value2.toUpperCase()
if(typeof value2 === "string"){
    value2.toUpperCase ();
}

// we forsefully assertation the error to ERROR type 
try {
    
} catch (error) {
    if(error instanceof Error){
        console.log("error",error)
    }
    
}