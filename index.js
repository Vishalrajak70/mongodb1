const express = require('express');
const app = express();
const mongoose = require('mongoose');
const path = require('path');
const Chat = require('./models/chat.js');
const methodOverride = require('method-override');

// Correct views path (NO space!)
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

// Correct function call
main()
    .then(() => {
        console.log('Connected successfully');
    })
    .catch((err) => console.error(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

// Sample chat insert
// let chat1 = new Chat({
//     from: 'Khushi',
//     to: 'Vishal',
//     msg: 'hello vishal',
//     created_at: new Date(),
// });

// chat1.save().then((res) => {
//     console.log(res);
// });

//index Route
app.get('/chats', async (req, res) => {
    let chats = await Chat.find();
    console.log(chats);
    res.render('index', { chats: chats });
});

app.get('/chats/new', (req, res) => {
    res.render('new.ejs');
});
//new chat route
app.post('/chats',(req , res) => {
    let {from , to , msg} = req.body;
    let chat = new Chat({
        from: from,
        to: to,
        msg: msg,
        created_at: new Date()
    });
    chat.save().then(() => {
        res.redirect('/chats');
    }).catch((err) => {
        res.status(500).send(err);
    });
});

//Edit chat route
app.get('/chats/:id/edit', async (req, res) =>{
    let {id} = req.params;
    let chat =await Chat.findById(id);
    res.render('edit.ejs', {chat });
    
});
//Update chat route
app.put('/chats/:id', async (req, res) => {
    let { id } = req.params;
    let { from, to, msg } = req.body;
    await Chat.findByIdAndUpdate(id, { from, to, msg });
    res.redirect('/chats');
});
//DESTROY chat route
app.delete('/chats/:id', async (req, res) => {
    let { id } = req.params;
    await Chat.findByIdAndDelete(id);
    res.redirect('/chats');
});

app.get('/', (req, res) => {
    res.send('Root is working');
});

// Server
app.listen(8080, () => {
    console.log('Server is listening on port 8080');
});
