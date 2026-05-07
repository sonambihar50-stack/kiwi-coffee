import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import cors from "cors";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const PORT = 3000;
const JWT_SECRET = "coffee_secret_key";

async function startServer() {
  const app = express();
  app.use(express.json());
  app.use(cors());

  // Mock Database
  const products = [
    { id: 1, name: "Vanilla Bean Cream", price: 450, category: "coffee", description: "A decadent blend of cold brew coffee, real Madagascar vanilla, and a cloud of velvety cream.", image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=400&h=400" },
    { id: 2, name: "Dark Forest Matcha", price: 550, category: "coffee", description: "Earthy ceremonial-grade matcha meets rich dark cocoa notes for a sophisticated treat.", image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&q=80&w=400&h=400" },
    { id: 3, name: "House Signature", price: 950, category: "coffee", description: "Our award-winning medium roast. Smooth, nutty, and perfectly balanced for your morning ritual.", image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=400&h=400" },
    { id: 4, name: "Caramel Velvet", price: 480, category: "coffee", description: "Espresso with steamed milk and a generous swirl of buttery caramel and a pinch of sea salt.", image: "https://images.unsplash.com/photo-1572330191240-577724144247?auto=format&fit=crop&q=80&w=400&h=400" },
    { id: 5, name: "Kiwi Roast Whole", price: 1850, category: "coffee", description: "1kg of our premium volcanic-soil whole beans. Bold, aromatic, and distinctly New Zealand.", image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=400&h=400" },
    { id: 201, name: "Professional Burr Grinder", price: 12500, category: "equipment", description: "Precision ceramic burrs for perfectly uniform grounds across 40 grind settings.", image: "https://images.unsplash.com/photo-1580915411954-282cb1b0d780?auto=format&fit=crop&q=80&w=400&h=400" },
    { id: 202, name: "Gooseneck Electric Kettle", price: 8500, category: "equipment", description: "Variable temperature control with 1-degree precision for the perfect pour-over extraction.", image: "https://images.unsplash.com/photo-1594132225292-a03c3b57f38a?auto=format&fit=crop&q=80&w=400&h=400" },
    { id: 203, name: "Precision Coffee Scale", price: 3200, category: "equipment", description: "Accurate to 0.1g with built-in timer to master your brewing ratios every single time.", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=400&h=400" },
    { id: 204, name: "AeroPress Clear", price: 4200, category: "equipment", description: "The cult favorite. Versatile, durable, and capable of making everything from espresso-style to cold brew.", image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=400&h=400" },
    { id: 205, name: "Italian Moka Pot", price: 2800, category: "equipment", description: "Traditional stovetop espresso maker for a rich, heavy-bodied cup that honors coffee heritage.", image: "https://images.unsplash.com/photo-1544921604-2067ed769741?auto=format&fit=crop&q=80&w=400&h=400" },
    { id: 206, name: "Cold Brew Glass Carafe", price: 3500, category: "equipment", description: "Minimalist glass design with stainless steel filter for smooth, low-acid cold brew at home.", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=400&h=400" },
    { id: 207, name: "Manual Lever Espresso", price: 45000, category: "equipment", description: "The ultimate tactile brewing experience. Complete control over pressure profiles for world-class shots.", image: "https://images.unsplash.com/photo-1512568434627-2f16ad3e3c76?auto=format&fit=crop&q=80&w=400&h=400" },
    { id: 208, name: "Brass Pour-Over Stand", price: 7200, category: "equipment", description: "Artisanal walnut and brass stand. Elevates the ritual of coffee making to a visual masterpiece.", image: "https://images.unsplash.com/photo-1444418776041-9c7e33cc5a9c?auto=format&fit=crop&q=80&w=400&h=400" },
    { id: 209, name: "Nano Milk Foamer", price: 4800, category: "equipment", description: "High-speed handheld frother capable of creating true cafe-quality microfoam for latte art.", image: "https://images.unsplash.com/photo-1553909489-eb462f1007e2?auto=format&fit=crop&q=80&w=400&h=400" },
    { id: 210, name: "Airtight Storage Cell", price: 2400, category: "equipment", description: "Vacuum-sealed ceramic canister with CO2 release valve to keep your beans at peak freshness.", image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=400&h=400" },
    { id: 8, name: "Artisan Flat White", price: 350, category: "coffee", description: "The kiwi classic, perfected with a double shot and a thin layer of silky micro-foam.", image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&q=80&w=400&h=400" },
    { id: 101, name: "Monsoon Malabar AA", price: 850, category: "coffee", description: "Classic Indian coffee with unique spicy notes and low acidity.", image: "https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?auto=format&fit=crop&q=80&w=400&h=400" },
    { id: 102, name: "Araku Valley Organic", price: 1100, category: "coffee", description: "Award-winning organic coffee from the Eastern Ghats of India.", image: "https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?auto=format&fit=crop&q=80&w=400&h=400" },
    { id: 103, name: "Chikmagalur Blend", price: 750, category: "coffee", description: "Traditional South Indian roast from the birthplace of Indian coffee.", image: "https://images.unsplash.com/photo-1498603646931-15cf4e803c73?auto=format&fit=crop&q=80&w=400&h=400" },
    { id: 104, name: "Nilgiri Highland", price: 920, category: "coffee", description: "Bright and citrusy beans grown in the misty Blue Mountains.", image: "https://images.unsplash.com/photo-1447933631515-946cc4a3793c?auto=format&fit=crop&q=80&w=400&h=400" },
    { id: 105, name: "Bababudangiri Estate", price: 880, category: "coffee", description: "Rich, chocolatey beans from the sacred birthplace of coffee in India.", image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=400&h=400" },
    { id: 106, name: "Coorg Peaberry", price: 1050, category: "coffee", description: "Intense and rare peaberry beans with a vibrant acidity and sweet finish.", image: "https://images.unsplash.com/photo-1524350300060-394f9972390a?auto=format&fit=crop&q=80&w=400&h=400" },
    { id: 107, name: "Wayanad Robusta", price: 650, category: "coffee", description: "Strong, bold robusta with high caffeine and deep earthy tones.", image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=400&h=400" },
    { id: 108, name: "Shevaroys Selection", price: 980, category: "coffee", description: "Subtle floral notes and a smooth body from the Yercaud hills.", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=400&h=400" },
    { id: 109, name: "Manjarabad Roast", price: 820, category: "coffee", description: "Classic medium roast with nutty undertones and a clean finish.", image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=400&h=400" },
    { id: 110, name: "Pulney Hills Gold", price: 1150, category: "coffee", description: "High-altitude beans with a unique fruity aroma and complex acidity.", image: "https://images.unsplash.com/photo-1506371331180-2647c23f663f?auto=format&fit=crop&q=80&w=400&h=400" },
    { id: 111, name: "Kolli Hills Special", price: 790, category: "coffee", description: "Earthy and spice-toned coffee from the Agathiar hills.", image: "https://images.unsplash.com/photo-1512568434627-2f16ad3e3c76?auto=format&fit=crop&q=80&w=400&h=400" },
    { id: 112, name: "Biligiris Organic", price: 1280, category: "coffee", description: "Prestige organic beans with a maple-syrup sweetness and spicy kick.", image: "https://images.unsplash.com/photo-1559496417-e7f25cb247f3?auto=format&fit=crop&q=80&w=400&h=400" },
    { id: 113, name: "Anamalais Estate", price: 940, category: "coffee", description: "Balanced coffee with medium body and notes of bittersweet chocolate.", image: "https://images.unsplash.com/photo-1521302080334-4bebac2763a6?auto=format&fit=crop&q=80&w=400&h=400" },
    { id: 114, name: "Travancore Peaberry", price: 1080, category: "coffee", description: "Exotic peaberry with a smooth, winey acidity and floral fragrance.", image: "https://images.unsplash.com/photo-1599394022918-6c274aa882c7?auto=format&fit=crop&q=80&w=400&h=400" },
    { id: 115, name: "Kodaikanal Cloud", price: 1120, category: "coffee", description: "Mist-grown beans with a delicate sweetness and citrus brightness.", image: "https://images.unsplash.com/photo-1582722872445-41DC50bfce30?auto=format&fit=crop&q=80&w=400&h=400" },
    { id: 116, name: "Yercaud Estate", price: 860, category: "coffee", description: "Classic South Indian coffee with a well-rounded flavor profile.", image: "https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?auto=format&fit=crop&q=80&w=400&h=400" },
    { id: 117, name: "Malabar Monsoon Gold", price: 1350, category: "coffee", description: "Extra-aged monsoon malabar for an incredibly low-acid, heavy-bodied cup.", image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=400&h=400" },
    { id: 118, name: "Araku Premium", price: 1450, category: "coffee", description: "Special selection from the highest peaks of Araku Valley.", image: "https://images.unsplash.com/photo-1444418776041-9c7e33cc5a9c?auto=format&fit=crop&q=80&w=400&h=400" },
    { id: 119, name: "Chikmagalur Reserve", price: 1200, category: "coffee", description: "Limited edition dark roast with intense cocoa and spice notes.", image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=400&h=400" },
  ];

  let cart: any[] = [];
  const users: any[] = [];
  const orders: any[] = [];

  // API Routes
  app.get("/api/products", (req, res) => {
    res.json(products);
  });

  app.get("/api/products/:id", (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (product) res.json(product);
    else res.status(404).json({ message: "Product not found" });
  });

  app.get("/api/cart", (req, res) => {
    res.json(cart);
  });

  app.post("/api/cart", (req, res) => {
    const { productId } = req.body;
    const product = products.find(p => p.id === productId);
    if (product) {
      cart.push({ ...product, cartId: Math.random().toString(36).substr(2, 9) });
      res.status(201).json(cart);
    } else {
      res.status(404).json({ message: "Product not found" });
    }
  });

  app.delete("/api/cart/:id", (req, res) => {
    const id = req.params.id; // Using cartId instead of productId for granular delete
    cart = cart.filter(item => (item.cartId || item.id) !== (isNaN(Number(id)) ? id : Number(id)));
    res.json(cart);
  });

  app.post("/api/orders", (req, res) => {
    if (cart.length === 0) return res.status(400).json({ message: "Cart is empty" });
    const { address, phone } = req.body;
    console.log(`Order received for delivery to: ${address}, Contact: ${phone}`);
    
    const newOrder = {
      id: orders.length + 1,
      date: new Date().toISOString(),
      items: [...cart],
      total: cart.reduce((sum, item) => sum + item.price, 0),
      status: "Processing",
      shippingDetails: { address, phone }
    };
    
    orders.push(newOrder);
    cart = []; // Clear cart after checkout
    res.status(201).json(newOrder);
  });

  app.get("/api/orders", (req, res) => {
    res.json(orders);
  });

  app.post("/api/auth/register", async (req, res) => {
    const { email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    users.push({ email, password: hashedPassword });
    res.status(201).json({ message: "User registered" });
  });

  app.post("/api/auth/login", async (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email);
    if (user && await bcrypt.compare(password, user.password)) {
      const token = jwt.sign({ email }, JWT_SECRET);
      res.json({ token });
    } else {
      res.status(401).json({ message: "Invalid credentials" });
    }
  });

  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
