import express from 'express';
import bodyParser from "body-parser";
const app = express();
const port =3000;
app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));
let posts = [
    {
        id: 1,
        autherName: "John Doe",
        blogTitle: "My First Post",
        bolgContent: "This is the full content of my very first post. It's exciting to get started with this blog!"
    },
    {
        id: 2,
        autherName: "Jane Smith",
        blogTitle: "A Guide to Express.js",
        bolgContent: "Express.js is a minimal and flexible Node.js web application framework that provides a robust set of features for web and mobile applications. In this guide, we will explore the basics."
    }
];

app.get('/',(req,res)=>{
    res.render("app.ejs" ,{ posts: posts });
});

app.get('/create',(req,res)=>{
    res.render("create.ejs")
});

app.post('/create',(req,res)=>{
    const newPost = {
        id: Date.now(),
        autherName: req.body.authorName, 
        blogTitle: req.body.blogTitle,
        bolgContent: req.body.blogContent 
    };
    posts.push(newPost);
    res.redirect('/');
});



app.get('/posts/:id', (req, res) => {
    const postId = parseInt(req.params.id);
    const foundPost = posts.find(p => p.id === postId);

    if (foundPost) {
        res.render('readmore.ejs', { post: foundPost });
    } else {
        res.status(404).send('Post not found');
    }
});


app.post('/delete/:id', (req, res) => {
    const postId = parseInt(req.params.id);
    posts = posts.filter(p => p.id !== postId);
    res.redirect('/');
});

app.get('/edit/:id', (req, res) => {
    const postId = parseInt(req.params.id);
    const postToEdit = posts.find(p => p.id === postId);

    if (postToEdit) {
        res.render('edit.ejs', { post: postToEdit });
    } else {
        res.status(404).send('Post not found');
    }
});

app.post('/edit/:id',(req,res)=>{
    const postId= parseInt(req.params.id);
    const postIndex=posts.findIndex(p=>p.id===postId);
    if (postIndex > -1) {
        posts[postIndex].autherName = req.body.authorName;
        posts[postIndex].blogTitle = req.body.blogTitle;
        posts[postIndex].bolgContent = req.body.blogContent;

        res.redirect(`/posts/${postId}`);
    } else {
        res.status(404).send('Post not found');
    }
});


app.listen(port, () => {
    console.log(`Listening on port ${port}`);
});