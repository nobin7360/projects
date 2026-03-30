import React, { useState } from 'react';

const ControledForm = () => {
    const [password,setPassword]=useState('nobin')
    const [error,setError]=useState('')
    const hendleSubmit=(e)=>{
        e.preventDefault()
        console.log('submitted')
        
        
    }
    const handlePasswordOnChanged=(e)=>{
        console.log(e.target.value)
        setPassword(e.target.value)
        if(password.length<6){
            setError('password must be 6 character')
        }else if(password.length>6){
            setError('password is greater than 6 character')
        }else{
            setError('')
        }
        
    }
    return (
        <div>
            <form onSubmit={hendleSubmit}>
                <input type="email"  name='email' defaultValue={'nobin@gamil.com'} placeholder='' required/><br />
                <input type="password" value={password} onChange={handlePasswordOnChanged} name='password' placeholder='*******'/><br />
                <input type="submit" value="submit" />
            </form>
            <p style={{ color:'red'}}>
                <small>{error}</small>
            </p>
        </div>
    );
};

export default ControledForm;