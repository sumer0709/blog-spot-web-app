const express = require('express');
const app = express();
const port =8080;
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const method_override = require('method-override');
app.use(method_override('_method'))


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

let posts = [
    {
        id: uuidv4(),
        username: 'JohnDoe',
        title: 'My First Post',
        content: 'This is the content of my first post.',
    },
    {
        id: uuidv4(),
        username: 'JaneSmith',
        title: 'Hello World',
        content: 'This is my first post on this platform!',
    },
    {
        id: uuidv4(),
        username: 'Alice',  
        title: 'A Day in the Life',
        content: 'Today was a great day! I went to the park and enjoyed the sunshine.',
    }
];

app.get('/post', (req, res) => {
    res.render('index.ejs', { posts });
});
app.get('/post/new', (req, res) => {
    res.render('new.ejs');
});

app.get('/post/:id', (req, res) => {
    let {id} = req.params;
    console.log(id);
    let post = posts.find((p) => p.id === id);

    if (!post) {
        return res.status(404).send('Post not found');
    }
    res.render('post.ejs', { post });
});

app.post('/post', (req, res) => {
    let { username, title, content } = req.body;
    let id=uuidv4(); // Generate a unique ID for the new post
    posts.push({ id, username, title, content });
    res.redirect('/post');  
});

app.patch('/post/:id', (req, res) => {
    let { id } = req.params;    
    let newContent = req.body.content;
    let post = posts.find((p) => p.id === id);
    if (!post) {
        return res.status(404).send('Post not found');
    }
    post.content = newContent;
    res.redirect(`/post/${id}`);
});

app.get('/post/:id/edit', (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => p.id === id);
    if (!post) {
        return res.status(404).send('Post not found');
    }
    res.render('edit.ejs', { post });
});


app.delete('/post/:id', (req, res) => {
    let { id } = req.params;    
    posts = posts.filter((p) => p.id !== id);
    res.redirect('/post');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});