import React from 'react';
import Special from './Special';

const Cousin = ({name}) => {
    return (
        <div>
            <h3>{name}</h3>
            {
                name==='Prokash' && <Special name="Krishna"></Special>
            }
        </div>
    );
};

export default Cousin;