import React, { use } from 'react';
import { GiftContext } from './FamilyTree';

const Brother = () => {

    const [doller,setDoller]=use(GiftContext);
    return (
        <div>
            <h3>Pronob</h3>
            <button onClick={()=>setDoller(doller+500)} >Add $500</button>
        </div>
    );
};

export default Brother;