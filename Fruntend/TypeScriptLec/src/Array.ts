
// Note: Basic systax for array declear 
const chaiFlavour:string[] = ["masala","adrak"]
const price:number[] = [10,20]

// Note: `Array<T>` is the generic form — equivalent to `T[]`, useful for complex types
const rating:Array<number> = [2,12,]

// Note: `type` creates a named shape for objects — reusable across the codebase
type Chai={
    name:string;
    price:number
}

// Note: Array of objects — each element must match the Chai type
const menu:Chai[] = [
    {name:"masala",price:15},
    {name:"garlik" ,price:30}
]

// Note: `readonly` arrays cannot be mutated (no push/pop) — enforced at compile time
const cities:readonly string[] = ["delhi","mumbai"]

// multi dimentional array 
const table:number[][] = [
    [1,2,3],
    [2,31,4]
]

// tupple example ,we put the input with same sequence in the tupple and also add a optional perameter

let chaiTuppple:[string,number,boolean?];
chaiTuppple = ["masala",20]

// read only tupple 
// const location:readonly [number,number] = [12,12]

// another option 
const chaiItems:[name:string,price:number] = ["masala",12]


// using the enum property,that ensure only those values are in the tupple 
enum Cupsize {
    SMALL,
    MEDIUM,
    LARGE
}

const size = Cupsize.SMALL
const size2 = Cupsize.MEDIUM
const size3 = Cupsize.LARGE

// predefine the values 
enum ChaiType {
    MASALA = "masala",
    GINGER = "ginger"
}

function makeChai(type:ChaiType){
    console.log('Making ${type}')
}

makeChai(ChaiType.GINGER)