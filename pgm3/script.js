const form = document.getElementById("form");
const messages = document.getElementById("messages");

form.onsubmit = e => {
    e.preventDefault();
    const n = document.getElementById("name").value;
    const em = document.getElementById("email").value;
    const m = document.getElementById("msg").value;
    const row = messages.insertRow();
    [n, em, m].forEach(v => row.insertCell().textContent = v);

    document.getElementById("status").textContent = "Message Sent Successfully!";
    form.reset();
};
