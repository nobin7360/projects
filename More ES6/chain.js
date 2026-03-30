const student = {
    name:'rafid',
    1:50,                            //not workable at dot notation
    'home-address':'kochukhet',      //not workable at dot notation
    marks:90,
    family: {
        title:'shree',
        // mother : {
        //     naem:'Sabittri',
        //     age:30
        // }

    }
} 

console.log(student.name)
console.log(student.family.mother?.age)  //optional object