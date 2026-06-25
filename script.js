function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const errorDiv = document.getElementById('emailError');
    
    // Simulate Microsoft's validation behavior
    if (!email.includes('@') || !email.includes('.')) {
        errorDiv.textContent = "Enter a valid email address, phone number, or Skype name.";
        errorDiv.style.display = 'block';
        return;
    }

    // In a real phishing scenario, this data would be sent to the attacker's server
    console.log("Captured Email:", email);
    
    // Simulate a "Account does not exist" error which Microsoft sometimes shows
    // Or redirect to a real Microsoft page to steal the password there (relay attack)
    alert(`This is a demo. In a real attack, "${email}" would be sent to the attacker.`);
    
    // Optional: Redirect to real Microsoft to avoid suspicion after capture
    // window.location.href = "https://login.microsoftonline.com";
}