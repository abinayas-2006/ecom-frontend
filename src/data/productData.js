import laptopImg from "../assets/laptop.jpg";
import mobileImg from "../assets/mobile.jpg";
import shoesImg from "../assets/shoes.jpg";
import TshirtImg from "../assets/Tshirt.jpg";


export const products = [
  {
    _id: 1,
    category: "Electronics",
    name: "Laptop",
    price: 50000,
    offer: "10% OFF",
    description: "High performance laptop",
    image: laptopImg
  },
  {
    _id: 2,
    category: "Electronics",
    name: "Mobile",
    price: 25000,
    offer: "15% OFF",
    description: "Latest smartphone",
    image: mobileImg
  },
  {
    _id: 3,
    category: "Fashion",
    name: "Shoes",
    price: 1999,
    offer: "20% OFF",
    description: "Comfortable shoes",
    image: shoesImg
  },
  {
    _id: 4,
    category: "Fashion",
    name: "Graphic T-Shirt",
    price: 799,
    offer: "30% OFF",
    description: "Stylish graphic printed T-shirt.",
    image: TshirtImg
    
  }
];