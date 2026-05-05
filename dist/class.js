"use strict";
// oop-class-object
Object.defineProperty(exports, "__esModule", { value: true });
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
    name;
    species;
    sound;
    // name:string;
    // species: string;
    // sound:string;
    constructor(name, species, sound) {
        this.name = name;
        this.species = species;
        this.sound = sound;
        // this.name =name;
        // this.species =species;
        // this.sound = sound;
    }
    makeSound() {
        console.log(`The${this.name} is making sound:${this.sound}`);
    }
}
const Dog = new Animal(" dogesh", "dog", "ghew ghew");
const Cat = new Animal("Cat Vai", "Cat", "meaw meaw");
Dog.name;
//# sourceMappingURL=class.js.map