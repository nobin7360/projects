const numbers = [4,5,8,6,2]
// const doubled = [];
// for (const num of numbers) {
//     const result =num*2;
//     doubled.push(result);
// }

// const doubleIt = x => x*2;
// const doubled = numbers.map(doubleIt)

const doubled = numbers.map(x=>x*2) 
const square = numbers.map( x => x*x);

const friends = ['Nobin', 'rony', 'Zony']

const nameLengths = friends.map(name => name.length)
const firstLetter = friends.map(first => first[0].toLocaleUpperCase())
const resultString = friends.map(stFirst => {
    stFirst.toLocaleUpperCase();
    console.log(stFirst)
})

const result = numbers.map((value,index) => {
    console.log(value*value)
    return value*index;
})
console.log(result)

console.log(numbers)
console.log(doubled)
console.log(square)

console.log(nameLengths)
console.log(firstLetter)