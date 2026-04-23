import request from "supertest";
import express from "express";
import { AppDataSource } from "../src/data-source";
import bookRoutes from "../src/routes/book.routes";
import authRoutes from "../src/routes/auth.routes";
import { validateDto } from "../src/middleware/validation.middleware";
import { BookDto } from "../src/dto/book.dto";
import { User } from "../src/entities/User";
import { Book } from "../src/entities/Book";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

describe("Book API", () => {
  let app: express.Application;
  let adminToken: string;
  let userToken: string;

  beforeAll(async () => {
    // Create a separate in-memory SQLite database for testing
    const testDataSource = new AppDataSource.constructor({
      type: "sqlite",
      database: ":memory:",
      synchronize: true,
      entities: [User, Book],
    });

    await testDataSource.initialize();
    
    app = express();
    app.use(express.json());
    app.use("/auth", authRoutes);
    app.use("/books", bookRoutes);
  });

  afterAll(async () => {
    await AppDataSource.destroy();
  });

  beforeEach(async () => {
    // Clear database and create test users
    const userRepo = AppDataSource.getRepository(User);
    await userRepo.clear();
    
    // Create admin user
    const adminPassword = await bcrypt.hash("admin123", 10);
    const admin = userRepo.create({
      username: "admin",
      password: adminPassword,
      role: "admin"
    });
    await userRepo.save(admin);
    
    // Create regular user
    const userPassword = await bcrypt.hash("user123", 10);
    const user = userRepo.create({
      username: "user",
      password: userPassword,
      role: "user"
    });
    await userRepo.save(user);
    
    // Get tokens for both users
    const adminLogin = await request(app)
      .post("/auth/login")
      .send({ username: "admin", password: "admin123" });
    adminToken = adminLogin.body.token;
    
    const userLogin = await request(app)
      .post("/auth/login")
      .send({ username: "user", password: "user123" });
    userToken = userLogin.body.token;
  });

  describe("GET /books", () => {
    it("should get all books (authenticated)", async () => {
      const response = await request(app)
        .get("/books")
        .set("Authorization", `Bearer ${userToken}`)
        .expect(200);
        
      expect(Array.isArray(response.body)).toBe(true);
    });
    
    it("should reject unauthenticated requests", async () => {
      await request(app)
        .get("/books")
        .expect(401);
    });
  });

  describe("POST /books", () => {
    it("should create a book (admin only)", async () => {
      const response = await request(app)
        .post("/books")
        .set("Authorization", `Bearer ${adminToken}`)
        .send({
          title: "Test Book",
          author: "Test Author",
          publishedYear: 2023,
          status: "available"
        })
        .expect(200);
        
      expect(response.body).toHaveProperty("id");
      expect(response.body.title).toBe("Test Book");
      expect(response.body.author).toBe("Test Author");
    });
    
    it("should reject non-admin users", async () => {
      await request(app)
        .post("/books")
        .set("Authorization", `Bearer ${userToken}`)
        .send({
          title: "Test Book",
          author: "Test Author",
          publishedYear: 2023,
          status: "available"
        })
        .expect(403);
    });
    
    it("should validate book data", async () => {
      await request(app)
        .post("/books")
        .set("Authorization", `Bearer ${adminToken}`)
        .send({
          title: "", // empty title
          author: "Test Author",
          publishedYear: -5, // negative year
          status: "invalid" // invalid status
        })
        .expect(400);
    });
  });

  describe("PUT /books/:id", () => {
    it("should update a book (admin only)", async () => {
      // First create a book
      const createResponse = await request(app)
        .post("/books")
        .set("Authorization", `Bearer ${adminToken}`)
        .send({
          title: "Original Book",
          author: "Original Author",
          publishedYear: 2020,
          status: "available"
        });
      
      const bookId = createResponse.body.id;
      
      // Then update it
      const response = await request(app)
        .put(`/books/${bookId}`)
        .set("Authorization", `Bearer ${adminToken}`)
        .send({
          title: "Updated Book",
          author: "Updated Author",
          publishedYear: 2023,
          status: "borrowed"
        })
        .expect(200);
        
      expect(response.body.message).toBe("Updated");
    });
    
    it("should reject non-admin users", async () => {
      // First create a book as admin
      const createResponse = await request(app)
        .post("/books")
        .set("Authorization", `Bearer ${adminToken}`)
        .send({
          title: "Test Book",
          author: "Test Author",
          publishedYear: 2020,
          status: "available"
        });
      
      const bookId = createResponse.body.id;
      
      // Try to update as regular user
      await request(app)
        .put(`/books/${bookId}`)
        .set("Authorization", `Bearer ${userToken}`)
        .send({
          title: "Hacked Book",
          author: "Hacker",
          publishedYear: 2023,
          status: "available"
        })
        .expect(403);
    });
  });

  describe("DELETE /books/:id", () => {
    it("should delete a book (admin only)", async () => {
      // First create a book
      const createResponse = await request(app)
        .post("/books")
        .set("Authorization", `Bearer ${adminToken}`)
        .send({
          title: "Book to Delete",
          author: "Author",
          publishedYear: 2020,
          status: "available"
        });
      
      const bookId = createResponse.body.id;
      
      // Then delete it
      await request(app)
        .delete(`/books/${bookId}`)
        .set("Authorization", `Bearer ${adminToken}`)
        .expect(200);
    });
    
    it("should reject non-admin users", async () => {
      // First create a book as admin
      const createResponse = await request(app)
        .post("/books")
        .set("Authorization", `Bearer ${adminToken}`)
        .send({
          title: "Test Book",
          author: "Test Author",
          publishedYear: 2020,
          status: "available"
        });
      
      const bookId = createResponse.body.id;
      
      // Try to delete as regular user
      await request(app)
        .delete(`/books/${bookId}`)
        .set("Authorization", `Bearer ${userToken}`)
        .expect(403);
    });
  });

  describe("PATCH /books/:id/status", () => {
    it("should update book status", async () => {
      // First create a book
      const createResponse = await request(app)
        .post("/books")
        .set("Authorization", `Bearer ${adminToken}`)
        .send({
          title: "Status Test Book",
          author: "Test Author",
          publishedYear: 2020,
          status: "available"
        });
      
      const bookId = createResponse.body.id;
      
      // Update status to borrowed
      await request(app)
        .patch(`/books/${bookId}/status`)
        .set("Authorization", `Bearer ${userToken}`)
        .send({ status: "borrowed" })
        .expect(200);
        
      // Update status back to available
      await request(app)
        .patch(`/books/${bookId}/status`)
        .set("Authorization", `Bearer ${userToken}`)
        .send({ status: "available" })
        .expect(200);
    });
    
    it("should validate status", async () => {
      // First create a book
      const createResponse = await request(app)
        .post("/books")
        .set("Authorization", `Bearer ${adminToken}`)
        .send({
          title: "Status Test Book",
          author: "Test Author",
          publishedYear: 2020,
          status: "available"
        });
      
      const bookId = createResponse.body.id;
      
      // Try invalid status
      await request(app)
        .patch(`/books/${bookId}/status`)
        .set("Authorization", `Bearer ${userToken}`)
        .send({ status: "invalid" })
        .expect(400);
    });
  });
});