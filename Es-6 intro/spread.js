const numbers=[87,8,5,91]
// console.log(numbers)
// console.log(...numbers)

const max1=Math.max(21,30,1,2,9,55,111);
const max2=Math.max(...numbers)

console.log(max2)

// const first=[1,2,3,4]
// const second=first
// second.push(6);
// console.log(first)

const first=[1,2,3,4]
const second=[...first]
const third=[...first,97,45,12]
second.push(6);
// console.log(first)
// console.log(second)
// console.log(third)

const ages=[45,45,1]
const prices=[98,65,45]
const all=[...ages, 5555, ...prices]

const person={name:'permission',age:25}
const employee={designation:'dev', ...person}
console.log(employee)

// const total=(a,b,c)=>a+b+c;
// const result=total(45,65,21)
// const digits=[78,55,66]
// total(...digits)