export default function accordionFaq() {
    const accordion = document.querySelector(".faq__accordion");

    if (!accordion) return;

    accordion.addEventListener('click', (e) => {
        const header = e.target.closest('.faq-accordion__header');
        if (!header) return;

        const item = header.closest('.faq-accordion__item');
        const isOpen =item.classList.contains('is-open');

        accordion.querySelectorAll('.faq-accordion__item.is-open').forEach((openItem) => {
			openItem.classList.remove('is-open');
			openItem.querySelector('.faq-accordion__header').setAttribute('aria-expanded', 'false');
		});

		if (!isOpen) {
			item.classList.add('is-open');
			header.setAttribute('aria-expanded', 'true');
		}
    });
}