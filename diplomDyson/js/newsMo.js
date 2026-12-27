export default function initNews() {
	const moreNewsBtn = document.querySelector(".news__btn-mo");
	const hiddenNews = document.querySelectorAll(".news-card--hidden");

	// Если кнопки нет — выходим
	if (!moreNewsBtn) return;

	// Если скрытых новостей нет — прячем кнопку
	if (!hiddenNews.length) {
		moreNewsBtn.style.display = "none";
		return;
	}

	let isNewsExpanded = false;
	const defaultBtnText = moreNewsBtn.textContent.trim();

	moreNewsBtn.addEventListener("click", () => {
		// Меняем состояние: было закрыто -> стало открыто (и наоборот)
		isNewsExpanded = !isNewsExpanded;

		// Каждой скрытой карточке добавляем или убираем класс is-visible
		hiddenNews.forEach((news) => {
			news.classList.toggle("is-visible");
		});

		// Меняем текст кнопки
		moreNewsBtn.textContent = isNewsExpanded ? "Скрыть новости" : defaultBtnText;
	});
}