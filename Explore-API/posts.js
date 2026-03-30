
const loadPost=()=>{
    const url='https://jsonplaceholder.typicode.com/posts'
    fetch(url)
    .then((res)=>res.json())
    .then((data)=>
        displayPost(data)
    )
}
const displayPost=(posts)=>{
    const postContainer=document.getElementById('post-container')
    postContainer.innerHTML=''

    posts.forEach(post => {
        // console.log(post.title);
        // const li=document.createElement('li');
        // li.innerText=post.title
        // postContainer.append(li)

        const postCard=document.createElement('div')
        postCard.innerHTML=`
        <div class="post-card">
            <h2>${post.title}</h2>
            <p>${post.body}</p>
        </div>
        `
        postContainer.append(postCard)
    });
}
