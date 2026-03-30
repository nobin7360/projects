/**
 * class --> template
 * properties
 * method
 * object
 * 
 * 
 */

class Player{
    constructor(name,age){
        this.name=name;
        this.age=age;
        this.location='thakurgaon'
        //console.log('calling the constructor method',name);
    }
    goal(){
        console.log('score a goal')
    }
    getTeamName(){
        return 'barca'
    }
}
const player1=new Player('My boy',21)
console.log(player1)
// player1.goal();
