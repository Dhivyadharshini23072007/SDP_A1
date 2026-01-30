document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('registrationForm');
  const nameInput = document.getElementById('name');
  const ageInput = document.getElementById('age');
  const contactInput = document.getElementById('contact');
  const emailInput = document.getElementById('email');
  const nameError = document.getElementById('nameError');
  const ageError = document.getElementById('ageError');
  const contactError = document.getElementById('contactError');
  const emailError = document.getElementById('emailError');
  const formMessage = document.getElementById('formMessage');

  function clearErrors(){
    [nameError,ageError,contactError,emailError].forEach(e => e.textContent = '');
    formMessage.textContent = '';
    formMessage.className = 'form-message';
  }

  function validate(){
    clearErrors();
    let valid = true;
    const name = nameInput.value.trim();
    const age = parseInt(ageInput.value, 10);
    const contact = contactInput.value.replace(/[^0-9]/g, '');
    const email = emailInput.value.trim();

    // Name: letters and spaces, at least 2 chars
    if(!/^[A-Za-z\s]{2,}$/.test(name)){
      nameError.textContent = 'Please enter a valid name (letters and spaces only).';
      valid = false;
    }

    // Age: number 0-120
    if(Number.isNaN(age) || age < 0 || age > 120){
      ageError.textContent = 'Please enter a valid age (0-120).';
      valid = false;
    }

    // Contact: 10 digits (simple validation)
    if(!/^\d{10}$/.test(contact)){
      contactError.textContent = 'Please enter a 10-digit phone number (digits only).';
      valid = false;
    }

    // Email: simple regex
    if(!/^\S+@\S+\.\S+$/.test(email)){
      emailError.textContent = 'Please enter a valid email address.';
      valid = false;
    }

    return { valid, data: { name, age, contact, email } };
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const result = validate();
    if(!result.valid){
      formMessage.textContent = 'Please correct the errors above and resubmit.';
      formMessage.classList.add('error');
      return;
    }

    // Simulate successful registration: store in localStorage and show success message
    const registrations = JSON.parse(localStorage.getItem('registrations') || '[]');
    registrations.push(result.data);
    localStorage.setItem('registrations', JSON.stringify(registrations));

    formMessage.textContent = 'Registration successful! Thank you.';
    formMessage.classList.add('success');
    form.reset();
  });
});