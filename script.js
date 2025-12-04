
function setTheme(isDark) {
    if (isDark) {
        document.body.classList.add('dark-mode');
        localStorage.setItem('theme', 'dark');
    } else {
        document.body.classList.remove('dark-mode');
        localStorage.setItem('theme', 'light');
    }
}

function toggleTheme() {

    const isDark = document.body.classList.contains('dark-mode');
    setTheme(!isDark);
}


document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        setTheme(true);
    }
});



function validateForm(event) {
   
    event.preventDefault(); 

    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageTextarea = document.getElementById('message');

    
    if (nameInput.value.trim() === "") {
        alert("⚠️ Error: Please enter your Name before sending.");
        nameInput.focus();
        return false;
    }

    if (emailInput.value.trim() === "") {
        alert("⚠️ Error: Please enter your Email address.");
        emailInput.focus();
        return false;
    }
    
    if (messageTextarea.value.trim() === "") {
        alert("⚠️ Error: The Message field cannot be empty.");
        messageTextarea.focus();
        return false;
    }

   
    alert("✅ Success! Your message has been sent (simulated). Thank you!");
    document.getElementById('contactForm').reset();
    return true;
}