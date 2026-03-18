import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Box, ShoppingCart, Star, ShieldCheck, User, Mail, Phone, Facebook, Linkedin, Instagram } from 'lucide-react';
import Layout from '../components/Layout';
import Button from '../components/Button';
import ImagePlaceholder from '../components/ImagePlaceholder';

// Import images
import home1 from '../images/home1.png';
import home2 from '../images/home2.png';
import home3 from '../images/home3.png';
import mallorcaImg from '../images/mallorca.png';
import shadyImg from '../images/shady.png';
import francoImg from '../images/franco.png';
import irenaImg from '../images/irena.png';
import newportImg from '../images/newport.png';
import aspenImg from '../images/aspen.png';
import doorsImg from '../images/doors.webp';

// Sample Doors images
import whiteShakerBanner from '../../public/white-shaker-banner.jpg';
import grayShakerBanner from '../../sample-doors/Gray-Shaker-frameless-banner.jpg';
import shorelineWoodgrainBanner from '../../sample-doors/Shoreline-Woodgrain-banner.jpg';
import aspenStoneGrayBg from '../../sample-doors/aspen-collection-stone-gray-background.jpg';
import slimBlackBg from '../../sample-doors/Slim-Black.jpg';
import naturalOakBanner from '../../sample-doors/Natural-Oak-banner.jpg';

import francoWhiteShaker from '../../sample-doors/Franco-Collection-White-Shaker-(Framed)-Sample-Door-.jpg';
import mallorcaDolphinGray from '../../sample-doors/Mallorca-Collection-Dolphin-Gray-(Frameless).jpg';
import newportShoreline from '../../sample-doors/Newport-Collection-Shoreline-(Frameless)-Sample-Door.jpg';
import aspenStoneGrayDoor from '../../sample-doors/Aspen-Collection-Stone-Gray-(Frameless)-Sample-Door.jpg';
import francoSlimBlack from '../../sample-doors/Franco-Collection-Slim-Black-(Framed)-Sample-Door-.jpg';
import newportNaturalOak from '../../sample-doors/Newport-Collection-Natural-Oak-(Frameless)-Sample-Door.jpg';

const TestimonialSlideshow: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const testimonials = [
    {
      name: "Jean Goolsby",
      text: "We were honestly surprised by how solid and well-made these cabinets are. The materials feel premium, and the finish looks beautiful in our kitchen. Delivery arrived in just a few days, packed carefully and in perfect condition."
    },
    {
      name: "Jessica Lopez",
      text: "From start to finish, the experience was smooth and professional. The cabinets are sturdy, well-constructed, and look far more expensive than they are. The 3 to 5 day delivery helped keep our renovation on schedule."
    },
    {
      name: "Jason Yoon",
      text: "These cabinets exceeded our expectations. The craftsmanship is excellent with clean lines and durable construction. Delivery was incredibly fast and installation was easy. Great quality, great value, reliable service."
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[400px] flex items-center bg-white">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.8 }}
          className="p-12 relative overflow-hidden w-full"
        >
          <span className="absolute top-4 left-4 text-8xl font-serif text-pk-gold/10 leading-none select-none">“</span>
          <div className="relative z-10 space-y-6">
            <p className="text-2xl md:text-3xl font-serif text-pk-dark leading-snug italic">
              "{testimonials[current].text}"
            </p>
            <p className="text-pk-gold font-medium tracking-widest uppercase text-sm">— {testimonials[current].name}</p>
          </div>
        </motion.div>
      </AnimatePresence>
      <div className="absolute bottom-4 left-12 flex gap-2">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-all ${current === i ? 'bg-pk-gold w-6' : 'bg-pk-gold/20'}`}
          />
        ))}
      </div>
    </div>
  );
};

const ProductCard: React.FC<{ product: any; index: number }> = ({ product, index }) => {
  const [currentImage, setCurrentImage] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImage((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImage((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  useEffect(() => {
    if (isHovered && product.images.length > 1) {
      setCurrentImage(1);
    } else {
      setCurrentImage(0);
    }
  }, [isHovered, product.images.length]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="min-w-[280px] md:min-w-[320px] group cursor-pointer snap-start"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <a href={product.link} target="_blank" rel="noopener noreferrer" className="block">
        <div className="relative aspect-[4/3] mb-6 overflow-hidden bg-white rounded-sm">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentImage}
              src={product.images[currentImage]}
              alt={product.name}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>

          {/* Arrows - only visible on hover */}
          <div className={`absolute inset-0 flex items-center justify-between px-2 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
            <button
              onClick={prevImage}
              className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-pk-dark shadow-sm hover:bg-pk-gold hover:text-white transition-all"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={nextImage}
              className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-pk-dark shadow-sm hover:bg-pk-gold hover:text-white transition-all"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
        <div className="space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-pk-gold">{product.collection}</span>
          <h3 className="text-[15px] font-medium text-pk-dark group-hover:text-pk-gold transition-colors line-clamp-2 h-10">{product.name}</h3>
          <p className="text-[14px] text-pk-muted">From ${product.price}</p>
        </div>
      </a>
    </motion.div>
  );
};

const popularProducts = [
  {
    collection: "MALLORCA",
    name: "Mallorca White Shaker Bridge Wall 36×12",
    price: "303.51",
    images: [
      "https://img-va.myshopline.com/image/store/1736838390436/W361224-white-shaker-(2).jpg",
      "https://img-va.myshopline.com/image/store/1736838390436/W361224-white-shaker.jpg",
      "https://img-va.myshopline.com/image/store/1736838390436/W361224-SHAKER-SIZE.jpg"
    ],
    link: "https://www.pkcabinet.com/products/white-shaker-36w-%C3%97-12h-deep-24-wall-bridge-cabinet-2-doors"
  },
  {
    collection: "MALLORCA",
    name: "Mallorca White Shaker Bridge Wall 30×12",
    price: "260.93",
    images: [
      "https://img-va.myshopline.com/image/store/1736838390436/W301224-white-shaker-(2).jpg",
      "https://img-va.myshopline.com/image/store/1736838390436/W301224-white-shaker.jpg",
      "https://img-va.myshopline.com/image/store/1736838390436/W301224-SHAKER-SIZE.jpg"
    ],
    link: "https://www.pkcabinet.com/products/white-shaker-30w-%C3%97-12h-deep-24-wall-bridge-cabinet-2-doors"
  },
  {
    collection: "MALLORCA",
    name: "Mallorca White Shaker Bridge Wall 36×24",
    price: "464.44",
    images: [
      "https://img-va.myshopline.com/image/store/1736838390436/W362424-white-shaker-(2).jpg",
      "https://img-va.myshopline.com/image/store/1736838390436/W362424-white-shaker.jpg",
      "https://img-va.myshopline.com/image/store/1736838390436/W362424-SHAKER-SIZE.jpg"
    ],
    link: "https://www.pkcabinet.com/products/white-shaker-36w-%C3%97-24h-deep-24-wall-bridge-cabinet-2-doors-1-adjustable-shelf"
  },
  {
    collection: "MALLORCA",
    name: "Mallorca White Shaker Blind Corner Base 45W",
    price: "672.21",
    images: [
      "https://img-va.myshopline.com/image/store/1736838390436/BBC45-white-shaker.jpg",
      "https://img-va.myshopline.com/image/store/1736838390436/BBC45-white-shaker-(2).jpg",
      "https://img-va.myshopline.com/image/store/1736838390436/BBC45-white-shaker-(3).jpg",
      "https://img-va.myshopline.com/image/store/1736838390436/BBC42-45-SHAKER-SIZE.jpg"
    ],
    link: "https://www.pkcabinet.com/products/white-shaker-45w-blind-corner-base-cabinet-1-door-1-drawer-1-adjustable-shelf"
  },
  {
    collection: "MALLORCA",
    name: "Mallorca White Shaker Blind Corner Base 42W",
    price: "586.66",
    images: [
      "https://img-va.myshopline.com/image/store/1736838390436/BBC42-white-shaker.jpg",
      "https://img-va.myshopline.com/image/store/1736838390436/BBC42-white-shaker-(2).jpg",
      "https://img-va.myshopline.com/image/store/1736838390436/BBC42-white-shaker-(3).jpg",
      "https://img-va.myshopline.com/image/store/1736838390436/BBC36-42-SHAKER-SIZE.jpg"
    ],
    link: "https://www.pkcabinet.com/products/white-shaker-42w-blind-corner-base-cabinet-1-door-1-drawer-1-adjustable-shelf"
  },
  {
    collection: "MALLORCA",
    name: "Mallorca White Shaker Bridge Wall 36×21",
    price: "428.19",
    images: [
      "https://img-va.myshopline.com/image/store/1736838390436/W362124-white-shaker.jpg",
      "https://img-va.myshopline.com/image/store/1736838390436/W362124-white-shaker-(2).jpg",
      "https://img-va.myshopline.com/image/store/1736838390436/W362124-white-shaker-(3).jpg"
    ],
    link: "https://www.pkcabinet.com/products/white-shaker-36w-%C3%97-21h-deep-24-wall-bridge-cabinet-2-doors-1-adjustable-shelf"
  },
  {
    collection: "MALLORCA",
    name: "Mallorca White Shaker Bridge Wall 30×21",
    price: "369.22",
    images: [
      "https://img-va.myshopline.com/image/store/1736838390436/W302124-white-shaker.jpg",
      "https://img-va.myshopline.com/image/store/1736838390436/W302124-white-shaker-(2).jpg",
      "https://img-va.myshopline.com/image/store/1736838390436/W302124-white-shaker-(3).jpg"
    ],
    link: "https://www.pkcabinet.com/products/white-shaker-30w-×-21h-deep-24-wall-bridge-cabinet-2-doors-1-adjustable-shelf"
  },
  {
    collection: "MALLORCA",
    name: "Mallorca White Shaker Bridge Wall 30×18",
    price: "346.48",
    images: [
      "https://img-va.myshopline.com/image/store/1736838390436/W301824-white-shaker.jpg",
      "https://img-va.myshopline.com/image/store/1736838390436/W301824-white-shaker-(2).jpg",
      "https://img-va.myshopline.com/image/store/1736838390436/W301824-white-shaker-(3).jpg"
    ],
    link: "https://www.pkcabinet.com/products/white-shaker-30w-×-18h-deep-24-wall-bridge-cabinet-2-doors-1-adjustable-shelf"
  }
];

const HomePage: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [sampleIndex, setSampleIndex] = useState(0);

  const heroSlides = [
    {
      title: "Discover Modern Kitchen Luxury",
      subtitle: "Premium Series",
      leftColor: "#1A1A1A",
      rightColor: "#0D0D0D",
      image: home1
    },
    {
      title: "Timeless White Shaker Elegance",
      subtitle: "Classic Series",
      leftColor: "#F5F5F5",
      rightColor: "#E0E0E0",
      image: home2
    },
    {
      title: "Bespoke Minimalist Design",
      subtitle: "Modern Series",
      leftColor: "#0A0A0A",
      rightColor: "#141414",
      image: home3
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative w-full aspect-[16/7] min-h-[400px] overflow-hidden bg-[#1a1a1a]">
        <AnimatePresence mode="wait">
          <motion.div 
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 w-full h-full"
          >
            {/* Background Image with Gradient Overlay */}
            <div className="absolute inset-0 overflow-hidden">
              <img 
                src={heroSlides[currentSlide].image} 
                alt="" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              {/* Gradient overlay: transparent top to semi-opaque black bottom-left */}
              <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/20 to-transparent" />
            </div>

            {/* Content Container - Bottom Left Aligned */}
            <div className="relative z-10 h-full flex flex-col justify-end p-10 md:p-[40px]">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="space-y-4 max-w-2xl"
              >
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/90 block">
                  {heroSlides[currentSlide].subtitle}
                </span>
                <h1 className="text-white text-[42px] md:text-[52px] font-serif font-normal leading-[1.1]">
                  {heroSlides[currentSlide].title}
                </h1>
                
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  className="pt-2"
                >
                  <Link 
                    to="/products" 
                    className="inline-flex items-center gap-2 text-white text-[13px] font-medium uppercase tracking-[0.1em] group"
                  >
                    <span>Explore Collection</span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows - Far Edges */}
        <div className="absolute inset-y-0 left-0 flex items-center z-20">
          <button 
            onClick={prevSlide} 
            className="w-16 h-full flex items-center justify-center text-white/30 hover:text-white hover:bg-black/5 transition-all"
          >
            <ChevronLeft size={32} strokeWidth={1} />
          </button>
        </div>
        <div className="absolute inset-y-0 right-0 flex items-center z-20">
          <button 
            onClick={nextSlide} 
            className="w-16 h-full flex items-center justify-center text-white/30 hover:text-white hover:bg-black/5 transition-all"
          >
            <ChevronRight size={32} strokeWidth={1} />
          </button>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 right-10 flex gap-3 z-20">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${currentSlide === idx ? 'bg-white w-6' : 'bg-white/20'}`}
            />
          ))}
        </div>
      </section>

      {/* Trust Bar Section */}
      <section className="h-20 bg-white border-y border-pk-border flex items-center px-8 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-12 min-w-max mx-auto">
          <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-pk-gold whitespace-nowrap">
            In Stock and Ready to Ship in 3 Days
          </div>
          <div className="flex items-center gap-12">
            <div className="h-8 w-px bg-pk-border" />
            <div className="flex flex-col">
              <span className="text-2xl font-serif text-pk-dark leading-none">3-Day</span>
              <span className="text-[9px] font-bold uppercase tracking-widest text-pk-gold mt-1">Quick Ship</span>
            </div>
            <div className="h-8 w-px bg-pk-border" />
            <div className="flex flex-col">
              <span className="text-2xl font-serif text-pk-dark leading-none">Free</span>
              <span className="text-[9px] font-bold uppercase tracking-widest text-pk-gold mt-1">Shipping over $5k</span>
            </div>
            <div className="h-8 w-px bg-pk-border" />
            <div className="flex flex-col">
              <span className="text-2xl font-serif text-pk-dark leading-none">Best Price</span>
              <span className="text-[9px] font-bold uppercase tracking-widest text-pk-gold mt-1">Guarantee</span>
            </div>
            <div className="h-8 w-px bg-pk-border" />
            <div className="flex flex-col">
              <span className="text-2xl font-serif text-pk-dark leading-none">5-Year</span>
              <span className="text-[9px] font-bold uppercase tracking-widest text-pk-gold mt-1">Warranty</span>
            </div>
            <div className="h-8 w-px bg-pk-border" />
            <div className="flex flex-col">
              <span className="text-2xl font-serif text-pk-dark leading-none">30-Day</span>
              <span className="text-[9px] font-bold uppercase tracking-widest text-pk-gold mt-1">Returns</span>
            </div>
          </div>
        </div>
      </section>

      {/* Collections Section */}
      <section className="px-8 py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-pk-gold mb-4 block">Collections</span>
          <h2 className="text-[48px] font-serif text-pk-dark leading-tight mb-12">Our Signature Series</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { name: 'Mallorca', image: mallorcaImg },
              { name: 'Shady', image: shadyImg },
              { name: 'Franco', image: francoImg },
              { name: 'Irena', image: irenaImg },
              { name: 'Newport', image: newportImg },
              { name: 'Aspen', image: aspenImg },
            ].map((collection, index) => (
              <motion.div
                key={collection.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="relative aspect-[3/4] overflow-hidden cursor-pointer group bg-pk-placeholder-bg"
              >
                <img 
                  src={collection.image} 
                  alt={collection.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500" />
                <div className="absolute inset-x-0 bottom-0 p-8 flex items-center justify-between text-white">
                  <span className="text-lg font-sans tracking-wide">{collection.name}</span>
                  <span className="text-2xl transform translate-x-0 group-hover:translate-x-2 transition-transform duration-300">→</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="px-8 py-[72px] bg-[#f9f9f7] overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
            <div className="space-y-4">
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-pk-gold">Featured</span>
              <h2 className="text-[48px] font-serif text-pk-dark leading-tight">Most Popular</h2>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex gap-2 mr-4">
                <button 
                  onClick={() => {
                    const el = document.getElementById('most-popular-scroll');
                    if (el) el.scrollBy({ left: -300, behavior: 'smooth' });
                  }}
                  className="w-10 h-10 rounded-full border border-pk-border flex items-center justify-center text-pk-dark hover:bg-pk-dark hover:text-white transition-all"
                >
                  <ChevronLeft size={20} />
                </button>
                <button 
                  onClick={() => {
                    const el = document.getElementById('most-popular-scroll');
                    if (el) el.scrollBy({ left: 300, behavior: 'smooth' });
                  }}
                  className="w-10 h-10 rounded-full border border-pk-border flex items-center justify-center text-pk-dark hover:bg-pk-dark hover:text-white transition-all"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
              <Link to="/products" className="text-[13px] font-bold uppercase tracking-[0.12em] text-pk-dark border-b border-pk-dark pb-1 hover:text-pk-gold hover:border-pk-gold transition-all">
                View All Products
              </Link>
            </div>
          </div>
          
          <div 
            id="most-popular-scroll"
            className="flex gap-8 overflow-x-auto no-scrollbar pb-8 snap-x snap-mandatory"
          >
            {popularProducts.map((product, index) => (
              <ProductCard key={product.name} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Promotional Banner Section */}
      <section className="w-full">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="relative w-full aspect-video bg-[#f9f9f7] overflow-hidden group cursor-pointer"
        >
          <img src={doorsImg} className="absolute inset-0 w-full h-full object-contain opacity-100" alt="Sample Doors" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-black/5 z-10" />
          <div className="absolute bottom-0 left-0 p-8 md:p-16 lg:p-24 z-20 space-y-4">
            <motion.h2
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-pk-dark text-4xl md:text-6xl font-serif tracking-tight"
            >
              Sample Doors
            </motion.h2>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-pk-muted text-sm md:text-base font-medium tracking-widest uppercase"
            >
              Order a sample to see the quality in person
            </motion.p>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              <Link to="/sample-doors" className="text-pk-dark text-sm font-medium tracking-widest uppercase underline underline-offset-8 hover:text-pk-gold transition-colors">
                Explore Samples
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Popular Sample Doors Section */}
      <section className="px-8 py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-pk-gold block">
              Popular Sample Doors
            </span>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { 
                name: "Franco Collection — White Shaker Sample Door", 
                link: "https://www.pkcabinet.com/products/franco-collection-white-shaker-sample-door",
                bgImage: whiteShakerBanner,
                doorImage: francoWhiteShaker
              },
              { 
                name: "Mallorca Collection — Dolphin Gray Sample Door", 
                link: "https://www.pkcabinet.com/products/mallorca-collection-dolphin-gray-sample-door",
                bgImage: grayShakerBanner,
                doorImage: mallorcaDolphinGray
              },
              { 
                name: "Newport Collection — Shoreline Sample Door", 
                link: "https://www.pkcabinet.com/products/newport-collection-shoreline-sample-door",
                bgImage: shorelineWoodgrainBanner,
                doorImage: newportShoreline
              },
              { 
                name: "Aspen Collection — Stone Gray Sample Door", 
                link: "https://www.pkcabinet.com/products/aspen-collection-stone-gray-sample-door",
                bgImage: aspenStoneGrayBg,
                doorImage: aspenStoneGrayDoor
              },
              { 
                name: "Franco Collection — Slim Black Sample Door", 
                link: "https://www.pkcabinet.com/products/franco-collection-slim-black-sample-door",
                bgImage: slimBlackBg,
                doorImage: francoSlimBlack
              },
              { 
                name: "Newport Collection — Natural Oak Sample Door", 
                link: "https://www.pkcabinet.com/products/newport-collection-natural-oak-sample-door",
                bgImage: naturalOakBanner,
                doorImage: newportNaturalOak
              }
            ].map((door, index) => (
              <motion.div
                key={door.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="flex flex-col items-center"
              >
                <a 
                  href={door.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full flex flex-col items-center group cursor-pointer"
                >
                  <div className="relative w-full aspect-[3/4] mb-4 overflow-hidden rounded-sm bg-pk-light">
                    <img 
                      src={door.bgImage} 
                      alt={`${door.name} background`}
                      className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
                      referrerPolicy="no-referrer"
                    />
                    <img 
                      src={door.doorImage} 
                      alt={door.name}
                      className="absolute inset-0 w-full h-full object-contain p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="space-y-1 text-center">
                    <h3 className="text-[13px] font-normal text-pk-dark leading-tight group-hover:text-pk-gold transition-colors">
                      {door.name}
                    </h3>
                    <p className="text-[13px] text-pk-muted">
                      $25.00
                    </p>
                  </div>
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="px-8 py-[72px] bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="space-y-8">
            <div className="space-y-4">
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-pk-gold block">Testimonials</span>
              <h2 className="text-[48px] font-serif text-pk-dark leading-tight tracking-tight">A Few Words from <br /> Happy Clients</h2>
              <p className="text-pk-gold italic font-medium tracking-wide">Trusted by contractors and builders nationwide.</p>
            </div>
            <p className="text-pk-muted max-w-md leading-relaxed">We pride ourselves on the relationships we build with our clients. Every project is a collaboration.</p>
            <Button className="flex items-center gap-3 group">
              Contact Us <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Button>
          </motion.div>
          <TestimonialSlideshow />
        </div>
      </section>

      {/* Trade CTA Banner */}
      <section className="px-8 py-[72px] bg-white border-t border-pk-border">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="space-y-4 lg:max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-pk-gold block">Trade Program</span>
            <h2 className="text-[48px] font-serif leading-tight">Are You A <span className="text-pk-gold">Designer or Contractor?</span></h2>
            <p className="text-pk-muted leading-relaxed">Join our exclusive trade programme to access professional bulk pricing, priority lead times, and a dedicated account manager.</p>
          </div>
          <div className="flex-shrink-0">
            <Button className="flex items-center gap-3 group">
              Apply for Trade Pricing <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="flex flex-col lg:flex-row w-full min-h-[800px] bg-white border-t border-pk-border">
        {/* Left Column: Image Placeholder */}
        <div className="lg:w-[45%] relative overflow-hidden min-h-[400px] lg:min-h-full">
          <ImagePlaceholder aspectRatio="aspect-full" />
          <div className="absolute inset-0 bg-pk-dark/10 mix-blend-multiply" />
        </div>

        {/* Right Column: Form */}
        <div className="lg:w-[55%] bg-white p-8 lg:p-12 flex flex-col justify-center">
          <div className="max-w-2xl w-full mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-pk-gold">
                  Drop Us A Line
                </span>
                <h2 className="text-[48px] font-serif font-normal text-pk-dark leading-tight">
                  Get in Touch
                </h2>
                <p className="text-[15px] leading-[1.8] text-pk-muted max-w-lg">
                  Comments? Questions? We want to hear from you. Please fill out this contact form and a representative will be in touch shortly.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-[18px] font-serif italic text-pk-dark">Follow Us</h3>
                <div className="flex gap-4">
                  {[
                    { icon: <Facebook size={18} />, label: 'Facebook' },
                    { icon: <Linkedin size={18} />, label: 'LinkedIn' },
                    { icon: <Instagram size={18} />, label: 'Instagram' }
                  ].map((social) => (
                    <button 
                      key={social.label}
                      className="w-10 h-10 rounded-full bg-pk-dark text-white flex items-center justify-center hover:bg-pk-gold transition-colors duration-300"
                    >
                      {social.icon}
                    </button>
                  ))}
                </div>
              </div>

              <form className="space-y-6 pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-pk-muted" size={16} />
                    <input 
                      type="text" 
                      placeholder="Name *" 
                      required
                      className="w-full pl-12 pr-4 py-3 border border-pk-border focus:border-pk-gold outline-none transition-colors text-[14px] text-pk-dark"
                    />
                  </div>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-pk-muted" size={16} />
                    <input 
                      type="email" 
                      placeholder="Email *" 
                      required
                      className="w-full pl-12 pr-4 py-3 border border-pk-border focus:border-pk-gold outline-none transition-colors text-[14px] text-pk-dark"
                    />
                  </div>
                </div>

                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-pk-muted" size={16} />
                  <input 
                    type="tel" 
                    placeholder="Phone" 
                    className="w-full pl-12 pr-4 py-3 border border-pk-border focus:border-pk-gold outline-none transition-colors text-[14px] text-pk-dark"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input 
                    type="text" 
                    placeholder="City" 
                    className="w-full px-4 py-3 border border-pk-border focus:border-pk-gold outline-none transition-colors text-[14px] text-pk-dark"
                  />
                  <input 
                    type="text" 
                    placeholder="State" 
                    className="w-full px-4 py-3 border border-pk-border focus:border-pk-gold outline-none transition-colors text-[14px] text-pk-dark"
                  />
                </div>

                <textarea 
                  placeholder="Send Us A Message *" 
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-pk-border focus:border-pk-gold outline-none transition-colors text-[14px] text-pk-dark resize-none"
                />

                <Button className="w-full flex items-center justify-center gap-2">
                  Submit <ChevronRight size={16} />
                </Button>
                
                <p className="text-[11px] text-pk-muted italic">
                  <span className="text-red-500">*</span> Required fields
                </p>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Bar Icons */}
      <section className="bg-white border-y border-pk-border py-12">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 divide-x divide-pk-border">
          <div className="flex flex-col items-center justify-center text-center px-4 space-y-2">
            <Box size={24} strokeWidth={1} className="text-pk-dark" />
            <p className="text-[14px] text-pk-dark font-medium">3-Day Quick Ship</p>
            <p className="text-[12px] text-pk-gold uppercase tracking-wider">In stock & ready</p>
          </div>
          <div className="flex flex-col items-center justify-center text-center px-4 space-y-2">
            <ShoppingCart size={24} strokeWidth={1} className="text-pk-dark" />
            <p className="text-[14px] text-pk-dark font-medium">Free Shipping</p>
            <p className="text-[12px] text-pk-gold uppercase tracking-wider">On orders over $5,000</p>
          </div>
          <div className="flex flex-col items-center justify-center text-center px-4 space-y-2">
            <Star size={24} strokeWidth={1} className="text-pk-dark" />
            <p className="text-[14px] text-pk-dark font-medium">Best Price Guarantee</p>
            <p className="text-[12px] text-pk-gold uppercase tracking-wider">We'll match + 10% off</p>
          </div>
          <div className="flex flex-col items-center justify-center text-center px-4 space-y-2">
            <ShieldCheck size={24} strokeWidth={1} className="text-pk-dark" />
            <p className="text-[14px] text-pk-dark font-medium">5-Year Warranty</p>
            <p className="text-[12px] text-pk-gold uppercase tracking-wider">Comprehensive coverage</p>
          </div>
          <div className="flex flex-col items-center justify-center text-center px-4 space-y-2">
            <User size={24} strokeWidth={1} className="text-pk-dark" />
            <p className="text-[14px] text-pk-dark font-medium">30-Day Returns</p>
            <p className="text-[12px] text-pk-gold uppercase tracking-wider">Hassle-free policy</p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default HomePage;
