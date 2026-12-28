export default function calculateProductQuantity() {
    // Получаем СПИСОК всех карточек (множественное число cards)
    const cards = document.querySelectorAll(".special-offers__product");
     // 2. Перебираем каждую карточку по очереди
    cards.forEach ((card) =>{
        const minusBtn = card.querySelector(".special-offers__footer-minus");
        const plusBtn = card.querySelector(".special-offers__footer-plus");
        const countEl = card.querySelector(".special-offers__footer-quantity");
        
        // Числовые значения
        let count = 0;
        const maxStock = 10;
        
    
        // функция проверки  на 0 , отрицательные числа, если больше максимума
        function updateProduct() {
            countEl.textContent = count;
            minusBtn.disabled = count <= 0;
            plusBtn.disabled = count >= maxStock;
        }
        // логика роботы +
        plusBtn.addEventListener("click", () => {
            if (count < maxStock) {
                console.log('КЛик плюса сработал')
                count ++;
                updateProduct();
            }
        });
        
        minusBtn.addEventListener("click", () => {
            if (count > 0) {
                console.log('Клик минуса сработал')
                count --;
                updateProduct();
            }
            updateProduct()
    })
    
    });
}
