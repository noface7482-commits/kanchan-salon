// Booking Form Handler
const bookingForm = document.getElementById('bookingForm');

if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const service = document.getElementById('service').value;
        const date = document.getElementById('date').value;
        const time = document.getElementById('time').value;
        const message = document.getElementById('message').value;
        
        // Validate form
        if (!name || !phone || !service || !date || !time) {
            alert('Please fill in all required fields!');
            return;
        }
        
        // Create booking summary
        const bookingSummary = `
Booking Confirmation:
━━━━━━━━━━━━━━━━━━━━━━━━━━
Name: ${name}
Phone: ${phone}
Service: ${service}
Date: ${date}
Time: ${time}
${message ? `Notes: ${message}` : ''}
━━━━━━━━━━━━━━━━━━━━━━━━━━

We will contact you shortly to confirm your appointment.

Contact: +91 91033 40338
Address: JV63+HJ6, Main Bazar, Bishnah, Jammu
        `;
        
        // Show confirmation
        alert(bookingSummary);
        
        // Reset form
        bookingForm.reset();
    });
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Set minimum date for booking (today)
const dateInput = document.getElementById('date');
if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
}

console.log('KANCHAN SALON Website Loaded Successfully!');