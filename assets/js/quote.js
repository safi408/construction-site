document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('quote-request-form');
    const status = document.getElementById('quote-form-status');
    const imageInput = document.getElementById('quote-images');
    const fileList = document.getElementById('quote-file-list');
    const maxFiles = 5;
    const maxFileSize = 5 * 1024 * 1024;
    const allowedImageTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];

    document.querySelectorAll('.quote-faq-accordion .faq-item').forEach((item) => {
        item.querySelector('.faq-question').addEventListener('click', () => {
            document.querySelectorAll('.quote-faq-accordion .faq-item').forEach((faqItem) => {
                faqItem.querySelector('.faq-question').setAttribute(
                    'aria-expanded',
                    faqItem.classList.contains('active')
                );
            });
        });
    });

    if (!form || !status || !imageInput || !fileList) return;

    imageInput.addEventListener('change', () => {
        status.textContent = '';
        fileList.replaceChildren();

        const files = Array.from(imageInput.files || []);
        const invalidFile = files.find((file) => !allowedImageTypes.includes(file.type));
        if (invalidFile) {
            imageInput.value = '';
            status.textContent = 'Please choose JPG, PNG, GIF, or WEBP image files only.';
            return;
        }

        const oversizedFile = files.find((file) => file.size > maxFileSize);
        if (oversizedFile) {
            imageInput.value = '';
            status.textContent = 'Each image must be 5 MB or smaller.';
            return;
        }

        if (files.length > maxFiles) {
            imageInput.value = '';
            status.textContent = `Please select no more than ${maxFiles} images.`;
            return;
        }

        files.forEach((file) => {
            const item = document.createElement('li');
            item.textContent = `${file.name} (${(file.size / (1024 * 1024)).toFixed(2)} MB)`;
            fileList.append(item);
        });
    });

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!form.reportValidity()) return;

        const values = new FormData(form);
        const fullName = `${values.get('firstName')} ${values.get('lastName')}`;
        const images = Array.from(imageInput.files || []).map((file) => file.name);
        const fields = [
            ['First name', 'firstName'],
            ['Last name', 'lastName'],
            ['Email', 'email'],
            ['Phone', 'phone'],
            ['Company', 'company'],
            ['Services', 'services'],
            ['Message', 'message'],
        ];
        const body = fields
            .map(([label, key]) => `${label}: ${values.get(key) || 'Not provided'}`)
            .join('\n') +
            `\n\nSelected image files: ${images.length ? images.join(', ') : 'None'}` +
            (images.length ? '\nPlease attach the selected image files to this email.' : '');
        const subject = encodeURIComponent(`Free quote request from ${fullName}`);
        const encodedBody = encodeURIComponent(body);

        status.textContent = images.length
            ? 'Your email app should open with your quote request. Attach the selected images to the draft before sending; this demo does not upload files.'
            : 'Your email app should open with your quote request. This demo uses a sample email address, so replace it with your real contact address before launch.';
        window.location.href = `mailto:hello@fortisconstruction.example?subject=${subject}&body=${encodedBody}`;
    });
});
