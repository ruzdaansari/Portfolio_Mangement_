const fs = require("fs")
const express = require("express");
const port = 5000;



const app = express();

const cors = require('cors');
app.use(cors());
const posts = JSON.parse(fs.readFileSync('./data/posts.json', 'utf8'));

app.get('/posts', async (req, res) => {
   res.status(200).send({
    message:"Success",
    posts:posts.blogs
  })
 
});

app.get('/posts/:id', async (req, res) => {
  const id = req.params.id;
  const post = posts.blogs.find(blog => blog.id.toString() === id);
  if (!post) {
    return res.status(404).send({ message: "Post not found" });
  }
  res.status(200).send({ post });
});

app.listen(port,()=>{
    console.log(`successfully running on ${port}`);  
})
