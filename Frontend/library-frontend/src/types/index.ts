export interface User {
  id: string;
  role: "admin" | "user";
}

export interface Book {
  id: string;
  title: string;
  author: string;
  status: "available" | "borrowed";
  publishedYear: number;
}