import React from 'react';
import Special from './Special';

const Myself = ({asset}) => {
    return (
        <div>
            <h3>Nobin</h3>
            <section>
                <Special asset={asset} name='Modhu'></Special>
            </section>
        </div>
    );
};

export default Myself;