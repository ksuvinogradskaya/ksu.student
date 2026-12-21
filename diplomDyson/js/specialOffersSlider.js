export const specialOffersSlider = () => {
	new Swiper(".special-offers__products", {
		slidesPerView: 1,
		slidesPerGroup: 1,
		grid: {
			rows: 1,
			fill: "row",
		},

		mousewheel: {
			forceToAxis: true,
		},
		spaceBetween: 10,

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
		breakpoints: {
			576: {
				slidesPerView: 2,
				slidesPerGroup: 2,
				spaceBetween: 10,
				grid: {
					rows: 1,
					fill: "row",
				},
			},

			768: {
				slidesPerView: 3,
				slidesPerGroup: 3,
				spaceBetween: 12,
				grid: {
					rows: 2, // 2 ряда
					fill: "row", // Заполнение по рядам
				},
			},

			1200: {
				slidesPerView: 3,
				slidesPerGroup: 3,
				spaceBetween: 20,
				grid: {
					rows: 2, // 2 ряда
					fill: "row", // Заполнение по рядам
				},
			},
		},
	});
};
