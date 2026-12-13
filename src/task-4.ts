function printUserInfo(name: string, age: number, email?: string): void {
  console.log("Name:", name);
  console.log("Age:", age);
  if (email) {
    console.log("Email:", email);
  }
}

printUserInfo("Alice", 30);
printUserInfo("Bob", 25, "bob@mail.com");

// Вкажи типи параметрів name, age і email.
// Зроби параметр email необовʼязковим, щоб функцію можна було викликати і з ним, і без нього.
// Явно вкажи тип результату функції — void, бо вона нічого не повертає. TypeScript вивів би цей тип сам, тут пишемо його для тренування.
