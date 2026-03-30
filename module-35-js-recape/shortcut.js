//false values       0, -0, "" , null, undefined  except this all are true values

const a=20,b=2

// if(a)console.log('its a true value: ',a)
//     else console.log('Its not a true value: ',a)
// a ? console.log('its a true value: ',a) : console.log('Its not a true value: ',a)   //ternary operrator

// const result = (a<10 && b>0) ? 'true' : 'false'   // for multiple condition
// console.log(result)

/**if we need only one function that perform only when true or false */

const isTrue=false
const showName=()=>console.log('Nobin Chandra')
const showMsg=()=>console.log('Good Night')
// isTrue ? showName() : showMsg()

// isTrue && showMsg()
// isTrue || showMsg()

const num="10"   //string
const num1=10+""  // make string 
+num              //convert number
console.log(num1)