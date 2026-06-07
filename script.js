const socket = io();

function sendMessage() {
    const input = document.getElementById("messageInput");

    if(input.value.trim() !== ""){
        socket.emit("chat-message", input.value);
        input.value = "";
    }
}

socket.on("chat-message", (msg) => {
    const div = document.createElement("div");
    div.className = "message";
    div.innerHTML = `<b>Anonymous:</b> ${msg}`;

    document.getElementById("messages").appendChild(div);
});