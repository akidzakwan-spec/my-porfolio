document.getElementById('registrationForm').addEventListener('submit', function(e) {
    // Dapatkan nilai input
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const dob = document.getElementById('dob').value;
    const genderMale = document.getElementById('genderMale').checked;
    const genderFemale = document.getElementById('genderFemale').checked;
    const terms = document.getElementById('terms').checked;

    let isValid = true;

    // Reset mesej ralat (kosongkan semua span error)
    document.querySelectorAll('.error-message').forEach(span => span.textContent = '');

    // Logik Validasi
    if (fullName.length < 3) {
        document.getElementById('nameError').textContent = "Full name must be at least 3 characters.";
        isValid = false;
    }

    if (email === "" || !email.includes('@')) {
        document.getElementById('emailError').textContent = "Please enter a valid email address.";
        isValid = false;
    }

    if (password.length < 6) {
        document.getElementById('passwordError').textContent = "Password must be at least 6 characters.";
        isValid = false;
    }

    if (dob === "") {
        document.getElementById('dobError').textContent = "Date of birth is required.";
        isValid = false;
    }

    if (!genderMale && !genderFemale) {
        document.getElementById('genderError').textContent = "Please select your gender.";
        isValid = false;
    }

    if (!terms) {
        document.getElementById('termsError').textContent = "You must agree to the terms.";
        isValid = false;
    }

    // Jika ada apa-apa yang tidak valid, halang form daripada hantar
    if (!isValid) {
        e.preventDefault(); // Hentikan penghantaran
        alert("Invalid Submission: Please fill out all fields correctly.");
    } else {
        alert("Form submitted successfully!");
    }
});