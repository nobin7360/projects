const arr=[
    {name:"kawa", title:"kaader", age:52, money:20000},
    {name:"halim", title:"vau", age:40, money:40000},
    {name:"dalim", title:"kaw", age:30, money:30000},
    {name:"alim", title:"vau", age:20, money:50000},
    {name:"kolim", title:"kaader", age:45, money:70000},
]
// const list=arr.map(manush=>manush.money)       //map er kaj explained
// console.log(list)

// arr.forEach(ele=>{
//     console.log(ele.age)
// })


// const filterValue=arr.filter(manush=>manush.title==="vau")
// console.log(filterValue);

const findObject=arr.find(manush=>manush.title==="kaader")
console.log(findObject)