import express from 'express';
import mongoose from 'mongoose';
import path from 'path';
import ejs from 'ejs';
import Photo from './models/Photo.js';


const app = express();
const port = 3000;

//connect db
mongoose.connect('mongodb://localhost:27017/pcat-test-db', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(() => {
    console.log("DB Connected")
}).catch((err) => {
    console.log(err)
});

//template engine
app.set('view engine', 'ejs');

//middleware
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

//routes
app.get("/", async (req, res) => {
    const photos = await Photo.find({ });
    res.render('index', {
        photos,
    });
});

app.get("/about", (req, res) => {
    res.render('about', req.query)
});

app.get("/add_post", (req, res) => {
    res.render('add_post', req.query)
});

app.get("/post", (req, res) => {
    res.render('post', req.query)
});

app.post("/photos", async (req, res) => {
    await Photo.create(req.body);
    res.redirect("/add_post");
});

app.listen(port, () => {
    console.log("Server has just started")
});