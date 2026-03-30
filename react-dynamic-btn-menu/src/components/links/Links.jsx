
import React from 'react';

const Links = ({menuLink}) => {
    return (
        <>
        <li className='px-4 lg:mr-10 hover:bg-amber-200'><a href={menuLink.path}>{menuLink.name}</a></li>
        </>
    );
};

export default Links;