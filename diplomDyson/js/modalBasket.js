export default function modalBasket() {
	const modal = document.querySelector("#modal-basket");
	const openBasket = document.querySelector(".header__actions-button");
	const closeBasket = modal.querySelector(".modal__close");
	if (!modal || !openBasket) return;

	const toggleModal = () => {
		modal.classList.toggle("modal--open");
	};

	openBasket.addEventListener("click", toggleModal);
	closeBasket.addEventListener("click", toggleModal);

	modal.addEventListener("click",(e) => {
		if (e.target === modal) {
			toggleModal();
		}
	})

	document.addEventListener("keydown",(e) => {
		if(e.key === "Escape" && modal.classList.contains("modal--open")) {
			toggleModal()
		}
	})
}
