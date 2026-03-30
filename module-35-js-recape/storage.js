/**
 * only can be store string type 
 * JSON.stringify()  method for make any file to string
 * if we send same type name value then it will update previous value
 */


const addToLS=()=>{
    const name=document.getElementById('name').value
    const id=document.getElementById('id').value
    const data={id,name}
    const data1=JSON.stringify(data)
    localStorage.setItem('person',data1);
}