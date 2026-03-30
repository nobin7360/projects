import React, { use } from 'react';

const User2 = ({userdata}) => {
    const userData=use(userdata);
    
    return (
        <div>
            <h4>This section has been used another way of fetching API</h4>
        </div>
    );
};

export default User2;