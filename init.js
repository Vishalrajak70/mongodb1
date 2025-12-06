const mongoose = require('mongoose');
const Chat = require('./models/chat.js');
main()
    .then(() => {
        console.log('Connected successfully');
    })
    .catch((err) => console.error(err));

async function main() {
    await mongoose.connect('mongodb://localhost:27017/whatsapp');
}
let allchats=[
    {
      from: 'Khushi',
      to: 'Vishal',
      msg: 'hello vishal',
      created_at: new Date(),
    },
    {
        from: 'Vishal',
        to: 'Khushi',
        msg: 'hello khushi',
        created_at: new Date(),
    },
    {
        from: 'Khushi',
        to: 'Vishal',
        msg: 'how are you?',
        created_at: new Date(),
    },
    {
        from: 'Vishal',
        to: 'Khushi',
        msg: 'I am fine, thank you!',
        created_at: new Date(),
    }
];
Chat.insertMany(allchats);