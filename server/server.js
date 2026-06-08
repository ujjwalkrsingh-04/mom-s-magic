require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "";

app.use(cors());
app.use(express.json());

const seedMenu = [
  {
    id: "veg-thali",
    name: "Veg Thali",
    category: "Thali",
    description: "Rice, dal, seasonal sabzi, roti, salad, and pickle.",
    price: 100,
    imageName: "Veg Thali.avif",
    tag: "Best Seller",
    rating: "4.8",
  },
  {
    id: "special-thali",
    name: "Special Family Thali",
    category: "Thali",
    description: "A bigger homestyle plate with paneer, dal, rice, roti, salad, and sweet.",
    price: 189,
    imageName: "Thali And More.avif",
    tag: "Family",
    rating: "4.9",
  },
  {
    id: "mini-thali",
    name: "Mini Veg Thali",
    category: "Thali",
    description: "Light everyday meal with dal, sabzi, rice, and two rotis.",
    price: 89,
    imageName: "Veg thali.webp",
    tag: "Lunch",
    rating: "4.6",
  },
  {
    id: "aloo-paratha",
    name: "Aloo Paratha",
    category: "Breakfast",
    description: "Stuffed paratha served with curd and homemade pickle.",
    price: 80,
    imageName: "Aloo paratha.webp",
    tag: "Fresh",
    rating: "4.7",
  },
  {
    id: "litti-chokha",
    name: "Litti Chokha",
    category: "Bihari",
    description: "Traditional litti with smoky chokha and ghee.",
    price: 120,
    imageName: "litti chokha.jpg",
    tag: "Regional",
    rating: "4.8",
  },
  {
    id: "bihari-platter",
    name: "Bihari Platter",
    category: "Bihari",
    description: "Rustic platter with local spices, chutney, and homestyle sides.",
    price: 155,
    imageName: "bihari food.jpg",
    tag: "Spicy",
    rating: "4.6",
  },
  {
    id: "champaran-meat",
    name: "Champaran Meat",
    category: "Non Veg",
    description: "Slow-cooked mutton-style curry with bold masala and roti.",
    price: 260,
    imageName: "Champaran Meat.jpg",
    tag: "Premium",
    rating: "4.9",
  },
  {
    id: "dal-tadka",
    name: "Dal Tadka",
    category: "Meals",
    description: "Comforting yellow dal with rice or roti.",
    price: 90,
    imageName: "daltadka.jpg",
    tag: "Healthy",
    rating: "4.7",
  },
  {
    id: "south-indian",
    name: "South Indian Plate",
    category: "South Indian",
    description: "Idli, dosa, sambar, coconut chutney, and spice podi.",
    price: 130,
    imageName: "south india.webp",
    tag: "Popular",
    rating: "4.8",
  },
  {
    id: "idli-sambar",
    name: "Idli Sambar",
    category: "South Indian",
    description: "Soft idlis with warm sambar and chutney.",
    price: 75,
    imageName: "mayur-roxan-P1rkChTPQiI-unsplash.jpg",
    tag: "Light",
    rating: "4.5",
  },
  {
    id: "masala-dosa",
    name: "Masala Dosa",
    category: "South Indian",
    description: "Crisp dosa filled with masala potato and served with sambar.",
    price: 115,
    imageName: "deepal-tamang-5oF7d_hPJG4-unsplash.jpg",
    tag: "Crispy",
    rating: "4.6",
  },
  {
    id: "veg-pizza",
    name: "Veg Pizza",
    category: "Snacks",
    description: "Cheesy veg pizza with a homestyle twist.",
    price: 149,
    imageName: "Pizza.avif",
    tag: "Kids Love",
    rating: "4.4",
  },
  {
    id: "farmhouse-pizza",
    name: "Farmhouse Pizza",
    category: "Snacks",
    description: "Loaded with vegetables, cheese, and a soft golden crust.",
    price: 199,
    imageName: "Pizza.2.avif",
    tag: "Loaded",
    rating: "4.5",
  },
  {
    id: "lapinoz-pizza",
    name: "La Pinoz Style Pizza",
    category: "Snacks",
    description: "A saucy pizza treat with peppers, corn, and extra cheese.",
    price: 229,
    imageName: "La Pino'z Pizza.avif",
    tag: "Cheesy",
    rating: "4.6",
  },
  {
    id: "veg-burger",
    name: "Veg Burger",
    category: "Snacks",
    description: "Crisp patty, fresh vegetables, and tangy house sauce.",
    price: 99,
    imageName: "Burger farm.avif",
    tag: "Snack",
    rating: "4.3",
  },
  {
    id: "homemade-cake",
    name: "Homemade Cake",
    category: "Dessert",
    description: "Soft sponge cake made fresh for celebrations.",
    price: 180,
    imageName: "cake.1.avif",
    tag: "Sweet",
    rating: "4.8",
  },
  {
    id: "moms-breakfast",
    name: "Mom's Breakfast Combo",
    category: "Breakfast",
    description: "Paratha, curd, pickle, and a light sweet for a filling morning.",
    price: 119,
    imageName: "Agarwal Caterers.avif",
    tag: "Morning",
    rating: "4.7",
  },
  {
    id: "poori-sabzi",
    name: "Poori Sabzi",
    category: "Breakfast",
    description: "Fluffy pooris with warm potato curry and house pickle.",
    price: 95,
    imageName: "Agarwal.avif",
    tag: "Classic",
    rating: "4.6",
  },
  {
    id: "deluxe-thali",
    name: "Deluxe Veg Thali",
    category: "Thali",
    description: "Paneer curry, dal, rice, roti, salad, papad, pickle, and dessert.",
    price: 220,
    imageName: "thali.webp",
    tag: "Deluxe",
    rating: "4.9",
  },
  {
    id: "bihari-lunch-box",
    name: "Bihari Lunch Box",
    category: "Bihari",
    description: "Dal, rice, chokha, sabzi, chutney, and handmade roti.",
    price: 135,
    imageName: "ujjwal rajput.jpg",
    tag: "Local",
    rating: "4.5",
  },
  {
    id: "homestyle-curry-rice",
    name: "Homestyle Curry Rice",
    category: "Meals",
    description: "Comfort rice bowl with vegetable curry and salad.",
    price: 110,
    imageName: "kabir-cheema-oUIPGCBx2OI-unsplash.jpg",
    tag: "Comfort",
    rating: "4.6",
  },
  {
    id: "paneer-rice-bowl",
    name: "Paneer Rice Bowl",
    category: "Meals",
    description: "Soft paneer curry over rice with onion salad and pickle.",
    price: 145,
    imageName: "kalyani-akella-gml9g1kRQcM-unsplash.jpg",
    tag: "Filling",
    rating: "4.7",
  },
  {
    id: "uttapam",
    name: "Onion Uttapam",
    category: "South Indian",
    description: "Soft uttapam topped with onion, tomato, and fresh chutney.",
    price: 105,
    imageName: "saktheeswaran-govindarajan-yCIcDyKm440-unsplash.jpg",
    tag: "Soft",
    rating: "4.5",
  },
  {
    id: "south-mini-tiffin",
    name: "South Mini Tiffin",
    category: "South Indian",
    description: "Mini idli, dosa bite, sambar, chutney, and kesari.",
    price: 140,
    imageName: "nisha-ramesh-Q5mPPGld5Zk-unsplash.jpg",
    tag: "Combo",
    rating: "4.7",
  },
  {
    id: "crispy-snack-platter",
    name: "Crispy Snack Platter",
    category: "Snacks",
    description: "Crispy bites served with chutney and a tangy dip.",
    price: 129,
    imageName: "umesh-soni-g1qlhFbWPKg-unsplash.jpg",
    tag: "Crispy",
    rating: "4.4",
  },
  {
    id: "evening-chaat",
    name: "Evening Chaat",
    category: "Snacks",
    description: "Tangy, crunchy chaat with chutneys and fresh toppings.",
    price: 85,
    imageName: "zoshua-colah-VIqcVqZ1uxM-unsplash.jpg",
    tag: "Tangy",
    rating: "4.5",
  },
  {
    id: "sweet-dessert-cup",
    name: "Sweet Dessert Cup",
    category: "Dessert",
    description: "Small-batch dessert cup for a soft finish after meals.",
    price: 79,
    imageName: "Pizza.1.avif",
    tag: "Treat",
    rating: "4.4",
  },
  {
    id: "party-cake-slice",
    name: "Party Cake Slice",
    category: "Dessert",
    description: "Fresh cake slice with a soft sponge and creamy topping.",
    price: 99,
    imageName: "cake.1.avif",
    tag: "Party",
    rating: "4.8",
  },
];

const menuSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    imageName: { type: String, required: true },
    tag: { type: String, default: "Fresh" },
    rating: { type: String, default: "4.5" },
  },
  { timestamps: true },
);

const orderSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    menuItemId: String,
    foodItem: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, default: 1 },
    total: { type: Number, required: true },
    customerName: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    note: String,
    status: { type: String, default: "Booked" },
  },
  { timestamps: true },
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
  },
  { timestamps: true },
);

const messageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    message: { type: String, required: true },
  },
  { timestamps: true },
);

const MenuItem = mongoose.model("MenuItem", menuSchema);
const Order = mongoose.model("Order", orderSchema);
const User = mongoose.model("User", userSchema);
const ContactMessage = mongoose.model("ContactMessage", messageSchema);

const memory = {
  menu: seedMenu,
  orders: [],
  users: [],
  messages: [],
};

let dbReady = false;

async function connectDatabase() {
  if (!MONGO_URI) {
    console.log("MONGO_URI not found. API is running with local memory storage.");
    return;
  }

  try {
    await mongoose.connect(MONGO_URI);
    dbReady = true;

    const menuCount = await MenuItem.countDocuments();
    if (menuCount === 0) {
      await MenuItem.insertMany(seedMenu);
    }

    console.log("MongoDB connected.");
  } catch (error) {
    dbReady = false;
    console.log(`MongoDB connection failed. Using memory storage. ${error.message}`);
  }
}

function normalizeDoc(doc) {
  if (!doc) return doc;
  const data = doc.toObject ? doc.toObject() : doc;
  return { ...data, id: data.id || data._id?.toString() };
}

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    app: "Mom's Magic API",
    database: dbReady ? "mongodb" : "memory",
  });
});

app.get("/api/menu", async (req, res) => {
  if (!dbReady) return res.json({ menu: memory.menu, database: "memory" });

  const menu = await MenuItem.find().sort({ category: 1, name: 1 });
  res.json({ menu: menu.map(normalizeDoc), database: "mongodb" });
});

app.get("/api/orders", async (req, res) => {
  if (!dbReady) return res.json({ orders: memory.orders, database: "memory" });

  const orders = await Order.find().sort({ createdAt: -1 }).limit(50);
  res.json({ orders: orders.map(normalizeDoc), database: "mongodb" });
});

app.post("/api/orders", async (req, res) => {
  const {
    foodItem,
    menuItemId,
    price,
    customerName,
    phone,
    address,
    quantity = 1,
    note = "",
  } = req.body;

  if (!foodItem || !price || !customerName || !phone || !address) {
    return res.status(400).json({ message: "Please fill all order details." });
  }

  const safeQuantity = Math.max(Number(quantity) || 1, 1);
  const order = {
    id: `ORD-${Date.now()}`,
    menuItemId,
    foodItem,
    price: Number(price),
    quantity: safeQuantity,
    total: Number(price) * safeQuantity,
    customerName,
    phone,
    address,
    note,
    status: "Booked",
  };

  if (!dbReady) {
    memory.orders.unshift({ ...order, createdAt: new Date().toISOString() });
    return res.status(201).json({
      message: "Thanks for choosing Mom's Magic! Your order is booked.",
      order: memory.orders[0],
      database: "memory",
    });
  }

  const savedOrder = await Order.create(order);
  res.status(201).json({
    message: "Thanks for choosing Mom's Magic! Your order is booked.",
    order: normalizeDoc(savedOrder),
    database: "mongodb",
  });
});

app.post("/api/auth/signup", async (req, res) => {
  const { name, email, terms } = req.body;

  if (!name || !email || !terms) {
    return res.status(400).json({ message: "Name, email, and terms are required." });
  }

  if (!dbReady) {
    const user = { id: `USR-${Date.now()}`, name, email, createdAt: new Date().toISOString() };
    memory.users.push(user);
    return res.status(201).json({ message: "Account created successfully.", user });
  }

  const user = await User.create({ name, email });
  res.status(201).json({ message: "Account created successfully.", user: normalizeDoc(user) });
});

app.post("/api/auth/login", (req, res) => {
  const { identifier } = req.body;

  if (!identifier) {
    return res.status(400).json({ message: "Mobile number or email is required." });
  }

  res.json({ message: "One Time Password sent successfully.", identifier });
});

app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: "Please complete the contact form." });
  }

  if (!dbReady) {
    memory.messages.push({
      id: `MSG-${Date.now()}`,
      name,
      email,
      message,
      createdAt: new Date().toISOString(),
    });
    return res.status(201).json({ message: "Message received. We will contact you soon." });
  }

  await ContactMessage.create({ name, email, message });
  res.status(201).json({ message: "Message received. We will contact you soon." });
});

connectDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`Mom's Magic API running at http://localhost:${PORT}`);
  });
});
