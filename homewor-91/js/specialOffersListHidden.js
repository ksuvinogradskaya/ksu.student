export default function initSpecialOffersList() {
	const list = document.querySelector(".special-offers__list");
	if (!list) return;

	const items = Array.from(list.querySelectorAll(".special-offers__item"));
	const moreLink = list.querySelector(".special-offers__details");
	const moreItem = list.querySelector(".specials-offers__item--link");

	const initialCount = 4; // сколько пунктов видно изначально
	const step = 4; // по сколько пунктов открывать за клик
	let visibleCount = initialCount;

	function updateList() {
		items.forEach((item, index) => {
			item.classList.toggle(
				"special-offers__item--hidden",
				index >= visibleCount,
			);
		});

		if (!moreLink || !moreItem) return;

		if (items.length <= initialCount) {
			moreItem.classList.add("specials-offers__item--hidden");
		} else {
			moreItem.classList.remove("specials-offers__item--hidden");
			moreLink.textContent =
				visibleCount >= items.length ? "Скрыть" : "Показать еще";
		}
	}

	moreLink?.addEventListener("click", (event) => {
		event.preventDefault();

		if (visibleCount >= items.length) {
			visibleCount = initialCount;
		} else {
			visibleCount += step;
		}

		updateList();
	});

	updateList();
}
