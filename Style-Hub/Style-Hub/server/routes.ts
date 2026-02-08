import type { Express } from "express";
import { createServer, type Server } from "http";
import { setupAuth, registerAuthRoutes } from "./replit_integrations/auth";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Auth setup
  await setupAuth(app);
  registerAuthRoutes(app);

  // Product routes
  app.get(api.products.list.path, async (req, res) => {
    const products = await storage.getProducts();
    res.json(products);
  });

  app.get(api.products.get.path, async (req, res) => {
    const product = await storage.getProduct(Number(req.params.id));
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  });

  // Seed data
  const existing = await storage.getProducts();
  if (existing.length === 0) {
    await storage.createProduct({
      name: "Classic White T-Shirt",
      description: "A timeless classic. 100% cotton.",
      price: 2500,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
      category: "T-Shirts",
      sizes: ["S", "M", "L", "XL"]
    });
    await storage.createProduct({
      name: "Denim Jacket",
      description: "Rugged and stylish denim jacket.",
      price: 8900,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
      category: "Jackets",
      sizes: ["M", "L"]
    });
    await storage.createProduct({
      name: "Summer Dress",
      description: "Light and airy dress for warm days.",
      price: 4500,
      image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&q=80",
      category: "Dresses",
      sizes: ["XS", "S", "M"]
    });
    await storage.createProduct({
      name: "Casual Sneakers",
      description: "Comfortable sneakers for everyday wear.",
      price: 6500,
      image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&q=80",
      category: "Shoes",
      sizes: ["7", "8", "9", "10", "11"]
    });
  }

  return httpServer;
}
