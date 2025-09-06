const socket = io();

// Join button
document.getElementById("joinBtn").addEventListener("click", () => {
  const username = document.getElementById("username").value;
  if (username.trim() !== "") {
    socket.emit("setUsername", username);

    // Hide join screen
    document.getElementById("join-screen").style.display = "none";
    // Show chat screen
    document.getElementById("chat-screen").style.display = "block";
  }
});

// Send button
document.getElementById("sendBtn").addEventListener("click", () => {
  const msg = document.getElementById("messageInput").value;
  if (msg.trim() !== "") {
    socket.emit("chatMessage", msg);
    document.getElementById("messageInput").value = "";
  }
});

// Display incoming messages
socket.on("message", (data) => {
  const messages = document.getElementById("messages");
  const item = document.createElement("div");
  item.innerHTML = `<strong>${data.user}:</strong> ${data.text}`;
  messages.appendChild(item);
  messages.scrollTop = messages.scrollHeight;
});
