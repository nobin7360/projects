function sum(number){
    let result=0.0;
    for(const x of number){
        result+=x;
    }
    return result;
}
const number=[6,3,8,4,5,8]
const add=sum(number);
console.log('The result of funtion: '+add)