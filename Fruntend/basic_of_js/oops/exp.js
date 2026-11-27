class Box{
    constructor(name,l,b){
        this.name = name,
        this.l = l,
        this.b = b;
    }
    area (){
        let area = this.l * this.b;
        console.log(`box area is ${area}`)
    }
}


class Square extends Box{
    constructor(a){
        super("square" ,a,a);

    }

    area (){
        let area = this.l * this.b;
        console.log(`Square area is ${area}`)
    }
}

class Ractangle extends Box {
    constructor(a,b){
        super("ayat",a,b);
    }

    area (){
        let area = this.l * this.b;
        console.log(`area of a ayat is ${area}`)
    }
}


let sq1 = new Ractangle(4,6);
sq1.area();