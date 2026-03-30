import React from 'react';

const BookRead = () => {
    return (
        <div className='mt-5 mb-5'>
            <div className='flex justify-between items-center gap-6'>
                <img className='p-10 bg-gray-200 rounded-2xl' src="https://picsum.photos/200/300/?blur=2
                " alt="" />
                <div className='space-y-2'>
                    <h1 className='font-bold text-2xl'>The Catcher in the Rye</h1>
                    <h5 className='font-semibold border-b border-dashed border-gray-500 '>By:Nobin Chandra</h5>
                    
                    <p className='text-gray-600 border-b border-dashed border-gray-500 '>Fiction</p>
                    <p className='text-gray-600'>
                        <span className='text-black font-bold'>Overview :</span>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eaque, enim. Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium optio doloribus asperiores.my amaehf ais fasf sfaskfhkf.
                    </p>
                    <div className='border-b border-dashed border-gray-500 '>
                        <button className="btn btn-soft btn-gray m-2">Tag</button>
                        <button className="btn btn-soft btn-accent m-2">#Young Adult</button>
                        <button className="btn btn-soft btn-accent m-2">#Identity</button>
                    </div>
                    <div className='text-gray-600'>
                    <p>Number of Pages: <span></span></p>
                    <p>Publisher: <span></span></p>
                    <p>Year of Publishing: <span></span></p>
                    <p>Rating: <span></span></p>
                    </div>
                    <div className='flex gap-10'>
                        <button className="btn btn-primary m-2">Mark as Read</button>
                        <button className="btn btn-secondary m-2">Add to Wish List</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookRead;