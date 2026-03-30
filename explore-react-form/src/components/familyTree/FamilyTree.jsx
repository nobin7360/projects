import React, { createContext, useState } from 'react';
import Grandpa from './Grandpa';
import './familyTree.css';

export const AssetContext=createContext();
export const GiftContext=createContext();
const FamilyTree = () => {
    const [doller,setDoller]=useState(0)
    const asset = 'Diamond';
    const newAsset='Money'
    return (
        <div className='family-tree'>
            <h2>Family Tree</h2>
            <h4>Total Family Doller: {doller}</h4>
            <GiftContext value={[doller,setDoller]}>
             <AssetContext.Provider value={newAsset}>
                <Grandpa asset={asset}></Grandpa>
            </AssetContext.Provider>
            </GiftContext>
            
            
        </div>
    );
};

export default FamilyTree;