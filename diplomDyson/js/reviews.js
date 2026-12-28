export default function initReviews() {
	const reviewBodies = document.querySelectorAll(".reviews-card__body");

	// 0. Настройка fslightbox для каждой карточки отзыва
	reviewBodies.forEach((body, reviewIndex) => {
		const images = body.querySelectorAll("img");
		const galleryId = `review-${reviewIndex}`;

		images.forEach((img) => {
			const existingLink = img.closest("a");
			const fullSrc = img.dataset.full || existingLink?.getAttribute("href") || img.src;

			if (existingLink) {
				existingLink.setAttribute("data-fslightbox", galleryId);
				existingLink.setAttribute("data-type", "image");
				if (!existingLink.getAttribute("href") || existingLink.getAttribute("href") === "#") {
					existingLink.setAttribute("href", fullSrc);
				}
			} else {
				const link = document.createElement("a");
				link.href = fullSrc;
				link.setAttribute("data-fslightbox", galleryId);
				link.setAttribute("data-type", "image");
				link.style.display = "block";
				img.parentNode.insertBefore(link, img);
				link.appendChild(img);
			}
		});
	});

	// Пересканируем DOM, чтобы fslightbox зарегистрировал созданные ссылки
	if (typeof window.refreshFsLightbox === "function") {
		window.refreshFsLightbox();
	}

	// 1. Раскрытие скрытых фото внутри карточек
	reviewBodies.forEach((body) => {
		const btn = body.querySelector(".reviews-card__btn");
		const btnText = body.querySelector(".reviews-card__btn-text");
		const hiddenItems = body.querySelectorAll(".reviews-card__item--hidden");

		if (!btn || !hiddenItems.length) {
			if (btn) btn.style.display = "none";
			return;
		}

		let isExpanded = false;
		const defaultText = btnText
			? btnText.textContent.trim()
			: "Смотреть все фото";

		btn.setAttribute("aria-expanded", "false");

		btn.addEventListener("click", () => {
			isExpanded = !isExpanded;

			hiddenItems.forEach((item) => {
				item.classList.toggle("is-visible", isExpanded);
			});

			btn.classList.toggle("is-active", isExpanded);
			btn.setAttribute("aria-expanded", String(isExpanded));

			if (btnText) {
				btnText.textContent = isExpanded ? "Скрыть фото" : defaultText;
			}
		});
	});

	// 2. Раскрытие скрытых карточек отзывов (кнопка «Показать еще»)
	const moreReviewsBtn = document.querySelector(".reviews__btn-mo");
	const hiddenReviews = document.querySelectorAll(".reviews__item--hidden");

	if (moreReviewsBtn) {
		if (!hiddenReviews.length) {
			moreReviewsBtn.style.display = "none";
		} else {
			let isReviewsExpanded = false;
			const defaultBtnText = moreReviewsBtn.textContent.trim();

			moreReviewsBtn.addEventListener("click", () => {
				isReviewsExpanded = !isReviewsExpanded;

				hiddenReviews.forEach((review) => {
					review.classList.toggle("is-visible", isReviewsExpanded);
				});

				moreReviewsBtn.classList.toggle("is-active", isReviewsExpanded);
				moreReviewsBtn.textContent = isReviewsExpanded
					? "Скрыть отзывы"
					: defaultBtnText;
			});
		}
	}
}