
// function loadData(){
//     const result = fetch('https://jsonplaceholder.typicode.com/todos/1')
//     //promise to response
//     .then((res)=>res.json())
//     //promise to json
//     .then((data)=>console.log(data));
// }

// const loadPost=()=>{
//     const url='https://jsonplaceholder.typicode.com/posts'
    
//     fetch(url)
//     .then((res)=>res.json())
//     .then((data)=>displayPost(data))

//     const displayPost=(posts)=>{
//     posts.forEach(post => {
//         console.log(post)
//     });
// }
// }
const loadPost=()=>{
    const url='https://jsonplaceholder.typicode.com/posts'
    fetch(url)
    .then((res)=>res.json())
    .then((data)=>displayPost(data));
}

const displayPost=(posts)=>{
    posts.forEach(post => {
        console.log(post);        
    });
}

// console.log("Explore API")

// const person = {
//     name:"selim",
//     fruit:"dalim",
//     dish:"halim",
//     friends:["alim","karim","lamim"],
//     isRich:"false",
//     money:34500
// };
// console.log(person)

// //JSON -> JS object with notation
// //JSON.stringify -> JSON
// //JSON.parse -> object

// const personJSON=JSON.stringify(person);
// console.log(personJSON) 

// const personParse = JSON.parse(personJSON)
// console.log(personParse)