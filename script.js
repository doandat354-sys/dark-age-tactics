document.addEventListener('DOMContentLoaded', () => {
    const langButtons = document.querySelectorAll('.lang-button');
    const elementsToTranslate = document.querySelectorAll('[data-en], [data-vi]');
    const colorSelect = document.getElementById('color-select');
    const body = document.body;

    // Language Switching
    langButtons.forEach(button => {
        button.addEventListener('click', () => {
            const lang = button.id.split('-')[1];

            langButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            elementsToTranslate.forEach(el => {
                const translation = el.dataset[lang];
                if (translation) {
                    el.innerHTML = translation;
                }
            });
        });
    });

    // Set default language to English
    document.getElementById('lang-en').click();

    // Color Theme Switching
    colorSelect.addEventListener('change', function() {
        const selectedTheme = this.value;
        body.className = ''; // Remove all existing classes
        
        if (selectedTheme === 'image') {
            body.classList.add('theme-image');
        } else if (selectedTheme === 'default') {
            body.classList.add('theme-default');
        } else {
            body.classList.add(`theme-${selectedTheme}`);
        }
    });
});