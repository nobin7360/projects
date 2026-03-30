//var let 
var a=5;
const b=5    //cant be changable

const result=add(5);
console.log(result)

//default parameter
function add(a,b=0){
    return a+b;
}

//template string
// const tax=20

// const dynamicText=`My Tax: ${tax} and marks ${student.marks*1.2}`;

const innerHtml=`
<div>
    <h1>Nobin chandra</h1>
    <p></p>
</div>
`;

//arrow function
const addition=(a=0,b)=>a+b;
const tenTimes=(x)=>x*x;

//spread funtion
const friends=['rony','jony','niloy']
const newFriends=[...friends,'nobin','shuvo']
console.log(...newFriends)


//destructing
const student={
    name:'Nobin chandra',
    marks:95,
    // age:21
};
const{marks:totalMarks,age=0}=student
console.log(totalMarks,age)