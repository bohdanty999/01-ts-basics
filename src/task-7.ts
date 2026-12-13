function processOrder(orderId: number, onComplete: (id: number) => void) {
  console.log(`Processing order ${orderId}...`);
  onComplete(orderId);
}

processOrder(101, (id) => {
  console.log(`Order ${id} is ready`);
});

processOrder(102, (id) => {
  console.log(`Order ${id} is sent to delivery`);
});

// Функція та сама, а дія після обробки замовлення в кожному виклику своя.

// Вкажи тип параметра orderId — число.
// Вкажи тип параметра onComplete: функція, яка приймає номер замовлення (число) і нічого не повертає.
// Наведи курсор на параметр id в одному з викликів і переконайся, що його тип — number. Писати тип для id не треба: TypeScript бере його з типу onComplete.
// Додай виклик processOrder(103, (id: string) => console.log(id)) і переконайся, що редактор показує помилку: колбек очікує рядок, а функція передає число. Потім видали цей рядок.
