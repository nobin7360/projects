const employee={
    name:'raja-rani',
    designation:'QA',
    salary:20000,
    experience:1
}

for(const key in employee){
    const value=employee[key];
    console.log(key,value)
}

const keys=Object.keys(employee)
console.log(keys)
for(const key of keys){
    const value=employee[key]
}