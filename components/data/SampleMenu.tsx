export type MenuItem = {
  id: string;
  title: string;
  price?: string;
  description?: string;
  category?: string; // e.g. "Soups", "Starters"
  image?: string;
  veg?: boolean;
};

export const SAMPLE_MENU: MenuItem[] = [
  // STARTERS
  {
    id: "s1",
    title: "Afghani Stuffed Mushroom Tikka",
    price: "₹299",
    category: "Starters",
    image: "/images/starters1.jpg",
    veg: true,
  },
  {
    id: "s2",
    title: "Crispy Babycorn",
    price: "₹279",
    category: "Starters",
    image: "/images/starters2.jpg",
    veg: true,
  },
  {
    id: "s3",
    title: "Prawns Chilli",
    price: "₹329",
    category: "Starters",
    image: "/images/starters3.jpg",
    veg: false,
  },

  // SOUPS
  {
    id: "so1",
    title: "Veg Sweet Corn Soup",
    price: "₹139",
    category: "Soups",
    image: "/images/soup1.jpg",
    veg: true,
  },
  {
    id: "so2",
    title: "Chicken Sweet Corn Soup",
    price: "₹159",
    category: "Soups",
    image: "/images/soup2.jpg",
    veg: false,
  },
  {
    id: "so3",
    title: "Veg Manchow Soup",
    price: "₹139",
    category: "Soups",
    image: "/images/soup3.jpg",
    veg: true,
  },

  // BREADS
  {
    id: "b1",
    title: "Butter Naan",
    price: "₹49",
    category: "Breads",
    image: "/images/bread1.jpg",
    veg: true,
  },
  {
    id: "b2",
    title: "Garlic Naan",
    price: "₹59",
    category: "Breads",
    image: "/images/bread2.jpg",
    veg: true,
  },

  // CHINESE (example for long list)
  {
    id: "c1",
    title: "Veg Manchurian Dry",
    price: "₹229",
    category: "Chinese",
    image: "/images/ch1.jpg",
    veg: true,
  },
  {
    id: "c2",
    title: "Spring Roll (Veg)",
    price: "₹249",
    category: "Chinese",
    image: "/images/ch2.jpg",
    veg: true,
  },
  {
    id: "c3",
    title: "Honey Chilli Potato",
    price: "₹249",
    category: "Chinese",
    image: "/images/ch3.jpg",
    veg: true,
  },

  // RICE
  {
    id: "r1",
    title: "Fried Rice",
    price: "₹199",
    category: "Rice",
    image: "/images/rice1.jpg",
    veg: true,
  },
  {
    id: "r2",
    title: "Veg Pulao",
    price: "₹169",
    category: "Rice",
    image: "/images/rice2.jpg",
    veg: true,
  },

  // DESSERTS / BEVERAGES
  {
    id: "d1",
    title: "Gulab Jamun (2 pcs)",
    price: "₹99",
    category: "Beverages and Desserts",
    image: "/images/dessert1.jpg",
    veg: true,
  },
  {
    id: "db1",
    title: "Masala Chai",
    price: "₹39",
    category: "Hot Beverages",
    image: "/images/tea1.jpg",
    veg: true,
  },

  // add more items across categories as needed...
];
