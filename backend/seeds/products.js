import {sql} from "../config/db.js";
import dotenv from "dotenv";
dotenv.config();
const SAMPLE_PRODUCTS = [
  // Electronics
  { name: "Premium Wireless Headphones", price: 299.99, category: "electronics", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=60" },
  { name: "Mechanical Gaming Keyboard", price: 159.99, category: "electronics", image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800&auto=format&fit=crop&q=60" },
  { name: "Smart Watch Pro", price: 249.99, category: "electronics", image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&auto=format&fit=crop&q=60" },
  { name: "4K Ultra HD Camera", price: 899.99, category: "electronics", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&auto=format&fit=crop&q=60" },
  { name: "LED Gaming Monitor", price: 449.99, category: "electronics", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=60" },
  { name: "Wireless Gaming Mouse", price: 89.99, category: "electronics", image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=800&auto=format&fit=crop&q=60" },
  { name: "Smart Home Speaker", price: 159.99, category: "electronics", image: "https://images.unsplash.com/photo-1589492477829-5e65395b66cc?w=800&auto=format&fit=crop&q=60" },
  { name: "Flagship Smartphone", price: 999.99, category: "electronics", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=60" },
  { name: "Ultrabook Laptop", price: 1399.99, category: "electronics", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=60" },
  { name: "Noise Cancelling Earbuds", price: 129.99, category: "electronics", image: "https://images.unsplash.com/photo-1585386959984-a4155223168f?w=800&auto=format&fit=crop&q=60" },
  { name: "Android Tablet", price: 349.99, category: "electronics", image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35f9?w=800&auto=format&fit=crop&q=60" },
  { name: "Power Bank 20,000mAh", price: 49.99, category: "electronics", image: "https://images.unsplash.com/photo-1617137968427-85924c800a94?w=800&auto=format&fit=crop&q=60" },
  // Clothing
  { name: "Classic White T-Shirt", price: 19.99, category: "clothing", image: "https://images.unsplash.com/photo-1520975777204-b3b4c68e7ebb?w=800&auto=format&fit=crop&q=60" },
  { name: "Denim Jacket", price: 79.99, category: "clothing", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&auto=format&fit=crop&q=60" },
  { name: "Running Sneakers", price: 99.99, category: "clothing", image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&auto=format&fit=crop&q=60" },
  { name: "Pullover Hoodie", price: 49.99, category: "clothing", image: "https://images.unsplash.com/photo-1520975682301-721c1c2e9f41?w=800&auto=format&fit=crop&q=60" },
  { name: "Slim Fit Jeans", price: 59.99, category: "clothing", image: "https://images.unsplash.com/photo-1514995669114-b8b3c7f6cfb9?w=800&auto=format&fit=crop&q=60" },
  { name: "Baseball Cap", price: 14.99, category: "clothing", image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&auto=format&fit=crop&q=60" },
  { name: "Summer Dress", price: 69.99, category: "clothing", image: "https://images.unsplash.com/photo-1520975922284-5cc8c2f3df19?w=800&auto=format&fit=crop&q=60" },
  // Home & Kitchen
  { name: "Minimalist Backpack", price: 79.99, category: "accessories", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=60" },
  { name: "Ceramic Mug Set", price: 24.99, category: "home", image: "https://images.unsplash.com/photo-1523942839745-7848d4c12e40?w=800&auto=format&fit=crop&q=60" },
  { name: "Throw Blanket", price: 39.99, category: "home", image: "https://images.unsplash.com/photo-1532372320978-34c9d7b4b8df?w=800&auto=format&fit=crop&q=60" },
  { name: "Desk Lamp", price: 34.99, category: "home", image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&auto=format&fit=crop&q=60" },
  { name: "Memory Foam Pillow", price: 29.99, category: "home", image: "https://images.unsplash.com/photo-1600486913747-55e5075a0b26?w=800&auto=format&fit=crop&q=60" },
  { name: "Nonstick Cookware Set", price: 129.99, category: "home", image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop&q=60" },
  { name: "Area Rug", price: 119.99, category: "home", image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=800&auto=format&fit=crop&q=60" },
];

async function seedDatabase() {
  try {
    // first, clear existing data
    await sql`TRUNCATE TABLE products RESTART IDENTITY CASCADE`;

    // insert all products
    for (const product of SAMPLE_PRODUCTS) {
      await sql`
        INSERT INTO products (name, price, image, category)
        VALUES (${product.name}, ${product.price}, ${product.image}, ${product.category})
      `;
    }

    console.log("Database seeded successfully");
    process.exit(0); // success code
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1); // failure code
  }
}

seedDatabase();