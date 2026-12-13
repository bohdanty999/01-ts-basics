const usernames: string[] = ["alice", "bob", "charlie"];

const ratings: number[] = [4.5, 3.8, 5];

type Product = {
  id: number;
  title: string;
};

const products: Product[] = [
  { id: 1, title: "Phone" },
  { id: 2, title: "Laptop" },
];

console.log("Usernames:", usernames);
console.log("Ratings:", ratings);
console.log("Products:", products);

// Вкажи типи масивів записом []: масив рядків для usernames і масив чисел для ratings.
// Створи тип Product, який описує один елемент масиву products, і вкажи через нього тип масиву.
