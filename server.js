require('dotenv').config();
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
const path = require('path');

// Middlewares
app.use(express.json());
app.use((req,res,next) => {
    console.log(`Url: ${req.url} - Method: ${req.method}`);

    next();
})


app.use(express.static(path.join(__dirname, 'public')));

// Route Handlers
app.get('/', (req, res) => {
    // res.send('My Week 2 API!');
    res.sendFile(path.join(__dirname,'index.html'));
});
app.get('/user/:id', (req, res) => {
    const id = req.params.id;
    res.json({message:`User ${id} profile`});
});


app.post('/user',(req,res) =>{
    const {name, email} = req.body;
    if(!name || !email) res.status(400).json({ErrorMessage:'Name and Email are required'});
    res.status(200).json({WelcomeMessage: `Hello ${name}`})
});


// App Listening
app.listen(PORT,()=>{
    console.log(`Server listening on PORT ${PORT}`);
});
