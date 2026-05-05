// oop-class-object

// class Animal {
//     name:string;
//     species: string;
//     sound:string;
//     constructor(name:string,species:string,sound:string){
//         this.name =name;
//         this.species =species;
//         this.sound = sound;
//     }
//     makeSound(){
//         console.log(`The${this.name} is making sound:${this.sound}`);
//     }
// }

//  parameter property
class Animal {
   
    constructor( public name:string, public species:string, public sound:string){
       
    }
    makeSound(){
        console.log(`The ${this.name} is making sound: ${this.sound}`);
    }
}

const Dog = new Animal(" dogesh", "dog", "ghew ghew" );
const Cat = new Animal("Cat Vai", "Cat", "meaw meaw" );
 Dog.makeSound()