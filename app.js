const sendBtn = document.getElementById("sendBtn");
const viewerBtn = document.getElementById("viewerBtn");
const input = document.getElementById("input");

sendBtn.addEventListener("click", sendData);

viewerBtn.addEventListener("click", () => {

    window.location.href = "viewer.html";

});

input.addEventListener("keypress", (e) => {

    if (e.key === "Enter") {
        sendData();
    }

});

function sendData() {

    const value = input.value.trim();

    if (value === "") return;

    fetch("https://exchange-data-5a445-default-rtdb.firebaseio.com/messages.json", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            text: value
        })

    });

    input.value = "";
}