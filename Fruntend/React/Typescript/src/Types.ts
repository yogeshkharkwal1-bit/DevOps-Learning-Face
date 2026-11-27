class Chai{
    // Note: `static` belongs to the class itself, not instances — accessed via Chai.shopname
    static shopname = "ksj"
    flavour :string;
    price:number

    // constructor(flavour:string,price:number){
    //     this.flavour=flavour,
    //     this.price = price
    // }

    // Note: Constructor runs when `new Chai(...)` is called — assigns passed values to instance properties
    constructor(flavour:string,price:number){
        this.flavour=flavour,
        this.price = price
    }
}



