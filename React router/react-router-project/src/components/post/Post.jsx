import React from 'react';
import { Link, useNavigate } from 'react-router';
const Post = ({post}) => {
    const {id,title}=post;
    const navigate=useNavigate();
    const handleNavigate=()=>{
        navigate(`/posts/${id}`)
    }
    return (
        <div style={{border:'1px solid gray',margin:'10px',padding:'5px'}}>
            <h3>{title}</h3>
            <Link to={`/posts/${id}`}>
            <button>Show Details</button>
            </Link>
            <button onClick={handleNavigate}>details of: Post Number-{id}</button>
        </div>
    );
};

export default Post;