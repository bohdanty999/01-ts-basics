/*
 * У масиві flights — рейси однієї поїздки. Треба показати маршрут і порахувати,
 * скільки коштує вся поїздка.
 * 1. Опиши тип Flight з полями id, from і to (рядки) і price (число).
 * 2. Вкажи для flights тип масиву рейсів.
 * 3. Методом map збери маршрут: масив рядків у форматі "FROM → TO".
 *    Виведи його в консоль.
 * 4. Методом reduce порахуй суму цін усіх рейсів і виведи рядок
 *    "Total: SUM EUR".
 * У колбеках не пиши типи параметрів: TypeScript візьме їх з типу масиву.
 */

type Flight = { id: string; from: string; to: string; price: number };

const flights: Flight[] = [
  { id: "fl101", from: "Warsaw", to: "Lisbon", price: 140 },
  { id: "fl102", from: "Lisbon", to: "Madrid", price: 65 },
  { id: "fl103", from: "Madrid", to: "Rome", price: 90 },
  { id: "fl104", from: "Rome", to: "Warsaw", price: 120 },
];

const route = flights.map((flight) => `${flight.from} - ${flight.to}`);
console.log(route);

const totalPrice = flights.reduce((sum, flight) => sum + flight.price, 0);
console.log(`Total: ${totalPrice} EUR`);

/*
 * В інтернет-магазині в кожного замовлення є статус. Опиши статуси типом
 * і виведи замовлення в консоль.
 * 1. Опиши тип OrderStatus — union рядків "pending", "shipped", "delivered"
 *    і "cancelled".
 * 2. Опиши тип Order з полями id і product (рядки) і status (OrderStatus).
 *    Вкажи тип Order[] для масиву orders.
 * 3. Перебери orders методом forEach і виведи в консоль для кожного
 *    замовлення: скасованого ("cancelled") — "PRODUCT: refund",
 *    решти — "PRODUCT: STATUS".
 */

// type OrderStatus = "pending" | "shipped" | "delivered" | "cancelled";

// type Order = { id: string; product: string; status: OrderStatus };

// const orders: Order[] = [
//   { id: "o1", product: "Desk lamp", status: "pending" },
//   { id: "o2", product: "Wireless mouse", status: "shipped" },
//   { id: "o3", product: "Coffee grinder", status: "delivered" },
//   { id: "o4", product: "Yoga mat", status: "cancelled" },
// ];

// orders.forEach((order) => {
//   if (order.status === "cancelled") console.log(`${order.product}: refund`);
//   else console.log(`${order.product}: ${order.status}`);
// });

/*
 * Кавʼярня рахує замовлення за день. Функції нижче написані
 * без типів, і редактор підкреслює їхні параметри. Додай типи, щоб помилок
 * не лишилось.
 * 1. Опиши тип Order для замовлень у todayOrders: id і drink — рядки,
 *    size — одне зі значень "S", "M" або "L", price — число.
 *    Задай цей тип масиву todayOrders.
 * 2. У getOrdersTotal вкажи тип параметра orders — масив Order.
 * 3. У serveOrders вкажи типи параметрів: orders — масив Order,
 *    onServe — колбек, який отримує одне замовлення і нічого не повертає.
 * 4. Наведи курсор на order у колбеку, який передають у serveOrders:
 *    тип Order TypeScript узяв з типу onServe.
 */

type Order = {
  id: string;
  drink: string;
  size: "S" | "M" | "L";
  price: number;
};

const todayOrders: Order[] = [
  { id: "o-101", drink: "Latte", size: "M", price: 85 },
  { id: "o-102", drink: "Espresso", size: "S", price: 50 },
  { id: "o-103", drink: "Cappuccino", size: "L", price: 95 },
];

function getOrdersTotal(orders: Order[], discount = 0) {
  const sum = orders.reduce((total, order) => total + order.price, 0);
  return sum - (sum * discount) / 100;
}

function serveOrders(orders: Order[], onServe: (order: Order) => void) {
  orders.forEach((order) => {
    onServe(order);
  });
}

serveOrders(todayOrders, (order) => {
  console.log(`Ready ${order.id}: ${order.drink} (${order.size})`);
});

console.log(`Total: ${getOrdersTotal(todayOrders)} UAH`);
console.log(`Total with card discount: ${getOrdersTotal(todayOrders, 10)} UAH`);

function filterItems(items, check) {
  const result = [];

  items.forEach((item) => {
    if (check(item)) {
      result.push(item);
    }
  });

  return result;
}

const prices = [120, 45, 300];
const tags = ["work", "home", "urgent"];

const cheapPrices = filterItems(prices, (price) => price < 100);
const longTags = filterItems(tags, (tag) => tag.length > 4);

console.log(cheapPrices); // [45]
console.log(longTags); // ["urgent"]
