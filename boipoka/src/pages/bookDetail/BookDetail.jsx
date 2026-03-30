import React from 'react';
import { Link, useLoaderData, useParams } from 'react-router';
import { addToStoredDB } from '../../utility/addToDB';

const BookDetail = () => {
    const {id} =useParams();
    const bookID=parseInt(id);
    const data=useLoaderData();
    const singleBook=data.find(book=>book.bookId===bookID);
    const {bookName,image}=singleBook;
    const handleReadBtn=id=>{
        addToStoredDB(id)
    }
    return (
        <div >
            <img className='w-[500px] ' src={image} alt="" />
            <h3 className='font-bold'>{bookName}</h3>
            <div className='flex gap-[300px]'>
                <button onClick={()=>handleReadBtn(id)} className="btn btn-primary m-2">Mark as Read</button>
                <button className="btn btn-secondary m-2">Add to WishList</button>
            </div>
            
        </div>
    );
};

export default BookDetail;