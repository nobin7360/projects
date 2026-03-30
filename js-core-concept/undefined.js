/**
 * undefined--> not defined
 */

let money;
console.log(money)

function total(a,b ){
    console.log('value of parameters',a,b)
    // const sum=a+b
    // console.log('toatl is', sum)
    if(a===undefined || b===undefined){
        return ;
    }
    if(a && b){
        const sum=a+b
        return sum;
    }
}
// total(2)
const result =total(5,6)
console.log(result) ////means jodi function value na return koreii oita print korte cai tahole undefine dekhabe
const result2=total(5);
console.log('result 2',result2)


const phone={brand:'samsu',price:150000}
console.log("jeta nai seta call korle", phone.color)

const a=['nobin','rony','jony']
console.log('array index nai but jodi extra index dekhte cai',a[5])

delete a[1]
console.log(a)
console.log('jeta delete korci oita dekhte cai',a[1])


console.log('type of undefine',typeof undefined)
console.log('type of null ',typeof null)