document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();
    let status = document.getElementById("formStatus");

    if(name && email && message) {
        status.style.color = "green";
        status.textContent = "✅ Message sent successfully!";
        this.reset();
    } else {
        status.style.color = "red";
        status.textContent = "❌ Please fill all fields.";
    }
});
