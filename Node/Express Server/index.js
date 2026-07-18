import express from 'express';
const app = express();
const port = 3000;

app.get('/', (req, res) => {
    // console.log(req);
    // console.log(res);
    res.send('Hello!');
});

app.get('/about', (req, res) => {   
    res.send('About Us'); 
});

app.get('/contact', (req, res) => {
    res.send('Contact Us');
});

app.listen(port, () => {    
    console.log(`Server is running on ${port}`);
});