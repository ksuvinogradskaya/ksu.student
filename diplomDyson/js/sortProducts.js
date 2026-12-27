export default function sortProducts(sortValue) {
	const wrapper = document.querySelector(
		".special-offers__products .swiper-wrapper",
	);
	const cards = Array.from(wrapper.querySelectorAll(".swiper-slide"));

	function getPrice(card) {
		const text = card.querySelector(
			".special-offers__price-current",
		).textContent;
		return Number(text.replace(/\D/g, ""));
	}

	if (sortValue === "popular") {
		cards.sort((a, b) => Number(a.dataset.popular || 0) - Number(b.dataset.popular || 0));
	}

	if (sortValue === "cheap") {
		cards.sort((a, b) => getPrice(a) - getPrice(b));
	}

	if (sortValue === "expensive") {
		cards.sort((a, b) => getPrice(b) - getPrice(a));
	}

	if (sortValue === "new") {
		cards.sort((a, b) => Number(b.dataset.new || 0) - Number(a.dataset.new || 0));
	}

	if (sortValue === "rating") {
		cards.sort((a, b) => Number(b.dataset.rating || 0) - Number(a.dataset.rating || 0));
	}

	// Вставляем отсортированные карточки (один раз)
	cards.forEach((card) => {
		wrapper.appendChild(card);
	});

	// Обновляем слайдер Swiper и перематываем на первый слайд
	const slider = document.querySelector(".special-offers__products");
	if (slider && slider.swiper) {
		slider.swiper.update();
		slider.swiper.slideTo(0);
	}
}
