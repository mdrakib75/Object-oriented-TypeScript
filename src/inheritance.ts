class Person{
name:string;
    age:number;
    address:string;
    constructor(name:string, age:number, address:string){
        this.name =name;
        this.age =age;
        this.address =address;
    }
    // method 
    getSleep(numOfHour:number){
        console.log(`${this.name} sleep ${numOfHour} hour`)
    }
}



class Student extends Person{
}
 const student = new Student("Rakib", 22,"Dhaka");
 student.getSleep(7)



class Teacher extends Person{
    designation:string //extra property
    constructor(name:string, age:number, address:string,designation:string){
        super(name,age,address);
        this.designation =designation; 
    }
    // own method
    takeClass(numOfclass:number){
        console.log(`${this.name} ${numOfclass} hour class nai`)
    }
    }
 const teacher = new Teacher("Smart Teacher", 27,"America", "Senior Teacher");
 teacher.takeClass(3)