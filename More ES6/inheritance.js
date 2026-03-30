class Animal{
    constructor(name,age){
        this.name=name;
        this.age=age;
    }
    eat(){
        console.log(`${this.name} is eating`);
    }
}

class Dog extends Animal{
    constructor(name, age, bread){
        super(name,age);
        this.bread=bread;
    }
    bark(){
        console.log(`${this.name} is barking`);
    }
}
class Cat extends Animal{
    constructor(name, age, color){
        super(name,age);
        this.color=color;
    }
    bark(){
        console.log(`${this.name} is barking`);
    }
}

const dog1= new Dog('coffee',25,'deshi');
console.log(dog1)
dog1.eat()


const cat1=new Cat('Cutie',21,'Bluish')
console.log(cat1)