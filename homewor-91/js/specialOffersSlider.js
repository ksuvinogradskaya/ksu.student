export const specialOffersSlider = () => {
	new Swiper(".special-offers__products", {
		slidesPerView: 3,
		slidesPerGroup: 3,
		grid: {
			rows: 2, // 2 ряда
			fill: "row", // Заполнение по рядам
		},

		mousewheel: {
			forceToAxis: true,
		},
		spaceBetween:20,

		navigation: {
			prevEl: ".special-offers__prev",
			nextEl: ".special-offers__next",
		},
		pagination: {
			el: ".special-offers__counter",
			type: "fraction",
			renderFraction: function (currentClass, totalClass) {
				return `<span class="${currentClass}"></span> из <span class="${totalClass}"></span>`;
			},
		},
	});
};

