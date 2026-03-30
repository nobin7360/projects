const todoLoad=()=>{
    const url='https://jsonplaceholder.typicode.com/todos'
    fetch(url)
    .then((res)=>res.json())
    .then((data)=>
        dataTodo(data)
    )
}

const dataTodo=(todos)=>{
    const cardContainer=document.getElementById('todo-container');
    cardContainer.innerHTML=''
    todos.forEach(todo => {
        
        const card=document.createElement('div')
        card.innerHTML=`
            <div class="card">
            <h2>${todo.title}</h2>
            <p>${todo.id}</p>
            <p>${todo.userId}</p>
            <p id="completed">${todo.completed}</p>

        </div>
        `
        cardContainer.append(card);
    });
}