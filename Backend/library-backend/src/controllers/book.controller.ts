import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Book } from "../entities/Book";
import { isValidUUID } from "../utils/validators";

const bookRepo = AppDataSource.getRepository(Book);

export const getBooks = async (req: Request, res: Response) => {
  const books = await bookRepo.find();
  res.json(books);
};

export const addBook = async (req: Request, res: Response) => {
  const book = bookRepo.create(req.body);
  await bookRepo.save(book);
  res.json(book);
};

export const updateBook = async (req: Request, res: Response) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

  if (!id || !isValidUUID(id)) {
    return res.status(400).json({ message: "Invalid book ID" });
  }

  const existingBook = await bookRepo.findOneBy({ id });
  if (!existingBook) {
    return res.status(404).json({ message: "Book not found" });
  }

  await bookRepo.update(id, req.body);
  res.json({ message: "Updated" });
};

export const deleteBook = async (req: Request, res: Response) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

  if (!id || !isValidUUID(id)) {
    return res.status(400).json({ message: "Invalid book ID" });
  }

  const existingBook = await bookRepo.findOneBy({ id });
  if (!existingBook) {
    return res.status(404).json({ message: "Book not found" });
  }

  await bookRepo.delete(id);
  res.json({ message: "Deleted" });
};

export const updateStatus = async (req: Request, res: Response) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  console.log(id)
  const { status } = req.body;

  if (!id || !isValidUUID(id)) {
    return res.status(400).json({ message: "Invalid book ID" });
  }

  if (!status || !["available", "borrowed"].includes(status)) {
    return res.status(400).json({ message: "Invalid status. Must be 'available' or 'borrowed'" });
  }

  const existingBook = await bookRepo.findOneBy({ id });
  if (!existingBook) {
    return res.status(404).json({ message: "Book not found" });
  }
console.log(existingBook)
  await bookRepo.update(id, { status });
  res.json({ message: "Status updated" });
};