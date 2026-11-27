class Person {
    constructor (name, age){
        console.log("Person class" );
        this.name = name ,
        this.age = age
    }

    talk (){
        console.log(`hello ${this.name}`)
    }
}


class Student extends Person {
    constructor(name,age,marks){
        console.log("Student class" );

        super (name,age);
        this.marks =  marks
        console.log(`you got ${marks} marks `);
}
}

class Teacher extends Person {
    constructor(name,age,sub){
        console.log("Teacher class" );
        super (name,age);
        this.sub =  sub;
        console.log(`I am a ${sub} teacher`);
}
}

