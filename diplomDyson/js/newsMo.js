export default function initNews () {
    const moreNewsBtn = document.querySelector(".news__btn-mo");
    const hiddenNews = document.querySelectorAll(".news-card--hidden");

    if (moreNewsBtn) {
        if (!hiddenNews.length) {
            moreNewsBtn.style.display = "none";
        } else {
            let isNewsExpanded = false;
            const defaultBtnText = 
            moreNewsBtn.textContent.trim();

            moreNewsBtn.addEventListener("click", () => {
                isNewsExpanded = !isNewsExpanded;

                hiddenNews.forEach((news) => {
                    news.classList.toggle("is-visible");
                    moreNewsBtn.textContent =
                    isNewsExpanded
                    ? "Скрыть новости"
                    : defaultBtnText;
                })
            })
        }
    }
}