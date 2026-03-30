import React from 'react';

const ActionForm = () => {
    const handleFormData=(e)=>{
        console.log(e.get('name'))
        console.log(e.get('email'))
    }
    return (
        <div>
            <form action={handleFormData}>
                <input type="text" name='name' placeholder='Enter your Name'/><br />
                <input type="text" name='email' placeholder='nobin@gamil.com'/><br />
                <input type="submit" value="submit" />
            </form>
        </div>
    );
};

export default ActionForm;