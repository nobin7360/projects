const pen={brand:'econo',price:10,color:'black'}
const pencil=new Object();
console.log(pencil)   //we can  use create() as substitue of new
const box=Object.create({
    name:'Nobin',
    age:21
})
console.log(box.name);