import React from 'react';
import { useLoaderData } from 'react-router';

const UserDetails = () => {
    const data=useLoaderData();
    const {name,address}=data;
    return (
        <div>
            <h3>Name: {name}</h3>
            <p>Street: {address.street}</p>
        </div>
    );
};

export default UserDetails;