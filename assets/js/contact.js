document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('project-enquiry-form');
    const status = document.getElementById('contact-form-status');

    if (!form || !status) return;

    document.querySelectorAll('.contact-faq-accordion .faq-item').forEach((item) => {
        item.querySelector('.faq-question').addEventListener('click', () => {
            document.querySelectorAll('.contact-faq-accordion .faq-item').forEach((faqItem) => {
                faqItem.querySelector('.faq-question').setAttribute(
                    'aria-expanded',
                    faqItem.classList.contains('active')
                );
            });
        });
    });

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!form.reportValidity()) return;

        const formData = new FormData(form);
        const name = formData.get('name');
        const email = formData.get('email');
        const phone = formData.get('phone') || 'Not provided';
        const projectType = formData.get('projectType') || 'Not specified';
        const message = formData.get('message');
        const subject = encodeURIComponent(`Project enquiry from ${name}`);
        const body = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nProject type: ${projectType}\n\nProject details:\n${message}`
        );

        status.textContent = 'Your email app should open with the enquiry details. This demo uses a sample email address, so replace it with your real contact address before launch.';
        window.location.href = `mailto:hello@fortisconstruction.example?subject=${subject}&body=${body}`;
    });
});
