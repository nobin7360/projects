// console.log(add(5,3))
//function declaration
function add(num1,num2){
    return num1+num2;
}

//function expression
const addition = function(num1, num2){
    return num1+num2;
}
const result = addition(13,17);
console.log(result);

//arrow funciton

const add2=(num1,num2)=>num1+num2;
const multiply=(num1,num2)=>num1*num2;

const mul=multiply(3,10);
const resultArrow=add2(25,30);
console.log(resultArrow)
console.log(mul);

//multiple line function
const dothat=()=>{
    //bla bla 
    // eita autometic return korena 
    //return value dite hoi
}
