// making object using the type 
let phone:{
    name:string;
    price:number
}

phone = {
    name:"apple",
    price:20000
}

// Exp2
// making type and use it to another type 
type Item = {name:string , quantity:number}
type Address = {location:string , pin:number}

type order = {
    id:number,
    items:Item[],
    address:Address

}

// EXP3
// Partial onjects ,we have a choise to paas the data optionaly
type chai = {
    name:string,
    price:number,
    isHot?:boolean

}

const updateChai = (updates:Partial<chai>) =>{
    console.log("updating",updates)
}

// pass only one value but we do not get error because of the partial 
updateChai({price:34})


// Exp4
type cofee = {
    name?:string,
    price?:number,
    isHot?:boolean

}
// Required => all values are compulsory to define
const updateCofee = (updates:Required<cofee>) =>{
    console.log("updating",updates)
}

// All values are optional but because of the required method we get an error 
// updateCofee({price:34})  


// Exp5
type TV = {
    name?:string,
    price?:number,
    isHot?:boolean

}
// when we only need some of the values that time we use the pick 
type updateTV = Pick<TV, "name" | "price">;

const TvInfo : updateTV={
    name:"sony",
    price:30000
}

// Exp6
type Food = {
    name:string,
    price:number,
    ingrediant:string,
    isHot?:boolean
}
// The Omit method we use when we need to hide some values of the type
type Public = Omit<Food ,"ingrediant">;

const information:Public={
    name:"sony",
    price:30000

}

