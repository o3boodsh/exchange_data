const content = document.getElementById("content");
const backBtn = document.getElementById("backBtn");

backBtn.addEventListener("click", () => {

    window.location.href = "index.html";

});

function loadMessages() {

    fetch("https://exchange-data-5a445-default-rtdb.firebaseio.com/messages.json")

        .then(res => res.json())

        .then(data => {

            content.innerHTML = "";

            for (let key in data) {

                const div = document.createElement("div");
                div.className = "message";

                // النص
                const text = document.createElement("span");
                text.textContent = data[key].text;

                // container للأزرار
                const buttons = document.createElement("div");
                buttons.className = "buttons";

                // زر الحذف
                const deleteBtn = document.createElement("button");
                deleteBtn.textContent = "Delete";
                deleteBtn.className = "deleteBtn";

                deleteBtn.addEventListener("click", () => {

                    fetch(`https://exchange-data-5a445-default-rtdb.firebaseio.com/messages/${key}.json`, {
                        method: "DELETE"
                    });

                });

                // زر التعديل
                const editBtn = document.createElement("button");
                editBtn.textContent = "Edit";
                editBtn.className = "editBtn";

                editBtn.addEventListener("click", () => {

                    const newValue = prompt("Enter New Value");

                    if (newValue === null || newValue.trim() === "") return;

                    fetch(`https://exchange-data-5a445-default-rtdb.firebaseio.com/messages/${key}.json`, {

                        method: "PATCH",

                        headers: {
                            "Content-Type": "application/json"
                        },

                        body: JSON.stringify({
                            text: newValue
                        })

                    });

                });

                buttons.appendChild(editBtn);
                buttons.appendChild(deleteBtn);

                div.appendChild(text);
                div.appendChild(buttons);

                content.prepend(div);
            }

        });

}

// تحديث كل ثانية
setInterval(loadMessages, 1000);