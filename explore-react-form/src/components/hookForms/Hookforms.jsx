import React from 'react';
import useInputField from '../../hooks/UseInputField';

const Hookforms = () => {

    const [name, nameOnChange]=useInputField('')
    const [email, emailOnChange]=useInputField('')

    const handleSubmit=e=>{
        e.preventDefault()
        console.log('submit',name,email)
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input defaultValue={name} type="text" onChange={nameOnChange}/><br />
                <input defaultValue={email} type="email" onChange={emailOnChange} name="" id="" /><br />
                <input type="submit" value="submit" />
            </form>
        </div>
    );
};

export default Hookforms;