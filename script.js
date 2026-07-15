
        
        // EmailJS
        (function(){ emailjs.init("V1UIYxx7ttlpCQ9mE"); })();

        // Date minimum
        const dateInput = document.getElementById('date');
        dateInput.min = new Date().toISOString().split('T')[0];

        // Booking form 
document.getElementById('appointmentForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const submitBtn = document.getElementById('submitBtn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    const rawTime = document.getElementById('time').value;

    const templateParams = {
        to_email: 'faisalfayyaz500@gmail.com',
        patient_name: document.getElementById('name').value,
        patient_email: document.getElementById('email').value,
        patient_phone: document.getElementById('phone').value,
        appointment_date: document.getElementById('date').value,
        // appointment_time: formatTimeTo12Hour(rawTime),   // ✅ 12-hour format
        appointment_time: formatTimeTo12Hour(document.getElementById('time').value), // ✅ now works
            // service_type: document.getElementById('service').value,
        service_type: document.getElementById('service').value,
        preferred_doctor: document.getElementById('doctor')?.value || 'No preference',  // ✅ lowercase id
        additional_notes: document.getElementById('message').value || 'No additional notes',
        booking_timestamp: new Date().toLocaleString('en-US', {
            weekday: 'long', year: 'numeric', month: 'long',
            day: 'numeric', hour: '2-digit', minute: '2-digit'
        })
    };

    emailjs.send('service_jjp65dw', 'template_riihxsb', templateParams)
        .then(function() {
            alert('✅ Appointment Booked Successfully!\n\nThank you! Your appointment has been confirmed.\n\nWe will contact you shortly to confirm the details.');
            document.getElementById('appointmentForm').reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, function() {
            alert('❌ Booking Failed\n\nSorry, there was an error sending your appointment request.\n\nPlease try again or contact us directly at:\n0331-0368357\n0333-2152098');
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        });
});























        // Mobile menu 
        const mobileMenu = document.querySelector('.mobile-menu');
        const navUl = document.querySelector('nav ul');
        if (mobileMenu) {
            mobileMenu.addEventListener('click', function() {
                navUl.classList.toggle('active');
            });
        }

        //  Stats counter
        let statsAnimated = false;
        const statsSection = document.getElementById('statsSection');

        function animateCounters() {
            if (statsAnimated) return;
            statsAnimated = true;
            document.querySelectorAll('.number').forEach(counter => {
                const target = +counter.getAttribute('data-count');
                counter.innerText = '0';
                const duration = 1800; // ms
                const steps = 60;
                const increment = Math.ceil(target / steps);
                let current = 0;
                const timer = setInterval(() => {
                    current = Math.min(current + increment, target);
                    counter.innerText = current;
                    if (current >= target) clearInterval(timer);
                }, duration / steps);
            });
        }

        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.4 });

        if (statsSection) statsObserver.observe(statsSection);

        // Testimonial auto-slider (5 seconds) 
        const testimonials = document.querySelectorAll('.testimonial');
        const progressFill = document.querySelector('.progress-fill');
        let currentIndex = 0;
        let autoSlideTimer;

        function showTestimonial(index) {
            testimonials.forEach(t => t.classList.remove('active'));
            testimonials[index].classList.add('active');
            // Reset progress bar animation
            if (progressFill) {
                progressFill.style.transition = 'none';
                progressFill.style.width = '0%';
                requestAnimationFrame(() => {
                    requestAnimationFrame(() => {
                        progressFill.style.transition = 'width 5s linear';
                        progressFill.style.width = '100%';
                    });
                });
            }
        }

        function nextTestimonial() {
            currentIndex = (currentIndex + 1) % testimonials.length;
            showTestimonial(currentIndex);
        }

        function prevTestimonial() {
            currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
            showTestimonial(currentIndex);
        }

        function startAutoSlide() {
            stopAutoSlide();
            autoSlideTimer = setInterval(nextTestimonial, 5000);
        }

        function stopAutoSlide() {
            if (autoSlideTimer) clearInterval(autoSlideTimer);
        }

        // Bind manual buttons
        document.querySelector('.next').addEventListener('click', () => {
            nextTestimonial();
            startAutoSlide(); 
        });
        document.querySelector('.prev').addEventListener('click', () => {
            prevTestimonial();
            startAutoSlide();
        });

        // Pause on hover
        const slider = document.querySelector('.testimonial-slider');
        slider.addEventListener('mouseenter', stopAutoSlide);
        slider.addEventListener('mouseleave', startAutoSlide);

        // Kick off
        showTestimonial(0);
        startAutoSlide();
    

    //  Convert time to 12-hour 
    // function formatTimeTo12Hour(time) {
    //     if (!time) return 'Not specified';

    //     let [hour, minute] = time.split(':');
    //     hour = parseInt(hour, 10);

    //     const ampm = hour >= 12 ? 'PM' : 'AM';
    //     hour = hour % 12;
    //     hour = hour ? hour : 12;

    //     return `${hour}:${minute} ${ampm}`;
    // }

























    function formatTimeTo12Hour(time) {
    if (!time || !time.includes(':')) return 'Not specified';

    let [hour, minute] = time.split(':');
    hour = parseInt(hour, 10);

    if (isNaN(hour)) return 'Not specified';

    const ampm = hour >= 12 ? 'PM' : 'AM';
    hour = hour % 12;
    hour = hour ? hour : 12;

    return `${hour}:${minute} ${ampm}`;
}

    document.addEventListener('DOMContentLoaded', function () {
    //  Initialize EmailJS
        emailjs.init("V1UIYxx7ttlpCQ9mE");

        const appointmentForm = document.getElementById('appointmentForm');

        if (appointmentForm) {
            appointmentForm.addEventListener('submit', function (e) {
                e.preventDefault();

                const submitBtn = document.getElementById('submitBtn');
                const originalText = submitBtn.textContent;

                submitBtn.textContent = "Sending...";
                submitBtn.disabled = true;

                // form data
                const formData = {
                    patient_name: document.getElementById('name').value.trim(),
                    patient_email: document.getElementById('email').value.trim(),
                    patient_phone: document.getElementById('phone').value.trim(),
                    appointment_date: document.getElementById('date').value,
                    appointment_time: document.getElementById('time').value,
                    service_type: document.getElementById('service').value,
                  preferred_doctor: document.getElementById('doctor')?.value || 'No preference',
                    // preferred_doctor: document.getElementById('Doctor')?.value || 'No preference',
                    additional_notes: document.getElementById('message').value.trim() || 'No additional notes',
                    booking_timestamp: new Date().toLocaleString()
                };

                //  Validation
                if (!formData.patient_name || !formData.patient_email || !formData.patient_phone ||
                    !formData.appointment_date || !formData.appointment_time || !formData.service_type) {

                    alert('❌ Please fill all required fields');
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    return;
                }

                //  Send email
                sendAppointmentEmail(formData, submitBtn, originalText);
            });
        }
    });


    //  Send Email Function
    function sendAppointmentEmail(formData, submitBtn, originalText) {

        const formattedTime = formatTimeTo12Hour(formData.appointment_time); 

        const templateParams = {
            to_email: 'faisalfayyaz500@gmail.com',
            patient_name: formData.patient_name,
            patient_email: formData.patient_email,
            patient_phone: formData.patient_phone,
            appointment_date: formData.appointment_date,
            appointment_time: formattedTime, 
            service_type: formData.service_type,
            preferred_doctor: formData.preferred_doctor, 
            additional_notes: formData.additional_notes,
            booking_timestamp: formData.booking_timestamp
        };

        console.log("Sending data:", templateParams); 

        emailjs.send('service_jjp65dw', 'template_riihxsb', templateParams)
            .then(function () {

                showSuccessNotification(
                    formData.patient_name,
                    formData.appointment_date,
                    formattedTime 
                );

                document.getElementById('appointmentForm').reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;

            }, function () {

                showErrorNotification();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            });
    }


    //  Success Message
    function showSuccessNotification(name, date, time) {
        alert(`✅ Appointment Booked Successfully!

    Thank you, ${name}!

    📅 Date: ${formatDate(date)}
    🕐 Time: ${time}

    We will contact you shortly.

    📞 0331-0368357
    📞 0333-2152098`);
    }


    // ❌ Error Message
    function showErrorNotification() {
        alert(`❌ Booking Failed

    Please try again or call:
    📞 0331-0368357`);
    }


    //  Format Date
    function formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }


    //  WhatsApp 
    function sendWhatsApp() {

        const name = document.getElementById("name")?.value || "Patient";
        const phone = document.getElementById("phone")?.value || "Not provided";
        const date = document.getElementById("date")?.value || "Not selected";
        const time = formatTimeTo12Hour(document.getElementById("time")?.value);
        const service = document.getElementById("service")?.value || "General Inquiry";
        const doctor = document.getElementById("doctor")?.value || "No preference";

        const message = `Hello Noor Dental Clinic,

    I want to book an appointment.

    Name: ${name}
    Phone: ${phone}
    Date: ${date}
    Time: ${time}
    Service: ${service}
    Doctor: ${doctor}`;

        const url = "https://wa.me/923310368357?text=" + encodeURIComponent(message);
        window.open(url, "_blank");
    }



