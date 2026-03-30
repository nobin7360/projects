// option 2: to hanndle event
function makeYellow(){
    document.body.style.backgroundColor="yellow";
}
function makered(){
    document.body.style.backgroundColor="red";
}

// option 3 get element by id and then send them onclick
const btnMakeBlue=document.getElementById('btn-make-blue');
btnMakeBlue.onclick=function makeblue(){
    document.body.style.backgroundColor='blue';
}

const btnPurple=document.getElementById('btn-purple');
btnPurple.onclick=doPurple;
function doPurple(){
    document.body.style.backgroundColor='purple';
}

// option 4 get element by id and use getElementById.addEventListene
document.getElementById('btn-make-green').addEventListener('click',function makegreen(){
    document.body.style.backgroundColor='green';
})

const box=document.getElementById('submit');
box.addEventListener('mouseover', function() {
box.style.backgroundColor = 'white';
box.style.color='black'
box.textContent = 'submitted';
});

box.addEventListener('mouseout', function() {
box.style.backgroundColor = 'white';
box.textContent = 'Submit';
});