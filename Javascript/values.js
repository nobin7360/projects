const computer={
    name:'HP',
    model:2545,
    price:36985,
    student:{
    name:'nobin',
    age:'25',
    class: 'honours',
    'semester yr':'1st semester 2nd year'
}
}
console.log(computer.student.name);
const values=Object.values(computer);
console.log(values);