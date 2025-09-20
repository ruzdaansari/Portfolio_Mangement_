import React, { useEffect } from 'react'
import { useLoaderData, useNavigate } from 'react-router-dom'
import "../css/BlogDetails.css"


export default function BlogDetails() {
    const navigate = useNavigate()
    const post = useLoaderData();
    
    useEffect(() => {
    window.scrollTo(0, 0);
    }, []);

    return (
    <div className='details-container'>
      <div className="blog-details-container">
        <h1 className="blog-details-title">Post Details</h1>
        <div className="blog-details-meta">{post.date}</div>
        <h3 className="blog-details-headline">{post.title}</h3>
        <div className="blog-details-content">{post.description}</div>
      </div>
        <button onClick={()=>navigate('/')}>Back</button>
      </div>
    );
}

export const blogDetaisLoader = async ({ params }) => {
  const response = await fetch(`https://portfolio-mangement-backend-wydi.onrender.com/posts/${params.id}`);
  if (!response.ok) {
    throw new Error("Could not fetch news details");
  }
  const data = await response.json();
  return data.post;
};
