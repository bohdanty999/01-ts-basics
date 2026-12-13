function loadFromStorage<T>(key: string, defaultValue: T): T {
  const saved = localStorage.getItem(key);
  return saved === null ? defaultValue : JSON.parse(saved);
}

const theme = loadFromStorage<string>("theme", "light");
const volume = loadFromStorage<number>("volume", 50);
const favorites = loadFromStorage<string[]>("favorites", []);

favorites.push("Phone");

console.log(theme, volume, favorites);

// Функція одна, а дані щоразу різні: рядок, число, масив. JSON.parse повертає any, тому без типів TypeScript не знає, що повертає функція.

// Вкажи тип параметра key — рядок.
// Зроби функцію узагальненою з параметром типу T: параметр defaultValue і результат функції мають тип T.
// Наведи курсор на theme і volume і переконайся, що їхні типи — string і number. TypeScript вивів їх зі значення за замовчуванням.
// Подивись на рядок favorites.push("Phone"): редактор показує помилку. З порожнього масиву TypeScript не знає, що в ньому буде, і виводить тип never[]: масив, у який нічого не можна додати.
// Виправ помилку: у виклику для favorites явно вкажи тип у кутових дужках — масив рядків.
