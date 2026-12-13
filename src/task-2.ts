type Product = {
  readonly id: number;
  title: string;
  description?: string;
};

const product: Product = {
  id: 1,
  title: "Tablet",
  description: "Compact and fast",
};

console.log("Product:", product);

// Створи тип Product, який описує цей обʼєкт.
// Зроби поле id тільки для читання: після створення обʼєкта id не можна змінити.
// Зроби поле description необовʼязковим: опис є не в кожного товару.
// Вкажи тип Product для змінної product.
