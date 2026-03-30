import React, { useState } from 'react';

const ProductForm = ({handleAddProduct}) => {
    const [error,setError]=useState('')
    const handleProductSubmit=(e)=>{
        e.preventDefault()
        const name=e.target.name.value
        const price=e.target.price.value
        const quantity=e.target.quantity.value

        if(!name || !price || !quantity){
            setError('All fields are required')
            return
        }else{
            setError('')
        }  

        const newProduct={
            name,
            price,
            quantity
        }
        handleAddProduct(newProduct)
    }
    return (
        <div>
            <form onSubmit={handleProductSubmit}>
                <input type="text" name='name' placeholder='Product name' /><br />
                <input type="text" name='price' placeholder='Product Price'/><br />
                <input type="text" name='quantity' placeholder='Product quantity'/><br />
                <input type="submit" value="Submit" />
            </form>
            <p style={{color:'red'}}>
                <small>{error}</small>
            </p>
        </div>
    );
};

export default ProductForm;