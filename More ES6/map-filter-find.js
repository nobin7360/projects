const students = [
    { id: 1, name: 'Nobin',marks: 50},
    { id: 2, name: 'Durjoy',marks: 60},
    { id: 3, name: 'Rahim',marks: 70},
    { id: 4, name: 'Karim',marks: 80},
    { id: 5, name: 'Bipin',marks: 90}
]

const names = students.map(student=>student.name);
const goodstudents = students.filter(x=>x.marks>60);
const goodstudent = students.find(x=>x.marks>60)
console.log(goodstudent)
console.log(goodstudents)
console.log(...names)