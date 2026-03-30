const student={
    name:'nobin',
    age:'25',
    class: 'honours',
    'semester yr':'1st semester 2nd year'
}
const tarname=student['semester yr']; //special case as the method name has a space
console.log(tarname);