// Note: `type` creates a named shape for objects — reusable across function signatures
// when the types are repeated in the samw formet that time we make a type where we define all the perameter types 
type ChaiOrder={
    type:string;
    sugar:number;
    strong:boolean;
};
// Exp1- types are define inner the function 
function makechai(order:{type:string;sugar:number;strong:boolean}){
    console.log(order)

}

// Note: Named type ChaiOrder is cleaner — the function param uses the type alias instead of inline
// types are define using the type method 
function serveChai(order:ChaiOrder){
    console.log(order)

}

// costomizze type ko implement nhi kr skte hai 

// Exp 1
type ChaiOrder3={
    name:string;
    sugar:number;
    strong:boolean;
};

// Note: `implements` enforces that the class has all required properties from the interface
class Masala implements ChaiOrder3 {
    name = "masala chai";
    sugar = 2;
    strong = true;

}

// Exp 2 - we see we have an error => 
type Size = "small" | "large"

// A class can only implement an object type or intersection of object types with statically known members.

// class Chai implements Size {
//     size:"small"="small"
// }


// We use the strict define values in the function 
// Note: Union type restricts values to exact strings — type-safe enum alternative
function orderChai (t:Size){
    console.log(t)
}

// Exp 3 - also we do not define the union value in the class 
type Responce = {ok:true} | {ok:false}

// Error => A class can only implement an object type or intersection of object types with statically known members.


// class Res implements Responce {
//     ok:boolean=true;
// }

// Combine type 
// Note: `type` alias uses `&` to merge two types — intersection requires all properties from both
type res1 ={responce1 :number}
type res2 = {responce2 : number}

// type that holds the res1 and res2 type values 
// Note: `&` creates an intersection type — FinalRes must have BOTH responce1 AND responce2
type FinalRes = res1 & res2

// exp 4 a
function Responce (t:FinalRes){
    console.log(t)
}

// exp4 b 
const cup :FinalRes = {
    responce1 : 4,
    responce2 : 5
}
// exp4 c 
class Resp2 implements FinalRes{
    responce1 = 4;
    responce2 = 5;
}


// readonly values => After first time initialization we Cannot assign to 'appName' because it is a read-only property.

// Note: `readonly` prevents reassignment after initialization — enforced at compile time, not runtime
type Config = {
    readonly appName :string
    version :number 
}

const  cfg:Config ={
    appName:"my web app",
    version:3
}

// Get the error because we cant add values after initialization 
// cfg.appName = "appname"