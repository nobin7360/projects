const sentense='i am learning web dev';
let rev=''       //as rev value updating each time it cant be taken as const . it should be let must
// for(const x of sentense){
//     rev=x+rev;
// }
// console.log(rev);
const reversed=sentense.split('-').reverse();
console.log(reversed);