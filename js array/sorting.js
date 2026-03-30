// const num=[6,1,8,2,3,5];
// console.log(num);
// num.sort();
// console.log(num);

// let names=['akib','sakib','anwar'];
// console.log(names.sort());

const a=[1,5,100,15,12,8,2,28];
// a.sort();
// console.log(a);   wrong process

const sorted_a=a.sort(function(a,b){return a-b});
console.log(a);
const sort_desc=a.sort(function(a,b){return b-a});
console.log(sort_desc);