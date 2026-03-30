const handleProducts=()=>{
   const productEl=document.getElementById('product')
   const quantityEl=document.getElementById('quantity')
   const product=productEl.value;
   const quantity=quantityEl.value;

   displayProduct(product,quantity)
   addProductToCart(product,quantity)

   console.log('Product added: ',product,quantity)
   productEl.value=''
   quantityEl.value=''
   
}

const getCart=()=>{
    let cart={};
    const cartJSON=localStorage.getItem('cart')
    if(cartJSON){
        cart=JSON.parse(cartJSON)
    }
    return cart;
}

const addProductToCart=(product,quantity)=>{
    const cart=getCart();
    if(cart[product]){
        cart[product]=Number(cart[product])+Number(quantity);
    }else{
        cart[product]=quantity;
    }
    
    console.log('cart',cart)
    const cartJSON=JSON.stringify(cart);
    localStorage.setItem('cart',cartJSON);
}


const displayProduct=(product,quantity)=>{
    const ul=document.getElementById('product-container')
    const li=document.createElement('li')
    li.innerHTML=`
        ${product}: ${quantity}
    `
    ul.append(li)
}

const displayFromLS= ()=> {
    const cart=getCart();
    for(const product in cart){
        displayProduct(product,cart[product])
        
    }
}
displayFromLS()
/******
 * to s1.convert the object to JSOn string by using JSON.stringify
 * 2.localstorage.setItem('name',value)
 */

/**
 * to get object/array from local storage
 * 1. get the item from the local storage and it will be in json string 
 * 2. convert the json string to js object by using JSON.parse()
 * 
 * 
*/