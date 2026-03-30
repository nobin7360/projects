// const todoLoad=()=>{
//     const url='https://jsonplaceholder.typicode.com/todos'
//     fetch(url)
//     .then((res)=>res.json())
//     .then((data)=>console.log(data))
//     console.log('hello')
// }
// todoLoad()

const data=async()=>{
    const res=await fetch("https://jsonplaceholder.typicode.com/todos/1")

    console.log("hello")
    const json=await res.json();
    console.log(json);
    console.log(true);
};
data();

const todoLoad=async()=>{
    const url='https://jsonplaceholder.typicode.com/todos/2'
    const res = await fetch(url)
    const data = await res.json()
    displayTodo(data);
}
todoLoad()