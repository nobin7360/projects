const employee={
    name:'raja-rani',
    designation:'QA',
    salary:20000,
    experience:1
}

Object.freeze(employee)  //cannot modify any property
// delete employee.name //deleting property
employee.salary=employee.salary+5000  //adding on property
console.log(employee)