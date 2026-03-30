const employee={
    name:'raja-rani',
    designation:'QA',
    salary:20000,
    experience:1
}

Object.seal(employee)     //give permit to modify but cannot delete any property
delete employee.name //deleting property
employee.salary=employee.salary+5000  //adding on property
employee.location='Savar'
console.log(employee)