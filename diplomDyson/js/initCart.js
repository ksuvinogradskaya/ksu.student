export default function initCart() {
	const basketList = document.querySelector('.modal-basket__list');
	const totalPriceEl = document.querySelector('.modal-basket__total-price');

	if (!basketList || !totalPriceEl) return;

	// Удаляем статичный блок "Корзина пуста" из HTML, если он есть рядом со списком
	const modalWindow = basketList.closest('[data-modal-window], .modal__window');
	if (modalWindow) {
		modalWindow.querySelectorAll('.modal-basket__empty').forEach((el) => {
			if (!basketList.contains(el)) {
				el.remove();
			}
		});
	}

	let cart = JSON.parse(localStorage.getItem('dyson_cart')) || [];

	function updateCart() {
		localStorage.setItem('dyson_cart', JSON.stringify(cart));
		renderCart();
	}

	function renderCart() {
		if (cart.length === 0) {
			basketList.innerHTML = `<li class="modal-basket__empty">Корзина пуста</li>`;
			totalPriceEl.textContent = '0 ₽';
			return;
		}

		basketList.innerHTML = '';
		let totalSum = 0;

		cart.forEach((item, index) => {
			totalSum += item.price * item.count;

			const li = document.createElement('li');
			li.className = 'cart-item';
			li.innerHTML = `
				<img src="${item.img}" alt="${item.title}" class="cart-item__img">
				<div class="cart-item__info">
					<h3 class="cart-item__title">${item.title}</h3>
					<span class="cart-item__price">${(item.price * item.count).toLocaleString('ru-RU')} ₽</span>
				</div>
				<div class="cart-item__counter">
					<button class="cart-item__btn" data-action="minus" data-index="${index}">-</button>
					<span class="cart-item__count">${item.count}</span>
					<button class="cart-item__btn" data-action="plus" data-index="${index}">+</button>
				</div>
				<button class="cart-item__remove" data-action="remove" data-index="${index}">Удалить</button>
			`;
			basketList.appendChild(li);
		});

		totalPriceEl.textContent = `${totalSum.toLocaleString('ru-RU')} ₽`;
	}

	document.addEventListener('click', (e) => {
		const addBtn = e.target.closest('button');
		if (!addBtn || addBtn.textContent.trim() !== 'В корзину') return;

		const card = addBtn.closest('.special-offers__product, li, article, div');
		if (!card) return;

		// Ищем реальное название товара (исключая заголовок секции/карточки "Специальные предложения")
		const textElements = Array.from(card.querySelectorAll('p, h3, h4'));
		const titleEl = textElements.find((el) => {
			const text = el.textContent.trim();
			return (
				text &&
				text !== 'Специальные предложения' &&
				text !== 'В наличии' &&
				!text.includes('%') &&
				!/\d+\s*[Р₽p]/i.test(text)
			);
		});

		const title = titleEl ? titleEl.textContent.trim() : 'Товар Dyson';
		const imgEl = card.querySelector('img');
		const sourceEl = card.querySelector('picture source');
		const img =
			imgEl?.currentSrc ||
			sourceEl?.getAttribute('srcset') ||
			imgEl?.getAttribute('src') ||
			'';

		// Берем первую (актуальную) цену до зачеркнутой старой цены
		const priceMatch = card.textContent.match(/(\d[\d\s]*)\s*[Р₽p]/i);
		const price = priceMatch ? Number(priceMatch[1].replace(/\s/g, '')) : 0;

		const countEl = card.querySelector(
			'.special-offers__footer-quantity, [data-count], .counter__value',
		);
		const parsedCount = countEl ? Number(countEl.textContent) : 1;
		const count = parsedCount > 0 ? parsedCount : 1;

		const existingItem = cart.find((item) => item.title === title);

		if (existingItem) {
			existingItem.count += count;
		} else {
			cart.push({ title, price, img, count });
		}

		updateCart();

		// Сбрасываем счетчик карточки на 1
		if (countEl) {
			countEl.textContent = '1';
			const minusBtn = card.querySelector('.special-offers__footer-minus');
			if (minusBtn) minusBtn.disabled = true;
		}

		const oldText = addBtn.textContent;
		addBtn.textContent = 'Добавлено ✓';
		addBtn.disabled = true;
		setTimeout(() => {
			addBtn.textContent = oldText;
			addBtn.disabled = false;
		}, 1000);
	});

	basketList.addEventListener('click', (e) => {
		const btn = e.target.closest('button');
		if (!btn) return;

		const action = btn.dataset.action;
		const index = Number(btn.dataset.index);

		if (action === 'plus') {
			cart[index].count += 1;
		} else if (action === 'minus') {
			cart[index].count -= 1;
			if (cart[index].count <= 0) cart.splice(index, 1);
		} else if (action === 'remove') {
			cart.splice(index, 1);
		}

		updateCart();
	});

	renderCart();
}