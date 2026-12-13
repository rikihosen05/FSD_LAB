const form = document.getElementById("admissionForm");
const message = document.getElementById("message");
const output = document.getElementById("output");

form.addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const age = Number(document.getElementById("age").value);
    const course = document.getElementById("course").value;
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        !/^\d{10}$/.test(phone) || age < 16 || age > 100 || !course) {
        message.textContent = "Please enter valid details!";
        return;
    }

    message.textContent = "Admission submitted successfully!";
    output.innerHTML = `Name: ${name}<br>Age: ${age}`;
    form.reset();
});
