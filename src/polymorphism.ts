class Person{
    getSleep(){
        console.log(`I am a person .Sleep 10 hour `);
    }
}

class Student extends Person {
    getSleep(){
        console.log(`I am a student .Sleep 7 hour `)
    }
}

class Teacher extends Person {
    getSleep(){
        console.log(`I am a Teacher . Sleep 6 hour `)
    }
}

const getSleepHour = (param:Person) => {
    param.getSleep();
}

const person1 = new Person()
const person2 = new Student()
const person3 = new Teacher()
// getSleepHour(person1)

class Shape {
    getArea(): number {
        return 0
    }
}

class Circle extends Shape {
    radius:number;
    constructor(radius:number) {
        super()
        this.radius = radius
    }
    getArea(): number {
        return Math.PI*this.radius*this.radius;
    }
}
class Rectangle extends Shape {
    height:number;
    width:number
    constructor(height:number,width:number) {
        super()
        this.height = height;
        this.width = width;
    }
    getArea(): number {
        return this.height * this.width
    }
}

const getArea = (param:Shape) => {
   console.log( param.getArea());
}

const shape1 = new Shape();
const shape2 = new Circle(2);
const shape3 = new Rectangle(10,20);

getArea(shape3);
