import HeaderFixed from './headerFixed.js';
import BurgerMenu from './burger.js';
import initSpecialOffersList from './specialOffersListHidden.js';
import initDropdown from './dropdown.js';
import calculateProductQuantity from './calculateProductQuantity.js';
import {specialOffersSlider} from './specialOffersSlider.js';

try {
	const headerFixed = new HeaderFixed({
		HEADER: 'header',
		HEADER_FIXED: 'header--fixed',
	});

	new BurgerMenu(
		{
			BURGER: 'burger',
			BURGER_OPEN: 'burger--open',
			HEADER_MENU: 'header__menu',
			HEADER_MENU_OPEN: 'header__menu--open',
			lABEL: {
				OPEN: 'Открыть меню',
				CLOSE: 'Закрыть меню',
			},
			PAGE_BODY: 'page__body',
			PAGE_BODY_NO_SCROLL: 'page__body--no-scroll',
			MENU_LINK: 'menu__link',
			BREAKPOINT: 1200,
			MAIN: 'main',
		},
		headerFixed,
	);

	initSpecialOffersList();
	calculateProductQuantity();
	specialOffersSlider();
	initDropdown('.dropdown', (sortValue) => {
		console.log('Выбранная сортировка:', sortValue);
	});

	// new Modal({
	// 	PAGE_BODY: 'page__body',
	// 	PAGE_BODY_NO_SCROLL: 'page__body--no-scroll',
	// });

} catch (error) {
	console.error(error);
}