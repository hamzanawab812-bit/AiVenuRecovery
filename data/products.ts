export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  stockStatus: "In Stock" | "Low Stock" | "Out of Stock";
  image: string;
  description: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "AI-Powered Smartwatch Pro",
    price: 399.99,
    category: "Electronics",
    stockStatus: "In Stock",
    image: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)",
    description:
      "Next-generation smartwatch featuring real-time health monitoring, AI-powered fitness coaching, and seamless connectivity across all your devices. Built with aerospace-grade titanium and sapphire crystal display.",
  },
  {
    id: "2",
    name: "Ergonomic Mesh Office Chair",
    price: 549.99,
    category: "Furniture",
    stockStatus: "Low Stock",
    image: "linear-gradient(135deg, #1e293b 0%, #0f172a 50%, #1e293b 100%)",
    description:
      "Premium ergonomic chair designed for all-day comfort. Features adaptive lumbar support, breathable mesh back, 4D armrests, and synchronized tilt mechanism. Engineered to reduce fatigue and boost productivity.",
  },
];
