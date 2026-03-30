import React, { useRef } from 'react';

const UnControlled = () => {
    const emailref=useRef();
    const passwordref=useRef();

    const handleSubmit=(e)=>{
        e.preventDefault()
        const email=emailref.current.value;
        const password=passwordref.current.value;
        console.log(email+"  "+password)

    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="email" ref={emailref} name='email' placeholder='nobin@gmail.com'/><br />
                <input type="password" ref={passwordref} name='password' placeholder='Enter your password'/><br />
                <input type="submit" value="submit" />
            </form>
        </div>
    );
};

export default UnControlled;