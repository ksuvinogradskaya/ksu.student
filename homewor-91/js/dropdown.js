export default function initDropdown(selector = '.dropdown', onSelect) {
	const dropdowns = document.querySelectorAll(selector);
	if (!dropdowns.length) return;

	dropdowns.forEach((dropdown) => {
		const button = dropdown.querySelector('.dropdown__button');
		const currentText = dropdown.querySelector('.dropdown__current');
		const items = dropdown.querySelectorAll('.dropdown__item');

		if (!button || !currentText || !items.length) return;

		button.addEventListener('click', (e) => {
			e.stopPropagation();

			dropdowns.forEach((other) => {
				if (other !== dropdown) {
					other.classList.remove('dropdown--open');
				}
			});

			dropdown.classList.toggle('dropdown--open');
		});
//--настраивает реакцию на клик по каждому пункту внутри выпадающего списка--//
		items.forEach((item) => {
			item.addEventListener('click', () => {
				currentText.textContent = item.textContent.trim();

				items.forEach((el) => el.classList.remove('dropdown__item--active'));
				item.classList.add('dropdown__item--active');

				dropdown.classList.remove('dropdown--open');

				const sortValue = item.dataset.value;
				if (typeof onSelect === 'function') {
					onSelect(sortValue);
				}
			});
		});
	});
//--Закрытие при клике в пустое место меню--//
	document.addEventListener('click', (e) => {
		dropdowns.forEach((dropdown) => {
			if (!dropdown.contains(e.target)) {
				dropdown.classList.remove('dropdown--open');
			}
		});
	});
//---Закрытие по кнопке Escape на клавиатуре--//
	document.addEventListener('keydown', (e) => {
		if (e.key === 'Escape') {
			dropdowns.forEach((dropdown) => {
				dropdown.classList.remove('dropdown--open');
			});
		}
	});
}