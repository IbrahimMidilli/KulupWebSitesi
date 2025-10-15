document.addEventListener('DOMContentLoaded', function() {

    const setActiveNavLink = () => {
        const navLinks = document.querySelectorAll('header nav ul li a');
        const currentPath = window.location.pathname.split('/').pop();
        
        navLinks.forEach(link => {
            const linkPath = link.getAttribute('href').split('/').pop();
            if (linkPath === currentPath || (currentPath === '' && linkPath === 'index.html')) {
                link.classList.add('active');
            }
        });
    };
    
    setActiveNavLink();

    const handleImageModal = () => {
        const modal = document.getElementById('imageModal');
        if (!modal) return;

        const modalImage = document.getElementById('modalImage');
        const closeBtn = document.querySelector('.close-btn');
        const galleryImages = document.querySelectorAll('.gallery-image');
        
        galleryImages.forEach(image => {
            image.addEventListener('click', function() {
                modal.style.display = 'flex';
                modalImage.src = this.src;
            });
        });

        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        modal.addEventListener('click', (event) => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    };

    handleImageModal();

    const handleContactForm = () => {
        const contactForm = document.getElementById('contact-form');
        if (!contactForm) return;

        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const formMessage = document.getElementById('form-message');
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();

            if (name === '' || email === '' || subject === '' || message === '') {
                formMessage.textContent = 'Lütfen tüm alanları doldurunuz!';
                formMessage.style.backgroundColor = 'rgba(255, 0, 0, 0.3)';
                formMessage.style.color = '#ffdddd';
                formMessage.style.display = 'block';
            } else {
                formMessage.textContent = 'Mesajınız başarıyla gönderildi!';
                formMessage.style.backgroundColor = 'rgba(0, 255, 0, 0.3)';
                formMessage.style.color = '#ddffdd';
                formMessage.style.display = 'block';
                contactForm.reset();
            }
        });
    };

    handleContactForm();

    const handleRegistrationForm = () => {
        const registrationForm = document.getElementById('kayit-formu');
        if (!registrationForm) return;
        
        registrationForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const formMessage = document.getElementById('kayit-form-message');
            const name = document.getElementById('reg-name').value.trim();
            const email = document.getElementById('reg-email').value.trim();

            if (name === '' || email === '') {
                formMessage.textContent = 'Lütfen adınızı ve e-posta adresinizi giriniz!';
                formMessage.style.backgroundColor = 'rgba(255, 0, 0, 0.3)';
                formMessage.style.color = '#ffdddd';
                formMessage.style.display = 'block';
            } else {
                formMessage.textContent = 'Kaydınız başarıyla alınmıştır. Teşekkür ederiz!';
                formMessage.style.backgroundColor = 'rgba(0, 255, 0, 0.3)';
                formMessage.style.color = '#ddffdd';
                formMessage.style.display = 'block';
                registrationForm.reset();
            }
        });
    };
    
    handleRegistrationForm();
    
    const handleGoTopButton = () => {
        const goTopBtn = document.getElementById('go-top-btn');
        if (!goTopBtn) return;
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                goTopBtn.classList.add('visible');
            } else {
                goTopBtn.classList.remove('visible');
            }
        });
    };

    handleGoTopButton();

});