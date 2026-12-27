export default function modalReviews() {
	const modal = document.querySelector("#modal-reviews");
	const openReviews = document.querySelector(".reviews-btn");
	const closeReviews = modal?.querySelector(".modal__close");
	const form = modal?.querySelector(".modal-reviews__form");
	const stars = modal?.querySelectorAll(".rating__star");

	if (!modal || !openReviews || !closeReviews) return;

	let currentRating = 0;

	// Функция подсветки звёзд до указанного индекса
	const highlightStars = (count, className) => {
		stars.forEach((star, index) => {
			star.classList.toggle(className, index < count);
		});
	};

	stars.forEach((star, index) => {
		const value = index + 1;

		// Подсветка при наведении
		star.addEventListener("mouseenter", () => {
			highlightStars(value, "is-hover");
		});

		// Сброс временной подсветки при уводе курсора
		star.addEventListener("mouseleave", () => {
			highlightStars(0, "is-hover");
		});

		// Фиксация оценки при клике
		star.addEventListener("click", () => {
			currentRating = value;
			highlightStars(currentRating, "is-active");
		});
	});

	const toggleModal = () => {
		const isOpen = modal.classList.toggle("modal--open");
		modal.setAttribute("aria-hidden", !isOpen);

		// Сбрасываем форму и звёзды при закрытии
		if (!isOpen && form) {
			form.reset();
			currentRating = 0;
			highlightStars(0, "is-active");
			highlightStars(0, "is-hover");
		}
	};

	openReviews.addEventListener("click", toggleModal);
	closeReviews.addEventListener("click", toggleModal);

	modal.addEventListener("click", (e) => {
		if (e.target === modal) {
			toggleModal();
		}
	});

	document.addEventListener("keydown", (e) => {
		if (e.key === "Escape" && modal.classList.contains("modal--open")) {
			toggleModal();
		}
	});
}
