const student = {
    name:'rafid',
    1:50,                            //not workable at dot notation
    'home-address':'kochukhet',      //not workable at dot notation
    marks:90
}

//dot notation
const studentName = student.name;
//bracket notation
const studentone=student['name'];
const studenttwo= student['home-address']
console.log(studentone)
console.log(studenttwo)

//another way of bracket notation
const address = 'home-address';
console.log(student['1'])
console.log(student[address])