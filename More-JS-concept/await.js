async function loadData(){
    console.log('one')
    console.log('two')
    async function printThree(){
        const url= await fetch('https://jsonplaceholder.typicode.com/users')
        const data=await url.json();
        console.log("three",data[0])
    }
    await printThree();
    
    console.log('four')
    console.log('five')
}
// loadData();

// try{

// }catch(error){

// }

const loadData2=async()=>{
    console.log(1)
    console.log(2)
    try{
        const res=await fetch('https://jsonplaceholder.typicode.com/users')
        const data=await res.json();
        console.log('got data ',data.length)
    }
    catch(error){
        console.log('error Happened')
    }
    console.log('Program succesfully run having error')
    console.log('Booyah you learn about try & catch block')
}
loadData2()