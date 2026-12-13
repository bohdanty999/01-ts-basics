type Post = {
  id: number;
  title: string;
  body: string;
};

async function fetchPosts(): Promise<Post[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");

  if (!res.ok) {
    throw new Error(`Failed to load posts: ${res.status}`);
  }

  const posts: Post[] = await res.json();
  return posts;
}

fetchPosts().then((posts) => {
  console.log(posts[0].title);
});

// Створи тип Post з полями id (число), title (рядок) і body (рядок).
// Вкажи тип змінної posts — масив Post. Метод res.json() повертає any, тому тип відповіді задаєш ти.
// Явно вкажи тип результату функції fetchPosts — проміс з масивом Post.
