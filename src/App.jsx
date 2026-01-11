import React, { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import logo from '../assets/logo.png';  
import { 
  Coffee, Heart, MapPin, Menu as MenuIcon, X, 
  Clock, Phone, Mail, Instagram, Facebook, 
  Award, Trees, Sparkles, Loader2 
} from 'lucide-react';

// Initialize Supabase
const supabase = createClient(
  "https://aqbiovxcbjlvmcqordlg.supabase.co", 
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFxYmlvdnhjYmpsdm1jcW9yZGxnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgxMzM4ODUsImV4cCI6MjA4MzcwOTg4NX0.zN-bo82igLaiqDoe6RwA4q82YiSxuVSt50yNzCZ1Fv0"
);

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <About />
      <Menu />
      <Contact />
      <Footer />
    </div>
  );
}

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false); // Controls the hamburger menu state

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
  
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-2' : 'bg-transparent py-3'
      }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo Section */}
        <div className="flex items-center gap-2 font-bold text-2xl text-cyan-600">
          <img src={logo} alt="Baha Cafe Logo" className="w-20 h-20" />
          <span>The <span className="text-gray-800">Baha</span> Cafe</span>
        </div>
        
        {/* Desktop Links (Hidden on small screens) */}
        <div className="hidden md:flex gap-8 font-medium text-gray-700">
          <a href="#home" className="hover:text-cyan-600 transition-colors">Home</a>
          <a href="#menu" className="hover:text-cyan-600 transition-colors">Menu</a>
          <a href="#about" className="hover:text-cyan-600 transition-colors">About</a>
          <a href="#contact" className="hover:text-cyan-600 transition-colors">Contact</a>
        </div>

        {/* Hamburger/Mobile Menu Button (Visible only on small screens) */}
        <button 
          className="md:hidden text-gray-800 p-2 focus:outline-none" 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-7 h-7" /> : <MenuIcon className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown (Animated Slide/Fade) */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-xl py-6 px-6 flex flex-col gap-4 animate-fade-in">
          <a href="#home" onClick={() => setIsOpen(false)} className="text-lg font-medium text-gray-700 hover:text-cyan-600">Home</a>
          <a href="#menu" onClick={() => setIsOpen(false)} className="text-lg font-medium text-gray-700 hover:text-cyan-600">Menu</a>
          <a href="#about" onClick={() => setIsOpen(false)} className="text-lg font-medium text-gray-700 hover:text-cyan-600">About</a>
          <a href="#contact" onClick={() => setIsOpen(false)} className="text-lg font-medium text-gray-700 hover:text-cyan-600">Contact</a>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section id="home" className="relative h-screen flex flex-col justify-center items-center px-4 pt-20 overflow-hidden bg-gradient-to-b from-cyan-50 to-white">
      {/* <div className="max-w-5xl mx-auto text-center z-10 space-y-6"> */}
      <div className="max-w-5xl mx-auto text-center z-10 space-y-6 mt-32">
        {/* Headline */}
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
          Welcome to<br />
          <span className="text-cyan-600 text-6xl md:text-7xl">The Baha Cafe</span>
        </h1>

        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Where nature meets modern comfort. Experience freshly brewed coffee, wholesome food, and a serene coastal atmosphere.
        </p>

        {/* Feature Icons */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-8 pt-4 text-gray-700">
          <div className="flex items-center gap-2">
            <Coffee className="w-5 h-5 text-brown-600" />
            <span className="text-base md:text-lg">Artisan Coffee</span>
          </div>
          <div className="flex items-center gap-2">
            <Trees className="w-5 h-5 text-green-600" />
            <span className="text-base md:text-lg">Fresh & Organic</span>
          </div>
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-600" />
            <span className="text-base md:text-lg">Made with Love</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
          <a href="#menu" className="bg-cyan-600 text-white px-10 py-4 rounded-md font-semibold text-lg hover:bg-cyan-700 transition-all">
            View Our Menu
          </a>
          <a href="#contact" className="bg-white border-2 border-cyan-600 text-cyan-600 px-10 py-4 rounded-md font-semibold text-lg hover:bg-cyan-50 transition-all">
            Visit Us
          </a>
        </div>
      </div>
    </section>
  );
}


function Menu() {
  const menuData = [
    {
      id: '1',
      name: 'Coffee',
      description: 'Freshly brewed artisan coffee',
      items: [
        { id: 'm1', name: 'Espresso', price: 3.50, description: 'Rich and bold single shot', image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400' },
        { id: 'm2', name: 'Cappuccino', price: 4.50, description: 'Espresso with steamed milk and foam', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400' },
        { id: 'm3', name: 'Latte', price: 4.75, description: 'Smooth espresso with steamed milk', image: 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=400' },
        { id: 'm4', name: 'Flat White', price: 4.50, description: 'Velvety micro-foam over a double shot', image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400' },
        { id: 'm5', name: 'Mocha', price: 5.25, description: 'Espresso with chocolate and steamed milk', image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=400' },
        { id: 'm6', name: 'Americano', price: 3.75, description: 'Espresso diluted with hot water', image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400' },
      ]
    },
    {
      id: '2',
      name: 'Fresh Beverages',
      description: 'Refreshing cold drinks',
      items: [
        { id: 'b1', name: 'Fresh Orange Juice', price: 4.00, description: 'Freshly squeezed oranges', image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400' },
        { id: 'b2', name: 'Mango Smoothie', price: 5.50, description: 'Tropical mango blended with yogurt', image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=400' },
        { id: 'b3', name: 'Iced Lemon Tea', price: 3.50, description: 'Refreshing lemon tea over ice', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400' },
        { id: 'b4', name: 'Berry Blast', price: 5.00, description: 'Mixed berries with fresh mint', image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400' },
      ]
    },
    {
      id: '3',
      name: 'Veg Burgers',
      description: 'Delicious plant-based burgers',
      items: [
        { id: 'v1', name: 'Classic Veggie Burger', price: 6.50, description: 'Grilled vegetable patty with lettuce and tomato', image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400' },
        { id: 'v2', name: 'Mushroom Swiss Burger', price: 7.50, description: 'Portobello mushroom with melted swiss cheese', image: 'https://images.unsplash.com/photo-1585238341710-4a8fa9b6099b?w=400' },
        { id: 'v3', name: 'Spicy Bean Burger', price: 7.00, description: 'Black bean patty with jalapeños and chipotle mayo', image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=400' },
        { id: 'v4', name: 'Falafel Burger', price: 7.25, description: 'Crispy falafel with tahini sauce and pickles', image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400' },
      ]
    },
    {
      id: '4',
      name: 'Nonveg Burgers',
      description: 'Juicy meat burgers',
      items: [
        { id: 'n1', name: 'Classic Beef Burger', price: 8.50, description: 'Angus beef patty with classic toppings', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400' },
        { id: 'n2', name: 'Chicken BBQ Burger', price: 8.00, description: 'Grilled chicken with BBQ sauce and onion rings', image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400' },
        { id: 'n3', name: 'Bacon Cheese Burger', price: 9.50, description: 'Double beef patty with crispy bacon and cheddar', image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400' },
        { id: 'n4', name: 'Spicy Chicken Burger', price: 8.25, description: 'Crispy fried chicken with jalapeño mayo', image: 'https://images.unsplash.com/photo-1562059392-096320bccc7e?w=400' },
      ]
    },
    {
      id: '5',
      name: 'Sides',
      description: 'Perfect accompaniments',
      items: [
        { id: 's1', name: 'French Fries', price: 3.50, description: 'Crispy golden fries with sea salt', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400' },
        { id: 's2', name: 'Onion Rings', price: 4.00, description: 'Beer-battered crispy onion rings', image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=400' },
        { id: 's3', name: 'Loaded Nachos', price: 5.50, description: 'Tortilla chips with cheese, jalapeños, and salsa', image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=400' },
        { id: 's4', name: 'Coleslaw', price: 3.00, description: 'Creamy cabbage and carrot slaw', image: 'https://images.unsplash.com/photo-1612940960267-4549a58fb257?w=400' },
      ]
    }
  ];

  const [activeCategoryId, setActiveCategoryId] = useState(menuData[0].id);
  const activeCategory = menuData.find(cat => cat.id === activeCategoryId);

  return (
    // <section id="menu" className="py-16 md:py-24 bg-gray-50">
    <section id="menu" className="py-16 md:py-24 bg-gray-50 scroll-mt-24">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Our <span className="text-cyan-600">Menu</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Fresh ingredients, bold flavors, and thoughtful preparation in every dish
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {menuData.map(category => (
              <button
                key={category.id}
                onClick={() => setActiveCategoryId(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeCategoryId === category.id
                    ? "bg-cyan-600 text-white shadow-lg scale-105"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {activeCategory && (
            <div className="text-center mb-8">
              <p className="text-lg text-gray-600">{activeCategory.description}</p>
            </div>
          )}

          {/* Menu Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeCategory?.items.map(item => (
              <div key={item.id} className="bg-white border border-gray-200 rounded-2xl p-4 hover:shadow-lg transition-all duration-300 group flex items-center gap-4">
                {/* Image Box */}
                <div className="w-24 h-24 flex-shrink-0 bg-white border-2 border-gray-800 rounded-2xl overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {item.name}
                  </h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>

                {/* Price and Add Button */}
                <div className="flex flex-col items-end gap-2">
                  <span className="text-xl font-bold text-cyan-600">
                    ₹{item.price.toFixed(2)}
                  </span>
                  <button className="bg-gradient-to-r from-amber-400 to-orange-400 text-white px-6 py-2 rounded-full font-semibold hover:from-amber-500 hover:to-orange-500 transition-all">
                    Add
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    // <section id="about" className="py-20 bg-white text-center px-6">
    <section id="about" className="py-20 bg-white text-center px-6 scroll-mt-24">
      <div className="max-w-4xl mx-auto">
        <Award className="mx-auto text-amber-500 mb-4" size={40} />
        <h2 className="text-4xl font-bold mb-6">About Us</h2>
        <p className="text-gray-600 text-lg leading-relaxed">We pride ourselves on sourcing the finest beans and creating a space where the community can relax and recharge.</p>
      </div>
    </section>
  );
}



function Contact() {
  return (
    // <section id="contact" className="py-20 bg-gray-50 px-6">
    <section id="contact" className="py-20 bg-gray-50 px-6 scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Visit <span className="text-cyan-600">Us</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Stop by for a brew or just to say hello. We'd love to have you at our coastal sanctuary.
          </p>
        </div>

        {/* 2x2 Grid of Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Visit Us Card */}
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-md border border-gray-100 flex flex-col items-start">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Visit Us</h3>
            <div className="flex items-center gap-4 text-gray-700">
              <MapPin className="text-cyan-600 w-6 h-6 flex-shrink-0" /> 
              <span className="text-lg">123 Coastal Road, Mumbai</span>
            </div>
          </div>

          {/* Opening Hours Card */}
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-md border border-gray-100 flex flex-col items-start">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Opening Hours</h3>
            <div className="flex items-center gap-4 text-gray-700">
              <Clock className="text-cyan-600 w-6 h-6 flex-shrink-0" />
              <p className="text-gray-600 text-lg">Mon - Sun: 8:00 AM - 10:00 PM</p>
            </div>
          </div>

          {/* Call Us Card */}
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-md border border-gray-100 flex flex-col items-start">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Call Us</h3>
            <div className="flex items-center gap-4 text-gray-700">
              <Phone className="text-cyan-600 w-6 h-6 flex-shrink-0" /> 
              <span className="text-lg">+91 98765 43210</span>
            </div>
          </div>

          {/* Email Us Card */}
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-md border border-gray-100 flex flex-col items-start">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Email Us</h3>
            <div className="flex items-center gap-4 text-gray-700">
              <Mail className="text-cyan-600 w-6 h-6 flex-shrink-0" /> 
              <span className="text-lg">hello@bahacafe.com</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}


function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-12 text-center">
      <div className="max-w-4xl mx-auto px-6 space-y-6">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 text-2xl font-bold">
          <Coffee className="w-7 h-7 text-cyan-400" />
          <span>The <span className="text-cyan-400">Baha</span> Cafe</span>
        </div>

        {/* Description */}
        <p className="text-gray-300 text-base leading-relaxed max-w-2xl mx-auto">
          Where nature meets modern comfort. Experience the perfect blend of coastal vibes and urban sophistication.
        </p>

        {/* Copyright */}
        <p className="text-gray-400 text-sm flex items-center justify-center gap-2">
          © 2026 The Baha Cafe. Made with <Heart className="w-4 h-4 fill-red-500 text-red-500" />
        </p>
      </div>
    </footer>
  );
}