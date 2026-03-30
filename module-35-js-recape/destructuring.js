const friends=['hero alom', 'hena', 'minaa']

// const element1=friends[0]
// const element2=friends[1]
// const element3=friends[2]
// console.log(element1,element2,element3)    //Manual printing

//console.log(...friends)                    //spread operator

/***destructuring process */
// const [element1,element2,element3]=friends
// console.log(element1,element2,element3)

/**Object destructuring */
const person={
    name:'Nobin',
    title:'vaya',
    age:38,
    proffession:'Bekar'
}
const {name,title,age,proffession}=person
console.log(age)