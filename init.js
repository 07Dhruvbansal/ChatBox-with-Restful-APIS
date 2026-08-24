const mongoose = require('mongoose');
const Chat = require("./models/chat.js");

main().then(() =>{
    console.log("Connection Sucessful!");
}).catch((err) =>{
    console.log(err);
})

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

let chats = [
    {
        from: "Rahul",
        to: "Aman",
        msg: "Complete your task immediately",
        created_at: new Date()
    },
    {
        from: "Aman",
        to: "Rahul",
        msg: "I will complete it today",
        created_at: new Date()
    },
    {
        from: "Priya",
        to: "Neha",
        msg: "Are you coming to class?",
        created_at: new Date()
    },
    {
        from: "Neha",
        to: "Priya",
        msg: "Yes, I am coming",
        created_at: new Date()
    },
    {
        from: "Vikas",
        to: "Rohan",
        msg: "Please send me the notes",
        created_at: new Date()
    },
    {
        from: "Rohan",
        to: "Vikas",
        msg: "Sure, I will send them",
        created_at: new Date()
    },
    {
        from: "Karan",
        to: "Arjun",
        msg: "Have you completed the project?",
        created_at: new Date()
    },
    {
        from: "Arjun",
        to: "Karan",
        msg: "Almost completed",
        created_at: new Date()
    }
];

Chat.insertMany(chats)
    .then((res) => {
        console.log(res);
    })
    .catch((err) => {
        console.log(err);
    });