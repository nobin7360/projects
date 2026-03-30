const addNumberToLS = ()=>{
    const number = Math.ceil(Math.random()*100)
    console.log(number)
    localStorage.setItem('number',number)
}
const getNumberLS=()=>{
    const number=localStorage.getItem('number')
    console.log("number get from local storage",number);

}

const setObjectToLS=()=>{
    const customer={name:'Nobin Chandra',products:2,price:'two hundreads'}
    
    const customerJson=JSON.stringify(customer);
    localStorage.setItem('customer',customerJson);
}
const radObjectLS=()=>{
    const customerJSON=localStorage.getItem('customer')
    const customerString=JSON.parse(customerJSON);
    console.log(customerString)
    console.log(customerJSON)
}

const clearStorage=()=>{
    localStorage.clear();
}