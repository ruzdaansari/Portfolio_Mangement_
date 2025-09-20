import React, { useEffect } from "react";
// import blogs from "../data/blogs";
import "../css/BlogList.css";
import { Link, useLoaderData } from "react-router-dom";

export default function BlogList() {

  const blogs = useLoaderData();
  useEffect(() => {
      window.scrollTo(0, 0);
      }, []);
  return (
    <div className="home-page">
      <h1>Home</h1>
        <div className="blog-cards">
          {blogs.map((blog)=>
          <div className="blog" key={blog.id}>
          <p>{blog.date}</p>
          <h3>{blog.title}</h3>
          <p>{blog.summary}</p>
          <Link to={blog.id.toString()}>Read full Post</Link>
          </div>
          )}
        </div>
    </div>
  );
}

export const blogLoader = async () => {
  const response = await fetch('https://portfolio-mangement-backend-wydi.onrender.com/posts');
  if (!response.ok) {
    throw new Error("Could not fetch news");
  }
  const data = await response.json();
  return data.posts;
}