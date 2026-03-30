import React from 'react';
import { useLoaderData } from 'react-router';
import User from '../user/User';

const userStyle={
    display:'grid',
    gridTemplateColumns:'repeat(3,1fr)',
    gap:'5px',
    margin:'20px'
}
const Users = () => {
    const users=useLoaderData();
    return (
        <div style={userStyle}>
            {
                users.map(user=><User
                user={user} key={user.id}
                ></User>)
            }
        </div>
    );
};

export default Users;