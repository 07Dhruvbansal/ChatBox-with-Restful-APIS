const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");

const Chat = require("./models/chat.js");

// ======================
// App Configuration
// ======================

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// ======================
// Middleware
// ======================

app.use(express.static(path.join(__dirname, "public")));

app.use(express.urlencoded({ extended: true }));

// Allows POST requests to behave like PUT/DELETE
app.use(methodOverride("_method"));

// ======================
// MongoDB Connection
// ======================

main()
    .then(() => {
        console.log("Connection Successful!");
    })
    .catch((err) => {
        console.log(err);
    });

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

// ======================
// Root Route
// ======================

app.get("/", (req, res) => {
    res.send("root is working");
});

// ======================
// Show All Chats
// ======================

app.get("/chats", async (req, res) => {

    let chats = await Chat.find();

    res.render("index.ejs", { chats });
});

// ======================
// New Chat Form
// ======================

app.get("/chats/new", (req, res) => {

    res.render("new.ejs");

});

// ======================
// Create New Chat
// ======================

app.post("/chats/new", async (req, res) => {

    let { from, msg, to } = req.body;

    let newChat = new Chat({
        from: from,
        to: to,
        msg: msg,
        created_at: new Date()
    });

    await newChat.save();

    console.log("Chat saved successfully");

    res.redirect("/chats");
});

// ======================
// Edit Chat Form
// ======================

app.get("/chats/:id/edit", async (req, res) => {

    let { id } = req.params;

    let chat = await Chat.findById(id);

    res.render("edit.ejs", { chat });

});

// ======================
// Update Chat
// ======================

app.put("/chats/:id", async (req, res) => {

    let { id } = req.params;

    let { from, msg, to } = req.body;

    await Chat.findByIdAndUpdate(id, {
        from: from,
        msg: msg,
        to: to
    });

    console.log("Chat updated successfully");

    res.redirect("/chats");
});

// ======================
// Start Server
// ======================

app.listen(8080, () => {
    console.log("The app is listening on port 8080");
});