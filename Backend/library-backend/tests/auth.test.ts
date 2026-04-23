import request from "supertest";
import express from "express";
import { DataSource } from "typeorm";
import authRoutes from "../src/routes/auth.routes";
import { validateDto } from "../src/middleware/validation.middleware";
import { LoginDto } from "../src/dto/login.dto";
import { RegisterDto } from "../src/dto/register.dto";
import { User } from "../src/entities/User";

describe("Auth API", () => {
  let app: express.Application;
  let testDataSource: DataSource;

  beforeAll(async () => {
    testDataSource = new DataSource({
      type: "sqlite",
      database: ":memory:",
      synchronize: true,
      entities: [User],
    });

    await testDataSource.initialize();
    
    // Override the data source in the routes
    jest.mock("../src/data-source", () => ({
      AppDataSource: testDataSource
    }));
    
    app = express();
    app.use(express.json());
    app.use("/auth", authRoutes);
  });

  afterAll(async () => {
    await testDataSource.destroy();
  });

  describe("POST /auth/register", () => {
    it("should register a new user", async () => {
      const response = await request(app)
        .post("/auth/register")
        .send({
          username: "testuser",
          password: "password123",
          role: "user"
        })
        .expect(200);

      expect(response.body).toHaveProperty("id");
      expect(response.body.username).toBe("testuser");
      expect(response.body.role).toBe("user");
    });

    it("should validate registration data", async () => {
      const response = await request(app)
        .post("/auth/register")
        .send({
          username: "ab", // too short
          password: "123", // too short
          role: "invalid" // invalid role
        })
        .expect(400);

      expect(response.body.message).toContain("username");
      expect(response.body.message).toContain("password");
      expect(response.body.message).toContain("role");
    });
  });

  describe("POST /auth/login", () => {
    it("should login with valid credentials", async () => {
      // First register a user
      await request(app)
        .post("/auth/register")
        .send({
          username: "loginuser",
          password: "password123",
          role: "user"
        });

      // Then login
      const response = await request(app)
        .post("/auth/login")
        .send({
          username: "loginuser",
          password: "password123"
        })
        .expect(200);

      expect(response.body).toHaveProperty("token");
      expect(response.body.user).toHaveProperty("id");
      expect(response.body.user.role).toBe("user");
    });

    it("should reject invalid credentials", async () => {
      const response = await request(app)
        .post("/auth/login")
        .send({
          username: "nonexistent",
          password: "wrong"
        })
        .expect(400);

      expect(response.body.message).toBe("Invalid credentials");
    });
  });
});