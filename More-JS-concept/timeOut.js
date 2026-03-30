console.log(1)
console.log(2)
const timeOutId=setTimeout(()=>{
    console.log(3)
},5000)
const timeOutId1=setTimeout(()=>{
    console.log(33)
},5000)
console.log('timeOutId',timeOutId)
console.log(4)
console.log(5)
clearTimeout(timeOutId)  //clear the function working