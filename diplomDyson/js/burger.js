export default class BurgerMenu {
	constructor(config, headerFixedInstance = null) {
		this.config = config;
		this.burgerButton = document.querySelector(`.${this.config.BURGER}`);
		this.burgerMenu = document.querySelector(`.${this.config.HEADER_MENU}`);
		this.body = document.querySelector(`.${this.config.PAGE_BODY}`);
		this.headerFixedInstance = headerFixedInstance;
		this.main = document.querySelector(`.${this.config.MAIN}`);

		if (!this.burgerButton || !this.burgerMenu || !this.body) {
			throw new Error('Required DOM elements are missing.');
		}

		this.lastWidth = window.innerWidth;
		this.isMobileView = this.lastWidth <= this.config.BREAKPOINT;

		this.onBurgerClick = this.onBurgerClick.bind(this);
		this.onBodyClick = this.onBodyClick.bind(this);
		this.onKeyDown = this.onKeyDown.bind(this);
		this.handleTouchStart = this.handleTouchStart.bind(this);
		this.handleTouchMove = this.handleTouchMove.bind(this);
		this.handleTouchEnd = this.handleTouchEnd.bind(this);
		this.onWindowResize = this.onWindowResize.bind(this);
		this.hideBurgerMenu = this.hideBurgerMenu.bind(this);

		this.manageEvents();
		this.hideBurgerMenu();

		window.addEventListener('resize', this.onWindowResize);
		window.addEventListener('orientationchange', this.hideBurgerMenu);
		window.addEventListener('pageshow', (event) => {
			if (event.persisted) {
				this.hideBurgerMenu();
			}
		});
	}

	manageEvents() {
		if (this.isMobileView) {
			this.initEvents();
		} else {
			this.removeEvents();
			this.hideBurgerMenu();
		}
	}

	initEvents() {
		// Click events
		this.burgerButton.addEventListener('click', this.onBurgerClick);
		this.body.addEventListener('click', this.onBodyClick);

		// Keyboard events
		document.addEventListener('keydown', this.onKeyDown);

		// Touch events
		this.body.addEventListener('touchstart', this.handleTouchStart);
		this.body.addEventListener('touchmove', this.handleTouchMove);
		this.body.addEventListener('touchend', this.handleTouchEnd);
	}

	removeEvents() {
		// Click events
		this.burgerButton.removeEventListener('click', this.onBurgerClick);
		this.body.removeEventListener('click', this.onBodyClick);

		// Keyboard events
		document.removeEventListener('keydown', this.onKeyDown);

		// Touch events
		this.body.removeEventListener('touchstart', this.handleTouchStart);
		this.body.removeEventListener('touchmove', this.handleTouchMove);
		this.body.removeEventListener('touchend', this.handleTouchEnd);
	}

	onWindowResize() {
		const currentWidth = window.innerWidth;
		if (currentWidth === this.lastWidth) return;
		this.lastWidth = currentWidth;

		const isNowMobileView = currentWidth <= this.config.BREAKPOINT;

		if (this.isMobileView !== isNowMobileView) {
			this.isMobileView = isNowMobileView;
			this.manageEvents();
		}

		if (this.isBurgerMenuOpen()) {
			this.hideBurgerMenu();
		}
	}

	// Click events
	onBurgerClick() {
		const isOpen = this.burgerButton.classList.toggle(this.config.BURGER_OPEN);
		this.burgerButton.ariaLabel = isOpen
			? this.config.lABEL.CLOSE
			: this.config.lABEL.OPEN;
		this.burgerButton.ariaExpanded = isOpen;
		this.burgerMenu.classList.toggle(this.config.HEADER_MENU_OPEN, isOpen);
		this.body.classList.toggle(this.config.PAGE_BODY_NO_SCROLL, isOpen);

		if (this.main) {
			this.main.style.pointerEvents = isOpen ? 'none' : '';
		}

		if (this.headerFixedInstance) {
			if (isOpen) {
				this.headerFixedInstance.removeFixedClass();
			} else {
				this.headerFixedInstance.updateFixedClass();
			}
		}
	}

	// Keyboard events
	onKeyDown(event) {
		if (event.key === 'Escape' && this.isBurgerMenuOpen()) {
			this.hideBurgerMenu();
			this.burgerButton.focus();
		}
	}

	hideBurgerMenu() {
		const wasOpen = this.isBurgerMenuOpen();
		this.burgerButton.classList.remove(this.config.BURGER_OPEN);
		this.burgerButton.ariaLabel = this.config.lABEL.OPEN;
		this.burgerButton.ariaExpanded = false;
		this.burgerMenu.classList.remove(this.config.HEADER_MENU_OPEN);
		this.body.classList.remove(this.config.PAGE_BODY_NO_SCROLL);
		this.burgerMenu.style.transform = '';
		this.burgerMenu.style.transition = '';

		if (this.main) {
			this.main.style.pointerEvents = '';
		}

		if (wasOpen && this.headerFixedInstance) {
			this.headerFixedInstance.updateFixedClass();
		}
	}

	isBurgerMenuOpen() {
		return this.burgerMenu.classList.contains(this.config.HEADER_MENU_OPEN);
	}

	onBodyClick(event) {
		const target = event.target;
		const isLinkInMenu = target.classList.contains(this.config.MENU_LINK);
		const isMenuOpen = this.isBurgerMenuOpen();
		const isClickOutsideMenu =
			!target.closest(`.${this.config.HEADER_MENU}`) &&
			!target.closest(`.${this.config.BURGER}`);

		if (
			(isLinkInMenu && window.innerWidth <= this.config.BREAKPOINT) ||
			(isMenuOpen && isClickOutsideMenu)
		) {
			this.hideBurgerMenu();
		}
	}

	// Touch events
	handleTouchStart(event) {
		if (!this.isBurgerMenuOpen()) return;
		this.touchStartX = event.changedTouches[0].screenX;
		this.burgerMenu.style.transition = 'none';
	}

	handleTouchMove(event) {
		if (!this.isBurgerMenuOpen()) return;
		const currentX = event.changedTouches[0].screenX;
		const translateX = Math.min(0, currentX - this.touchStartX);
		this.burgerMenu.style.transform = `translateX(${translateX}px)`;
	}

	handleTouchEnd(event) {
		if (!this.isBurgerMenuOpen()) return;
		const touchEndX = event.changedTouches[0].screenX;
		const swipeDistance = touchEndX - this.touchStartX;

		this.burgerMenu.style.transition = '';
		this.burgerMenu.style.transform = '';

		if (swipeDistance < -70) {
			this.hideBurgerMenu();
		}
	}
}