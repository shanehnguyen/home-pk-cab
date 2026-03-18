import React, { useState, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, Info, Box, ShoppingCart, ShieldCheck, Plus, X, Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import Layout from '../components/Layout';
import ImagePlaceholder from '../components/ImagePlaceholder';
import Button from '../components/Button';

const ProductDetailPage: React.FC = () => {
  const [selectedFinish, setSelectedFinish] = useState('Natural Oak');
  const [openAccordionIndex, setOpenAccordionIndex] = useState<number | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  const finishes = [
    { name: 'Natural Oak', color: '#D2B48C' },
    { name: 'Midnight Navy', color: '#1B263B' },
    { name: 'Sage Green', color: '#8A9A5B' },
  ];

  const images = [
    { span: true, ratio: 'aspect-[2/1]' },
    { span: false, ratio: 'aspect-square' },
    { span: false, ratio: 'aspect-square' },
    { span: false, ratio: 'aspect-square' },
    { span: false, ratio: 'aspect-square' },
    { span: false, ratio: 'aspect-square' },
    { span: false, ratio: 'aspect-square' },
  ];

  const accordionItems = [
    {
      title: 'Dimensions',
      content: (
        <div className="space-y-3 py-4">
          <div className="flex justify-between border-b border-pk-border pb-2">
            <span className="text-pk-muted text-[13px] uppercase tracking-wider">Width</span>
            <span className="text-pk-dark text-[14px]">1800mm</span>
          </div>
          <div className="flex justify-between border-b border-pk-border pb-2">
            <span className="text-pk-muted text-[13px] uppercase tracking-wider">Depth</span>
            <span className="text-pk-dark text-[14px]">900mm</span>
          </div>
          <div className="flex justify-between border-b border-pk-border pb-2">
            <span className="text-pk-muted text-[13px] uppercase tracking-wider">Height</span>
            <span className="text-pk-dark text-[14px]">920mm</span>
          </div>
        </div>
      )
    },
    {
      title: 'Materials and Contents',
      content: (
        <ul className="list-disc list-inside space-y-2 text-[14px] text-pk-muted py-4">
          <li>Solid European Oak frame and top</li>
          <li>Traditional mortise and tenon joinery</li>
          <li>Solid brass hardware with aged finish</li>
          <li>Natural hardwax oil protection</li>
        </ul>
      )
    },
    {
      title: 'Care Instructions',
      content: (
        <p className="text-[14px] text-pk-muted leading-relaxed py-4">
          Wipe with a soft, dry cloth. For spills, use a slightly damp cloth and dry immediately. Avoid harsh chemicals or abrasive cleaners. We recommend re-oiling the surface every 12-18 months.
        </p>
      )
    },
    {
      title: 'Downloads',
      content: (
        <div className="py-4">
          <Link to="#" className="flex items-center gap-2 text-[14px] text-pk-dark hover:text-pk-gold transition-colors">
            <Download size={16} />
            <span>Product Specification Sheet (PDF)</span>
          </Link>
        </div>
      )
    },
    {
      title: 'Delivery',
      content: (
        <p className="text-[14px] text-pk-muted leading-relaxed py-4">
          Our cabinetry is in stock and ready to ship in 3-5 business days. White-glove delivery and professional installation are available at checkout.
        </p>
      )
    },
    {
      title: 'Reviews',
      content: (
        <div className="space-y-6 py-4">
          <div className="space-y-2">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="#a89060" stroke="#a89060" />)}
            </div>
            <p className="font-bold text-pk-dark text-[14px]">"Absolutely stunning craftsmanship"</p>
            <p className="text-pk-muted italic font-light text-[13px]">"The island is the centerpiece of our home. The quality of the wood and the attention to detail is unlike anything else we looked at."</p>
            <p className="text-[11px] uppercase tracking-[0.12em] text-pk-gold">— Eleanor R.</p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="#a89060" stroke="#a89060" />)}
            </div>
            <p className="font-bold text-pk-dark text-[14px]">"Exceeded expectations"</p>
            <p className="text-pk-muted italic font-light text-[13px]">"From the design process to the final installation, PK Cabinet were professional and helpful. The island is both beautiful and functional."</p>
            <p className="text-[11px] uppercase tracking-[0.12em] text-pk-gold">— James W.</p>
          </div>
        </div>
      )
    }
  ];

  const relatedProducts = [
    { name: 'Mallorca Island', designer: 'PK CABINET', price: '3,200.00', hasFrom: true, swatches: ['#D2B48C', '#1B263B', '#8A9A5B'] },
    { name: 'Shady Glass Cabinet', designer: 'PK CABINET', price: '1,750.00', hasFrom: true, swatches: ['#E5E5E5', '#4A4A4A', '#D2B48C'] },
    { name: 'Franco Double Island', designer: 'PK CABINET', price: '4,200.00', hasFrom: false, swatches: ['#1B263B', '#8A9A5B', '#F5F5DC'] },
    { name: 'Aspen Raven Island', designer: 'PK CABINET', price: '4,100.00', hasFrom: true, swatches: ['#4A4A4A', '#D2B48C', '#8A9A5B'] },
    { name: 'Newport Base Cabinet', designer: 'PK CABINET', price: '850.00', hasFrom: true, swatches: ['#D2B48C', '#E5E5E5'] },
  ];

  const scroll = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = carouselRef.current.clientWidth * 0.8;
      carouselRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <Layout>
      {/* Breadcrumb */}
      <div className="bg-white px-10 py-4 border-b border-pk-border">
        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em]">
          <Link to="/" className="text-pk-gold hover:text-pk-gold-dark transition-colors">Home</Link>
          <span className="text-pk-muted">/</span>
          <Link to="/products" className="text-pk-gold hover:text-pk-gold-dark transition-colors">Product</Link>
          <span className="text-pk-muted">/</span>
          <span className="text-pk-dark">Mallorca Base Cabinet</span>
        </div>
      </div>

      <main className="flex flex-col lg:flex-row bg-white min-h-screen relative">
        {/* Left: Scrollable Image Gallery (60%) */}
        <div className="lg:w-[60%] p-1">
          <div className="grid grid-cols-2 gap-[4px]">
            {images.map((img, i) => (
              <div 
                key={i} 
                className={`${img.span ? 'col-span-2' : 'col-span-1'} ${img.ratio} overflow-hidden bg-pk-placeholder-bg`}
              >
                <ImagePlaceholder aspectRatio="aspect-full" />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Sticky Sidebar (40%) */}
        <aside className="lg:w-[40%] border-l border-pk-border bg-white lg:sticky lg:top-0 h-fit lg:h-screen p-10 flex flex-col overflow-y-auto">
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-pk-muted">
                PK Cabinet
              </span>
              <h1 className="text-[30px] font-serif text-pk-dark leading-tight">
                Mallorca Base Cabinet
              </h1>
              <p className="text-[18px] text-pk-dark mt-2">
                $1,200.00 USD
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="#a89060" stroke="#a89060" />
                ))}
              </div>
              <span className="text-[13px] text-pk-dark font-medium">4.9</span>
              <Link to="#reviews" className="text-[13px] text-pk-muted underline underline-offset-4 hover:text-pk-dark transition-colors">
                124 Reviews
              </Link>
            </div>

            <div className="pt-6 border-t border-pk-border space-y-4">
              <p className="text-[13px] text-pk-muted leading-relaxed">
                Winner of the 2025 Sustainable Design Award. Handcrafted from sustainably sourced European Oak with traditional mortise and tenon joinery.
                <Link to="#details" className="ml-2 text-pk-dark underline underline-offset-4 hover:text-pk-gold transition-colors">
                  See Details
                </Link>
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-[13px] font-bold text-pk-dark">
                Finish: <span className="font-normal text-pk-muted">{selectedFinish}</span>
              </p>
              <div className="flex gap-4">
                {finishes.map((finish) => (
                  <button
                    key={finish.name}
                    onClick={() => setSelectedFinish(finish.name)}
                    className={`w-[36px] h-[36px] rounded-full relative transition-all ${selectedFinish === finish.name ? 'ring-2 ring-pk-dark ring-offset-2' : 'hover:scale-110'}`}
                    style={{ backgroundColor: finish.color }}
                    title={finish.name}
                  />
                ))}
              </div>
            </div>

            <div className="pt-4 space-y-4">
              <Button className="w-full bg-black text-white hover:bg-black/90 border-none rounded-none py-4 text-[12px] font-bold uppercase tracking-widest">
                Enquire Now
              </Button>
              <Link to="#help" className="flex items-center justify-center gap-2 text-[12px] text-pk-muted underline underline-offset-4 hover:text-pk-dark transition-colors">
                <Info size={14} /> Need help?
              </Link>
            </div>

            {/* Pairs Well With */}
            <div className="pt-12 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-[14px] font-bold uppercase tracking-wider text-pk-dark">
                  Pairs well with
                </h3>
                <div className="flex gap-2">
                  <button className="w-8 h-8 rounded-full border border-pk-border flex items-center justify-center hover:bg-pk-border/10 transition-colors">
                    <ChevronLeft size={16} />
                  </button>
                  <button className="w-8 h-8 rounded-full border border-pk-border flex items-center justify-center hover:bg-pk-border/10 transition-colors">
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 border border-pk-border group hover:border-pk-gold transition-colors">
                <div className="w-16 h-16 overflow-hidden bg-pk-placeholder-bg">
                  <ImagePlaceholder aspectRatio="aspect-square" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-[13px] font-bold text-pk-dark truncate">High-Back Stool</h4>
                  <p className="text-[12px] text-pk-gold">$185</p>
                </div>
                <Button className="!px-4 !py-2 !text-[10px] bg-pk-dark text-white border-none rounded-none">
                  + View
                </Button>
              </div>
            </div>
          </div>
        </aside>
      </main>

      {/* Product Details Section */}
      <section className="bg-[#f9f9f7] py-14 px-12 border-t border-pk-border">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left Column: Product Details */}
          <div className="space-y-10">
            <h2 className="text-[32px] font-serif text-pk-dark">
              Product details
            </h2>
            <div className="space-y-6">
              <p className="text-[14px] leading-[1.8] text-pk-muted">
                The Mallorca Base Cabinet is a testament to the enduring appeal of minimalist design. Every line is intentional, every joint is a celebration of traditional craftsmanship. Designed to be the functional heart of your kitchen, it provides ample workspace and storage without compromising on elegance.
              </p>
              <p className="text-[14px] leading-[1.8] text-pk-muted">
                We use only the finest materials, selected for their durability and character. Our cabinetry is engineered to ensure stability, then finished with a protective coating that enhances the natural beauty while providing a durable surface for daily life.
              </p>
              <p className="text-[14px] leading-[1.8] text-pk-muted">
                This piece features our signature Shaker styling and high-quality hardware, adding a touch of quiet luxury to the utilitarian form. It's a piece designed not just for today, but for generations to come.
              </p>
            </div>
            
            <div className="pt-4 flex items-start gap-4">
              <div className="w-10 h-10 bg-pk-gold rounded-full flex items-center justify-center flex-shrink-0 text-white font-serif font-bold text-lg">
                D
              </div>
              <div className="space-y-1">
                <p className="text-[14px] font-serif italic font-light text-pk-muted">
                  Recognized by the Design Guild Mark for excellence in British furniture design and sustainable manufacturing practices.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Accordion Dropdowns */}
          <div className="w-full">
            {accordionItems.map((item, index) => (
              <div key={index} className="border-t border-pk-border first:border-t-0">
                <button
                  onClick={() => setOpenAccordionIndex(openAccordionIndex === index ? null : index)}
                  className="w-full py-5 flex items-center justify-between text-left group"
                >
                  <span className="text-[15px] font-normal text-pk-dark group-hover:text-pk-gold transition-colors">
                    {item.title}
                  </span>
                  <motion.div
                    animate={{ rotate: openAccordionIndex === index ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-pk-dark"
                  >
                    <Plus size={20} strokeWidth={1.5} />
                  </motion.div>
                </button>
                <AnimatePresence initial={false}>
                  {openAccordionIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      {item.content}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* You May Also Like Carousel */}
      <section className="bg-[#f9f9f7] py-10 px-10 border-t border-pk-border">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex items-center justify-between">
            <h2 className="text-[36px] font-serif text-pk-dark">
              You may also like
            </h2>
            <div className="flex gap-3">
              <button 
                onClick={() => scroll('left')}
                className="w-10 h-10 rounded-full border-[0.5px] border-pk-border flex items-center justify-center hover:bg-pk-gold hover:text-white transition-all duration-300"
              >
                <ChevronLeft size={20} strokeWidth={1} />
              </button>
              <button 
                onClick={() => scroll('right')}
                className="w-10 h-10 rounded-full border-[0.5px] border-pk-border flex items-center justify-center hover:bg-pk-gold hover:text-white transition-all duration-300"
              >
                <ChevronRight size={20} strokeWidth={1} />
              </button>
            </div>
          </div>

          <div 
            ref={carouselRef}
            className="flex gap-8 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4"
          >
            {relatedProducts.map((product, index) => (
              <div 
                key={index} 
                className="flex-shrink-0 w-[calc(25%-24px)] min-w-[280px] snap-start space-y-4 group cursor-pointer"
              >
                <div className="bg-[#eeebe6] aspect-square overflow-hidden">
                  <ImagePlaceholder aspectRatio="aspect-full" />
                </div>
                <div className="space-y-2">
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-pk-muted">
                    {product.designer}
                  </p>
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-[14px] text-pk-dark font-normal group-hover:text-pk-gold transition-colors">{product.name}</h3>
                    <p className="text-[14px] text-pk-dark">
                      {product.hasFrom && <span className="text-pk-muted mr-1 text-[11px] font-normal">From</span>}
                      {product.price}
                    </p>
                  </div>
                  <div className="flex gap-1.5 pt-1">
                    {product.swatches.map((color, idx) => (
                      <div 
                        key={idx} 
                        className="w-[13px] h-[13px] rounded-full border border-pk-border"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-white border-y border-pk-border py-12 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 divide-x divide-pk-border">
          <div className="flex flex-col items-center justify-center text-center px-4 space-y-2">
            <Box size={24} strokeWidth={1} className="text-pk-dark mb-1" />
            <p className="text-[14px] text-pk-dark font-medium">3-Day Quick Ship</p>
            <p className="text-[12px] text-pk-gold font-bold uppercase tracking-wider">In stock & ready</p>
          </div>
          <div className="flex flex-col items-center justify-center text-center px-4 space-y-2">
            <ShoppingCart size={24} strokeWidth={1} className="text-pk-dark mb-1" />
            <p className="text-[14px] text-pk-dark font-medium">Free Shipping</p>
            <p className="text-[12px] text-pk-gold font-bold uppercase tracking-wider">On orders over $5,000</p>
          </div>
          <div className="flex flex-col items-center justify-center text-center px-4 space-y-2">
            <ShieldCheck size={24} strokeWidth={1} className="text-pk-dark mb-1" />
            <p className="text-[14px] text-pk-dark font-medium">Best Price Guarantee</p>
            <p className="text-[12px] text-pk-gold font-bold uppercase tracking-wider">We'll match + 10% off</p>
          </div>
          <div className="flex flex-col items-center justify-center text-center px-4 space-y-2">
            <ShieldCheck size={24} strokeWidth={1} className="text-pk-dark mb-1" />
            <p className="text-[14px] text-pk-dark font-medium">5-Year Warranty</p>
            <p className="text-[12px] text-pk-gold font-bold uppercase tracking-wider">Comprehensive coverage</p>
          </div>
          <div className="flex flex-col items-center justify-center text-center px-4 space-y-2">
            <Box size={24} strokeWidth={1} className="text-pk-dark mb-1" />
            <p className="text-[14px] text-pk-dark font-medium">30-Day Returns</p>
            <p className="text-[12px] text-pk-gold font-bold uppercase tracking-wider">Hassle-free policy</p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ProductDetailPage;

