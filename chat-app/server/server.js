const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);

const PORT = 5000;

// serve static files
app.use(express.static("public"));

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("setUsername", (username) => {
    socket.username = username;
    console.log(`${username} joined the chat`);
    io.emit("message", { user: "System", text: `${username} joined the chat` });
  });

  socket.on("chatMessage", (msg) => {
    console.log(`[${socket.username}]: ${msg}`);
    io.emit("message", { user: socket.username, text: msg });
  });

  socket.on("disconnect", () => {
    if (socket.username) {
      console.log(`${socket.username} left the chat`);
      io.emit("message", { user: "System", text: `${socket.username} left the chat` });
    }
  });
});

http.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
