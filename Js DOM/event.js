const updatetitle=document.getElementById('btn-update').addEventListener('click',function(){
    const title=document.getElementById('title');
    title.innerText='Title has been updated.'
})

// Input taking and printing by event listener
const submit=document.getElementById('input-task').addEventListener('click',function(){
    const nameInput=document.getElementById('name-text');
    const titlename=document.getElementById('name-show');
    const namevalue=nameInput.value;
    titlename.innerText=namevalue;
})