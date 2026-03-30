import React, { use } from 'react';
import PricingCard from '../pricingCard/PricingCard';

const PricingOption = ({fetchPricing}) => {
    const pricingData=use(fetchPricing)
    return (
            <div>
                <div className='flex justify-center gap-4 my-6 flex-wrap'>
                    {
                        pricingData.map((pricing,index)=><PricingCard
                        pricing={pricing}
                        key={index}
                        ></PricingCard>)
                    }
                </div>
                
            </div>
    );
};

export default PricingOption;