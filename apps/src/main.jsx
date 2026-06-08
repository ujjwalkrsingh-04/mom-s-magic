import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const API_BASE =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const imageMap = {
  "Veg Thali.avif": new URL("../image1/Veg Thali.avif", import.meta.url).href,
  "Veg thali.webp": new URL("../image1/Veg thali.webp", import.meta.url).href,
  "breakfast 1.jpg": new URL("../image1/breakfast 1.jpg", import.meta.url).href,
  "breakfast 2.jpg": new URL("../image1/breakfast 2.jpg", import.meta.url).href,
  "breakfast 3.jpg": new URL("../image1/breakfast 3.jpg", import.meta.url).href,
  "breakfast 4.jpg": new URL("../image1/breakfast 4.jpg", import.meta.url).href,
  "Indian-Breakfast 5.jpg": new URL("../image1/Indian-Breakfast 5.jpg", import.meta.url).href,
  "veg-thali 1.webp": new URL("../image1/veg-thali 1.webp", import.meta.url).href,
  "veg-thaali 2.webp": new URL("../image1/veg-thaali 2.webp", import.meta.url).href,
  "non veg 1.webp": new URL("../image1/non veg 1.webp", import.meta.url).href,
  "non veg 2.avif": new URL("../image1/non veg 2.avif", import.meta.url).href,
  "non veg 3.jpg": new URL("../image1/non veg 3.jpg", import.meta.url).href,
  "Aloo paratha.webp": new URL("../image1/Aloo paratha.webp", import.meta.url)
    .href,
  "litti chokha.jpg": new URL("../image1/litti chokha.jpg", import.meta.url)
    .href,
  "daltadka.jpg": new URL("../image1/daltadka.jpg", import.meta.url).href,
  "south india.webp": new URL("../image1/south india.webp", import.meta.url)
    .href,
  "mayur-roxan-P1rkChTPQiI-unsplash.jpg": new URL(
    "../image1/mayur-roxan-P1rkChTPQiI-unsplash.jpg",
    import.meta.url,
  ).href,
  "deepal-tamang-5oF7d_hPJG4-unsplash.jpg": new URL(
    "../image1/deepal-tamang-5oF7d_hPJG4-unsplash.jpg",
    import.meta.url,
  ).href,
  "Pizza.avif": new URL("../image1/Pizza.avif", import.meta.url).href,
  "Pizza.1.avif": new URL("../image1/Pizza.1.avif", import.meta.url).href,
  "Pizza.2.avif": new URL("../image1/Pizza.2.avif", import.meta.url).href,
  "La Pino'z Pizza.avif": new URL(
    "../image1/La Pino'z Pizza.avif",
    import.meta.url,
  ).href,
  "cake.1.avif": new URL("../image1/cake.1.avif", import.meta.url).href,
  "Thali And More.avif": new URL(
    "../image1/Thali And More.avif",
    import.meta.url,
  ).href,
  "Burger farm.avif": new URL("../image1/Burger farm.avif", import.meta.url)
    .href,
  "Champaran Meat.jpg": new URL("../image1/Champaran Meat.jpg", import.meta.url)
    .href,
  "bihari food.jpg": new URL("../image1/bihari food.jpg", import.meta.url).href,
  "veg thali 1.webp": new URL("../image1/veg-thali 1.webp", import.meta.url)
    .href,
  "Agarwal.avif": new URL("../image1/Agarwal Caterers.avif", import.meta.url).href,
  "Dessert1.jpg": new URL("../image1/Dessert1.jpg", import.meta.url).href,
  "dessert2.jpg": new URL("../image1/dessert2.jpg", import.meta.url).href,
  "dessert3.avif": new URL("../image1/dessert3.avif", import.meta.url).href,
  "dessert4.avif": new URL("../image1/dessert4.avif", import.meta.url).href,
  "kabir-cheema-oUIPGCBx2OI-unsplash.jpg": new URL(
    "../image1/kabir-cheema-oUIPGCBx2OI-unsplash.jpg",
    import.meta.url,
  ).href,
  "kalyani-akella-gml9g1kRQcM-unsplash.jpg": new URL(
    "../image1/kalyani-akella-gml9g1kRQcM-unsplash.jpg",
    import.meta.url,
  ).href,
  "nisha-ramesh-Q5mPPGld5Zk-unsplash.jpg": new URL(
    "../image1/nisha-ramesh-Q5mPPGld5Zk-unsplash.jpg",
    import.meta.url,
  ).href,
  "saktheeswaran-govindarajan-yCIcDyKm440-unsplash.jpg": new URL(
    "../image1/saktheeswaran-govindarajan-yCIcDyKm440-unsplash.jpg",
    import.meta.url,
  ).href,
  "umesh-soni-g1qlhFbWPKg-unsplash.jpg": new URL(
    "../image1/umesh-soni-g1qlhFbWPKg-unsplash.jpg",
    import.meta.url,
  ).href,
  "zoshua-colah-VIqcVqZ1uxM-unsplash.jpg": new URL(
    "../image1/zoshua-colah-VIqcVqZ1uxM-unsplash.jpg",
    import.meta.url,
  ).href,
  "veg thali 2.webp": new URL("../image1/veg-thaali 2.webp", import.meta.url)
    .href,
};

const image = (name) => imageMap[name] || imageMap["Veg Thali.avif"];

const fallbackMenu = [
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
    description:
      "A bigger homestyle plate with paneer, dal, rice, roti, salad, and sweet.",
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
    description:
      "Rustic platter with local spices, chutney, and homestyle sides.",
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
    imageName: "non veg 1.webp",
    tag: "Premium",
    rating: "4.9",
  },
  {
    id: "bihari-spicy-curry",
    name: "Bihari Spicy Curry",
    category: "Non Veg",
    description: "Bold regional curry with smoky masala and homestyle spice.",
    price: 285,
    imageName: "non veg 2.avif",
    tag: "Fiery",
    rating: "4.8",
  },
  {
    id: "mutton-special",
    name: "Mutton Special",
    category: "Non Veg",
    description: "A rich non-veg plate with fresh herbs and slow-cooked flavor.",
    price: 310,
    imageName: "non veg 3.jpg",
    tag: "Classic",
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
  // {
  //   id: "veg-burger",
  //   name: "Veg Burger",
  //   category: "Snacks",
  //   description: "Crisp patty, fresh vegetables, and tangy house sauce.",
  //   price: 99,
  //   imageName: "Burger farm.avif",
  //   tag: "Snack",
  //   rating: "4.3",
  // },
  {
    id: "dessert-one",
    name: "Dessert 1",
    category: "Dessert",
    description: "A soft and creamy dessert made for happy moments.",
    price: 180,
    imageName: "Dessert1.jpg",
    tag: "Sweet",
    rating: "4.8",
  },
  {
    id: "moms-breakfast",
    name: "Mom's Breakfast Combo",
    category: "Breakfast",
    description:
      "Paratha, curd, pickle, and a light sweet for a filling morning.",
    price: 119,
    imageName: "breakfast 1.jpg",
    tag: "Morning",
    rating: "4.7",
  },
  {
    id: "poori-sabzi",
    name: "Poori Sabzi",
    category: "Breakfast",
    description: "Fluffy pooris with warm potato curry and house pickle.",
    price: 95,
    imageName: "breakfast 2.jpg",
    tag: "Classic",
    rating: "4.6",
  },
  {
    id: "deluxe-thali",
    name: "Deluxe Veg Thali",
    category: "Thali",
    description:
      "Paneer curry, dal, rice, roti, salad, papad, pickle, and dessert.",
    price: 220,
    imageName: "veg-thaali 2.webp",
    tag: "Deluxe",
    rating: "4.9",
  },
  {
    id: "bihari-lunch-box",
    name: "Bihari Lunch Box",
    category: "Bihari",
    description: "Dal, rice, chokha, sabzi, chutney, and handmade roti.",
    price: 135,
    imageName: "bihari 1.avif",
    tag: "Local",
    rating: "4.5",
  },
  {
    id: "bihari-special-platter",
    name: "Bihari Special Platter",
    category: "Bihari",
    description: "A bold non-veg platter with local spices, chutney, and fresh sides.",
    price: 165,
    imageName: "non veg 1.webp",
    tag: "Spicy",
    rating: "4.7",
  },
  {
    id: "thali-combo",
    name: "Thali Combo",
    category: "Thali",
    description: "A wholesome thali plate with dal, sabzi, rice, roti, and pickle.",
    price: 145,
    imageName: "thali.webp",
    tag: "Comfort",
    rating: "4.8",
  },
  {
    id: "breakfast-delight",
    name: "Breakfast Delight",
    category: "Breakfast",
    description: "Fresh breakfast plate with warm rotis, pickle, and a sweet finish.",
    price: 110,
    imageName: "breakfast 4.jpg",
    tag: "Morning",
    rating: "4.6",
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
    id: "dessert-two",
    name: "Dessert 2",
    category: "Dessert",
    description: "A rich and delicious dessert for a sweet ending.",
    price: 79,
    imageName: "dessert2.jpg",
    tag: "Treat",
    rating: "4.4",
  },
  {
    id: "dessert-three",
    name: "Dessert 3",
    category: "Dessert",
    description: "A creamy dessert option with fresh flavor and soft texture.",
    price: 99,
    imageName: "dessert3.avif",
    tag: "Party",
    rating: "4.8",
  },
  {
    id: "dessert-four",
    name: "Dessert 4",
    category: "Dessert",
    description: "A classic dessert plate for a delightful finish.",
    price: 110,
    imageName: "dessert4.avif",
    tag: "Classic",
    rating: "4.9",
  },
].map((item) => ({ ...item, image: image(item.imageName) }));

const slides = [
  "cake.1.avif",
  "Pizza.1.avif",
  "litti chokha.jpg",
  "south india.webp",
  "Veg Thali.avif",
  "Thali And More.avif",
  "Aloo paratha.webp",
  "daltadka.jpg",
  "Burger farm.avif",
].map(image);

function App() {
  const [route, setRoute] = useState(() => window.location.pathname);
  const [menu, setMenu] = useState(fallbackMenu);
  const [orders, setOrders] = useState([]);
  const [cartItems, setCartItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("mom-cart") || "[]");
    } catch {
      return [];
    }
  });
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const onPop = () => setRoute(window.location.pathname);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    localStorage.setItem("mom-cart", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    fetch(`${API_BASE}/menu`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        const apiMenu = data.menu || fallbackMenu;
        setMenu(
          apiMenu.map((item) => ({
            ...item,
            image: image(item.imageName) || item.image,
          })),
        );
      })
      .catch(() => setMenu(fallbackMenu));

    fetch(`${API_BASE}/orders`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => setOrders(data.orders || []))
      .catch(() => setOrders([]));
  }, []);

  const navigate = (path) => {
    window.history.pushState({}, "", path);
    setRoute(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const addToCart = (item) => {
    setCartItems((current) => {
      const existing = current.find((entry) => entry.id === item.id);
      if (existing) {
        return current.map((entry) =>
          entry.id === item.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry,
        );
      }
      return [...current, { ...item, quantity: 1 }];
    });
    setNotice(`${item.name} added to cart.`);
  };

  const removeFromCart = (id) => {
    setCartItems((current) => current.filter((entry) => entry.id !== id));
  };

  const updateCartQuantity = (id, quantity) => {
    setCartItems((current) =>
      current
        .map((entry) =>
          entry.id === id ? { ...entry, quantity: Math.max(1, quantity) } : entry,
        )
        .filter((entry) => entry.quantity > 0),
    );
  };

  const placeCartOrder = async (customer) => {
    if (!cartItems.length) {
      setNotice("Your cart is empty.");
      return;
    }

    const results = await Promise.all(
      cartItems.map((item) =>
        fetch(`${API_BASE}/orders`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            foodItem: item.name,
            menuItemId: item.id,
            price: item.price,
            customerName: customer.name,
            phone: customer.phone,
            address: customer.address,
            quantity: item.quantity,
            note: customer.note,
          }),
        }).then(async (res) => {
          const data = await res.json();
          if (!res.ok) throw new Error(data.message || "Order failed");
          return data;
        }),
      ),
    );

    setOrders((current) => [
      ...results.map((result) => result.order),
      ...current,
    ]);
    setCartItems([]);
    setNotice(`${results.length} item(s) booked successfully.`);
  };

  const page = useMemo(() => {
    if (route.startsWith("/item/")) {
      const itemId = route.split("/item/")[1];
      const item = menu.find((entry) => entry.id === itemId);
      return (
        <ItemDetailPage
          item={item}
          navigate={navigate}
          onAdd={addToCart}
        />
      );
    }

    if (route === "/menu")
      return <MenuPage menu={menu} onAdd={addToCart} navigate={navigate} />;
    if (route === "/orders")
      return (
        <CartPage
          cartItems={cartItems}
          onRemove={removeFromCart}
          onQuantityChange={updateCartQuantity}
          onPlaceOrder={placeCartOrder}
        />
      );
    if (route === "/login")
      return <LoginPage navigate={navigate} setNotice={setNotice} />;
    if (route === "/signup")
      return <SignupPage navigate={navigate} setNotice={setNotice} />;
    if (route === "/contact") return <ContactPage setNotice={setNotice} />;
    return <HomePage menu={menu} navigate={navigate} onAdd={addToCart} />;
  }, [route, menu, orders, cartItems, navigate]);

  return (
    <>
      <Header
        route={route}
        navigate={navigate}
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
      />
      {notice && (
        <button className="toast" onClick={() => setNotice("")}>
          {notice}
        </button>
      )}
      <main>{page}</main>
      <Footer navigate={navigate} />
    </>
  );
}

function Header({ route, navigate, cartCount }) {
  const links = [
    ["/", "Home"],
    ["/menu", "Menu"],
    ["/contact", "Contact"],
  ];

  return (
    <header className="site-header">
      <nav className="nav">
        <button className="brand" onClick={() => navigate("/")}>
          Mom's Magic
        </button>
        <div className="nav-links">
          {links.map(([path, label]) => (
            <button
              key={path}
              className={route === path ? "active" : ""}
              onClick={() => navigate(path)}
            >
              {label}
            </button>
          ))}
          <button className="login-link" onClick={() => navigate("/orders")}>
            Cart {cartCount > 0 ? `(${cartCount})` : ""}
          </button>
          <button className="login-link" onClick={() => navigate("/login")}>
            Account
          </button>
        </div>
      </nav>
    </header>
  );
}

function HomePage({ menu, navigate, onAdd }) {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Fresh meals from real home kitchens</span>
          <h1>Ghar Jaisa Khana, Maa Ke Haath Se</h1>
          <p>
            Daily homemade food, warm portions, quick booking, and food that
            feels familiar.
          </p>
          <div className="hero-actions">
            <button className="primary-btn" onClick={() => navigate("/menu")}>
              Order Now
            </button>
            <button className="secondary-btn" onClick={() => navigate("/menu")}>
              Today's Menu
            </button>
          </div>
          <div className="hero-stats">
            <span>
              <strong>16+</strong> dishes
            </span>
            <span>
              <strong>4.8</strong> avg rating
            </span>
            <span>
              <strong>30 min</strong> quick booking
            </span>
          </div>
        </div>
      </section>

      <section className="intro">
        <div>
          <h2>Why Mom's Magic?</h2>
          <p>
            We cook comforting meals with fresh ingredients, balanced portions,
            and the familiar taste of home.
          </p>
        </div>
        <div className="benefit-grid">
          <Benefit
            title="Fresh Daily"
            text="Prepared in small batches for better taste."
          />
          <Benefit
            title="No Junk"
            text="Simple ingredients, homestyle masala, honest food."
          />
          <Benefit
            title="Easy Orders"
            text="Choose a dish, fill delivery details, and book."
          />
        </div>
      </section>

      <section className="section">
        <h2>Inspiration for your first order</h2>
        <ImageSlider />
      </section>

      <section className="section">
        <div className="section-title-row">
          <h2>Homemade Food</h2>
          <button onClick={() => navigate("/menu")}>View all</button>
        </div>
        <FoodGrid menu={menu.slice(0, 8)} onAdd={onAdd} navigate={navigate} />
      </section>
    </>
  );
}

function Benefit({ title, text }) {
  return (
    <article className="benefit">
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

function MenuPage({ menu, onAdd, navigate }) {
  const [category, setCategory] = useState("All");
  const categories = ["All", ...new Set(menu.map((item) => item.category))];
  const filtered =
    category === "All"
      ? menu
      : menu.filter((item) => item.category === category);

  return (
    <section className="page section">
      <div className="menu-heading">
        <div>
          <span className="eyebrow">Freshly listed today</span>
          <h1>Today's Menu</h1>
        </div>
        <p>{filtered.length} dishes ready for booking</p>
      </div>
      <div className="filters">
        {categories.map((name) => (
          <button
            key={name}
            className={category === name ? "selected" : ""}
            onClick={() => setCategory(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <FoodGrid menu={filtered} onAdd={onAdd} navigate={navigate} />
    </section>
  );
}

function FoodGrid({ menu, onAdd, navigate }) {
  return (
    <div className="food-grid">
      {menu.map((item) => (
        <FoodCard key={item.id} item={item} onAdd={onAdd} navigate={navigate} />
      ))}
    </div>
  );
}

function FoodCard({ item, onAdd, navigate }) {
  return (
    <article className="food-card">
      <a
        className="food-image-wrap"
        href={`/item/${item.id}`}
        onClick={(event) => {
          event.preventDefault();
          navigate(`/item/${item.id}`);
        }}
      >
        <img src={item.image} alt={item.name} />
        <span className="rating">Star {item.rating}</span>
        <span className="image-link">View image</span>
      </a>
      <div className="food-card-body">
        <div className="card-heading">
          <h3>{item.name}</h3>
          <span>{item.tag}</span>
        </div>
        <p>{item.description}</p>
        <div className="price-row">
          <strong>Rs. {item.price}</strong>
          <button onClick={() => onAdd(item)}>Add</button>
        </div>
      </div>
    </article>
  );
}

function ItemDetailPage({ item, navigate, onAdd }) {
  if (!item) {
    return (
      <section className="page section detail-page empty-state-card">
        <h1>Item not found</h1>
        <p>The requested dish is unavailable right now.</p>
        <button className="primary-btn" onClick={() => navigate("/menu")}>
          Back to menu
        </button>
      </section>
    );
  }

  return (
    <section className="page section detail-page">
      <button className="ghost-btn" onClick={() => navigate("/menu")}>
        ← Back to menu
      </button>
      <article className="detail-card">
        <img src={item.image} alt={item.name} className="detail-image" />
        <div className="detail-copy">
          <span className="eyebrow">{item.category}</span>
          <h1>{item.name}</h1>
          <p>{item.description}</p>
          <div className="detail-meta">
            <strong>Rs. {item.price}</strong>
            <span>⭐ {item.rating}</span>
            <span>{item.tag}</span>
          </div>
          <div className="detail-actions">
            <button className="primary-btn" onClick={() => onAdd(item)}>
              Add to cart
            </button>
            <button className="secondary-btn" onClick={() => navigate("/orders")}>
              View cart
            </button>
          </div>
        </div>
      </article>
    </section>
  );
}

function OrderModal({ item, onClose, onSubmit }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    quantity: 1,
    note: "",
  });
  const [saving, setSaving] = useState(false);

  const total = item.price * Number(form.quantity || 1);

  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      await onSubmit(item, form);
    } catch (error) {
      alert(error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-backdrop" role="presentation">
      <section
        className="order-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Place order"
      >
        <button
          className="close-btn"
          onClick={onClose}
          aria-label="Close order form"
        >
          x
        </button>
        <div className="modal-food">
          <img src={item.image} alt={item.name} />
          <div>
            <span className="eyebrow">{item.category}</span>
            <h2>{item.name}</h2>
            <p>{item.description}</p>
            <strong>Rs. {item.price} each</strong>
          </div>
        </div>
        <form className="order-form" onSubmit={submit}>
          <input
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            placeholder="Full name"
            required
          />
          <input
            value={form.phone}
            onChange={(event) =>
              setForm({ ...form, phone: event.target.value })
            }
            placeholder="Phone number"
            required
          />
          <textarea
            value={form.address}
            onChange={(event) =>
              setForm({ ...form, address: event.target.value })
            }
            placeholder="Delivery address"
            rows="3"
            required
          />
          <div className="form-row">
            <label>
              Quantity
              <input
                type="number"
                min="1"
                max="20"
                value={form.quantity}
                onChange={(event) =>
                  setForm({ ...form, quantity: event.target.value })
                }
                required
              />
            </label>
            <label>
              Note
              <input
                value={form.note}
                onChange={(event) =>
                  setForm({ ...form, note: event.target.value })
                }
                placeholder="Less spicy, extra roti..."
              />
            </label>
          </div>
          <div className="total-row">
            <span>Total</span>
            <strong>Rs. {total}</strong>
          </div>
          <button className="primary-btn" type="submit" disabled={saving}>
            {saving ? "Booking..." : "Book Order"}
          </button>
        </form>
      </section>
    </div>
  );
}

function CartPage({ cartItems, onRemove, onQuantityChange, onPlaceOrder }) {
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
    note: "",
  });
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const submitOrder = async (event) => {
    event.preventDefault();
    await onPlaceOrder(customer);
  };

  return (
    <section className="page section">
      <h1>Your Cart</h1>
      {cartItems.length === 0 ? (
        <p className="empty-state">Your cart is empty. Add items from the menu.</p>
      ) : (
        <>
          <div className="orders-list">
            {cartItems.map((item) => (
              <article className="order-card" key={item.id}>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: 72,
                      height: 72,
                      objectFit: "cover",
                      borderRadius: 10,
                    }}
                  />
                  <div>
                    <h3>{item.name}</h3>
                    <p>Rs. {item.price} each</p>
                    <p>Qty: {item.quantity}</p>
                  </div>
                </div>
                <div className="order-card-actions">
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={item.quantity}
                    onChange={(event) =>
                      onQuantityChange(item.id, Number(event.target.value))
                    }
                  />
                  <button type="button" onClick={() => onRemove(item.id)}>
                    Remove
                  </button>
                  <button className="primary-btn" type="button" onClick={() => onPlaceOrder(customer)}>
                    Order Now
                  </button>
                </div>
              </article>
            ))}
          </div>
          <div className="order-card" style={{ marginTop: 16 }}>
            <strong>Total: Rs. {total}</strong>
          </div>
          <form className="order-form" onSubmit={submitOrder} style={{ marginTop: 16 }}>
            <input
              value={customer.name}
              onChange={(event) => setCustomer({ ...customer, name: event.target.value })}
              placeholder="Full name"
              required
            />
            <input
              value={customer.phone}
              onChange={(event) => setCustomer({ ...customer, phone: event.target.value })}
              placeholder="Phone number"
              required
            />
            <textarea
              value={customer.address}
              onChange={(event) => setCustomer({ ...customer, address: event.target.value })}
              placeholder="Delivery address"
              rows="3"
              required
            />
            <input
              value={customer.note}
              onChange={(event) => setCustomer({ ...customer, note: event.target.value })}
              placeholder="Note (optional)"
            />
            <button className="primary-btn" type="submit">Order Now</button>
          </form>
        </>
      )}
    </section>
  );
}

function LoginPage({ navigate, setNotice }) {
  const [value, setValue] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ identifier: value }),
    });
    const data = await res.json();
    setNotice(data.message || "Login requested");
    navigate("/");
  };

  return (
    <AuthShell title="Login">
      <form onSubmit={submit} className="auth-form">
        <input
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Enter mobile number or email"
          required
        />
        <button className="primary-btn" type="submit">
          Send One Time Password
        </button>
        <Divider />
        <button type="button" className="social-btn">
          Continue with Email
        </button>
        <button type="button" className="social-btn">
          Sign in with Google
        </button>
      </form>
      <p className="auth-footer">
        New to Mom's Magic?{" "}
        <button onClick={() => navigate("/signup")}>Create account</button>
      </p>
    </AuthShell>
  );
}

function SignupPage({ navigate, setNotice }) {
  const [form, setForm] = useState({ name: "", email: "", terms: true });

  const submit = async (event) => {
    event.preventDefault();
    const res = await fetch(`${API_BASE}/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setNotice(data.message || "Account created");
    navigate("/");
  };

  return (
    <AuthShell title="Signup">
      <form onSubmit={submit} className="auth-form">
        <input
          value={form.name}
          onChange={(event) => setForm({ ...form, name: event.target.value })}
          placeholder="Full Name"
          required
        />
        <input
          type="email"
          value={form.email}
          onChange={(event) => setForm({ ...form, email: event.target.value })}
          placeholder="Email"
          required
        />
        <label className="terms-row">
          <input
            type="checkbox"
            checked={form.terms}
            onChange={(event) =>
              setForm({ ...form, terms: event.target.checked })
            }
          />
          I agree to Mom's Magic Terms, Privacy Policy, and Content Policies.
        </label>
        <button className="primary-btn" type="submit">
          Create Account
        </button>
        <Divider />
        <button type="button" className="social-btn">
          Sign in with Google
        </button>
      </form>
      <p className="auth-footer">
        Already have an account?{" "}
        <button onClick={() => navigate("/login")}>Login</button>
      </p>
    </AuthShell>
  );
}

function ContactPage({ setNotice }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = async (event) => {
    event.preventDefault();
    const res = await fetch(`${API_BASE}/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setNotice(data.message || "Message sent");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section className="page contact-page">
      <div>
        <span className="eyebrow">We are here to help</span>
        <h1>Contact Mom's Magic</h1>
        <p>
          Need lunch plans, a family order, or help with delivery? Send a note.
        </p>
        <div className="contact-details">
          <strong>Delivery hours</strong>
          <span>8:00 AM - 10:00 PM</span>
          <strong>Phone</strong>
          <span>+91 98765 43210</span>
        </div>
      </div>
      <form className="contact-form" onSubmit={submit}>
        <input
          value={form.name}
          onChange={(event) => setForm({ ...form, name: event.target.value })}
          placeholder="Name"
          required
        />
        <input
          type="email"
          value={form.email}
          onChange={(event) => setForm({ ...form, email: event.target.value })}
          placeholder="Email"
          required
        />
        <textarea
          value={form.message}
          onChange={(event) =>
            setForm({ ...form, message: event.target.value })
          }
          placeholder="Message"
          rows="5"
          required
        />
        <button className="primary-btn" type="submit">
          Send Message
        </button>
      </form>
    </section>
  );
}

function AuthShell({ title, children }) {
  return (
    <section className="auth-page">
      <div className="auth-card">
        <h1>{title}</h1>
        {children}
      </div>
    </section>
  );
}

function Divider() {
  return (
    <div className="divider">
      <hr />
      <span>or</span>
      <hr />
    </div>
  );
}

function ImageSlider() {
  const doubled = [...slides, ...slides];
  return (
    <div className="slider">
      <div className="slider-track">
        {doubled.map((src, index) => (
          <img src={src} alt="" key={`${src}-${index}`} />
        ))}
      </div>
    </div>
  );
}

function Footer({ navigate }) {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <h2>Mom's Magic</h2>
        <p>
          Homemade meals, fresh snacks, and daily comfort food delivered with
          care.
        </p>
        <div className="social-links">
          <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
            <span>f</span> Facebook
          </a>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
            <span>i</span> Instagram
          </a>
        </div>
      </div>
      <div className="footer-links">
        <strong>Quick links</strong>
        <button onClick={() => navigate("/")}>Home</button>
        <button onClick={() => navigate("/menu")}>Menu</button>
        <button onClick={() => navigate("/orders")}>Cart</button>
        <button onClick={() => navigate("/contact")}>Contact</button>
      </div>
      <div className="store-buttons">
        <a
          href="https://www.apple.com/app-store/"
          target="_blank"
          rel="noreferrer"
        >
          <small>Download on the</small>
          <strong>App Store</strong>
        </a>
        <a
          href="https://play.google.com/store"
          target="_blank"
          rel="noreferrer"
        >
          <small>Get it on</small>
          <strong>Google Play</strong>
        </a>
      </div>
      <p className="copyright">
        2024-2026 Mom's Magic Ltd. All rights reserved.
      </p>
    </footer>
  );
}

createRoot(document.getElementById("root")).render(<App />);
