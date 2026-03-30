const numbers=[2,3,5,8,6,4]
 let sum=0
//  for(const num of numbers){
//     sum+=num;
//  }
 
const total = numbers.reduce((accmulator,current)=>accmulator+current,2)  //here 2 is initial value of accumulator

 console.log(total)