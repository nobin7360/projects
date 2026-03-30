console.log('append file');

const maincontainer=document.getElementById('main-container');

const section=document.createElement('section');


const h1=document.createElement('h1');
h1.innerText='New section: ';

const ul=document.createElement('ul');

const li1=document.createElement('li');
const li2=document.createElement('li');
const li3=document.createElement('li');
li1.innerText='Thanks me';
li2.innerText='Thanks me';
li3.innerText='Thanks me';
ul.appendChild(li1);
ul.appendChild(li2);
ul.appendChild(li3);
section.appendChild(h1);
section.append(ul);
maincontainer.append(section);
const h2=document.createElement('h2');

