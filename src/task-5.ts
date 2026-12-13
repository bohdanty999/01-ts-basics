function logStatus(status: "loading" | "success" | "error"): void {
  if (status === "loading") {
    console.log("Loading...");
  } else if (status === "success") {
    console.log("Success!");
  } else if (status === "error") {
    console.log("Something went wrong");
  }
}

logStatus("loading");

// Вкажи тип параметра status так, щоб він приймав тільки три значення: "loading", "success" і "error".
// Явно вкажи тип результату функції — void.
// Додай виклик logStatus("done") і переконайся, що редактор показує помилку. Потім видали цей рядок, бо з ним npm run build не виконається.
