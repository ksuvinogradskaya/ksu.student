import HeaderFixed from "./headerFixed.js";
import BurgerMenu from "./burger.js";
import Modal from "./modal.js";
import modalBasket from "./modalBasket.js";
import initSpecialOffersList from "./specialOffersListHidden.js";
import initDropdown from "./dropdown.js";
import sortProducts from "./sortProducts.js";
import calculateProductQuantity from "./calculateProductQuantity.js";
import { specialOffersSlider } from "./specialOffersSlider.js";
import initCart from "./initCart.js";
import modalReviews from "./modalReviews.js";
import initReviews from "./reviews.js";
import initNews from "./newsMo.js";
import accordionFaq from "./accordionFaq.js";

try {
	const headerFixed = new HeaderFixed({
		HEADER: "header",
		HEADER_FIXED: "header--fixed",
	});

	new BurgerMenu(
		{
			BURGER: "burger",
			BURGER_OPEN: "burger--open",
			HEADER_MENU: "header__menu",
			HEADER_MENU_OPEN: "header__menu--open",
			lABEL: {
				OPEN: "Открыть меню",
				CLOSE: "Закрыть меню",
			},
			PAGE_BODY: "page__body",
			PAGE_BODY_NO_SCROLL: "page__body--no-scroll",
			MENU_LINK: "menu__link",
			BREAKPOINT: 1200,
			MAIN: "main",
		},
		headerFixed,
	);

	modalBasket();
	initSpecialOffersList();
	initDropdown(".dropdown", (sortValue) => {
		sortProducts(sortValue);
	});
	calculateProductQuantity();
	specialOffersSlider();
	initCart();
	modalReviews();
	initReviews();
	initNews();
	accordionFaq();

	new Modal({
		PAGE_BODY: "page__body",
		PAGE_BODY_NO_SCROLL: "page__body--no-scroll",
		MODAL: "modal",
		MODAL_OPEN: "modal--open",
		MODAL_WINDOW: "modal__window",
		MODAL_WINDOW_OPEN: "modal__window--open",
	});
} catch (error) {
	console.error(error);
}
