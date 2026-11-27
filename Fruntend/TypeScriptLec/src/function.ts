// function ke values ka type kya hoga
// Note: Both params are typed — TypeScript will error if wrong types are passed (unlike JS)
function makeChai (type:string , cups:number){
    console.log(`making ${cups} cups of ${type}`)
}
makeChai("masala",3)

// Note: `:number` after the params declares the return type — compile-time guarantee of the return value
function getChaiPrice():number{
    return 25
}

// Note: `void` means the function returns nothing (not even undefined) — common for side-effect-only functions
function logChai():void {
    console.log("order chai")
}

// Note: `?` makes a parameter optional — callers can omit it without a type error
function OrderChai(name?:string) {
    console.log("order chai")
}

// if we have multiple perameters that time we pass the optional perameter in the last of the function 
function teacher(rollnum:number,age:number,name:string,salary?:number) {
    console.log("order chai")
}

// default parameters
function student(name:string ="rakesh") {
    console.log("order chai")
}

function employee (about:{type:string; name:string; age:number;}):number{
    return 4
}