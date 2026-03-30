class Vehicle{
    #tin                //encapsulated means private that is only accecible in the class
    constructor(type){
        this.type=type;
        this.#tin='152Ad566';
    }
    getThis(){
        console.log(this);
        
    }
    getTin(){
        return this.#tin;
    }
    
}
const car1=new Vehicle('Bus')
car1.getThis()
console.log(car1.getTin())