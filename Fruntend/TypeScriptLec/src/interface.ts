// Note: `interface` defines a contract for objects — classes can `implements` it unlike `type`
interface Order5 {
    name:string;
    sugar:number;
    strong:boolean;
};

// Note: `implements` enforces that the class has all properties defined in the interface
class masala implements Order5 {
    name = "masala chai";
    sugar = 2;
    strong = true;

}

// Note: Interfaces also support union types as property values — restricting size to "small" or "large"
// Example 2 
interface CupSize{
 size : "small" | "large"

}

class Chai2 implements CupSize {
   size:"small"="small"
}
