const person={
    name:'Nobin',
    title:'vaya',
    age:38,
    proffession:'Bekar',
    family:{
        fatherName:'poresh',
        siblings:4
    }
}
// const jsonData=JSON.stringify(person);
// console.log(jsonData)

// const planData=JSON.parse(jsonData)
// console.log(planData)

/** Fetch */

// fetch('url')
// .then(res=>res.json())
// .then(data=>console.log(data))     //.then define a chainy method

// const keys=Object.keys(person)
// const values=Object.values(person)


//simple task to do some function over two  array of objects
//created a new array with first array value and added also a new objects elements & do filter and also added on a previous array
const arrays=[
    {name:"kawa", title:"kaader", age:52, money:20000},
    {name:"halim", title:"vau", age:40, money:40000},
    {name:"dalim", title:"kaw", age:30, money:30000},
    {name:"alim", title:"vau", age:20, money:50000},
    {name:"kolim", title:"kaader", age:45, money:70000},
]

const newData={
    name:"aansh",
    title:"roy",
    age:25,
    money:35000
}
const newArray=[...arrays,newData]

const remainingPerson=arrays.filter(manush=>manush.title!=='vau')
const newArrayRemain=[...remainingPerson,newData]
console.log(newArrayRemain)