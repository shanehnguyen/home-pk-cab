import React, { useState, useMemo, useEffect } from 'react';
import { X, ChevronDown, Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import PageHeader from '../components/PageHeader';
import ImagePlaceholder from '../components/ImagePlaceholder';
import Button from '../components/Button';

interface Product {
  id: number;
  name: string;
  designer: string;
  price: number;
  collection: string;
  colors: string[];
  createdAt: string;
}

const PRODUCTS_DATA: Product[] = [
  // Mallorca
  { id: 1, name: "Mallorca Base Cabinet", designer: "PK Cabinet", price: 1200, collection: "Mallorca", colors: ["#F5F5F0", "#A9AFB2"], createdAt: "2024-01-01" },
  { id: 2, name: "Mallorca Wall Unit", designer: "PK Cabinet", price: 850, collection: "Mallorca", colors: ["#F5F5F0", "#A9AFB2"], createdAt: "2024-01-05" },
  { id: 3, name: "Mallorca Island", designer: "PK Cabinet", price: 3200, collection: "Mallorca", colors: ["#F5F5F0", "#A9AFB2"], createdAt: "2024-02-10" },
  { id: 4, name: "Mallorca Pantry", designer: "PK Cabinet", price: 2100, collection: "Mallorca", colors: ["#F5F5F0", "#A9AFB2"], createdAt: "2024-03-15" },
  { id: 5, name: "Mallorca Drawer Set", designer: "PK Cabinet", price: 600, collection: "Mallorca", colors: ["#F5F5F0", "#A9AFB2"], createdAt: "2024-03-20" },
  
  // Shady
  { id: 6, name: "Shady Corner Unit", designer: "PK Cabinet", price: 1450, collection: "Shady", colors: ["#FFFFFF", "#808080", "#D2B48C"], createdAt: "2024-01-12" },
  { id: 7, name: "Shady Sink Base", designer: "PK Cabinet", price: 1100, collection: "Shady", colors: ["#FFFFFF", "#808080", "#D2B48C"], createdAt: "2024-01-18" },
  { id: 8, name: "Shady Open Shelving", designer: "PK Cabinet", price: 450, collection: "Shady", colors: ["#FFFFFF", "#808080", "#D2B48C"], createdAt: "2024-02-05" },
  { id: 9, name: "Shady Larder", designer: "PK Cabinet", price: 2800, collection: "Shady", colors: ["#FFFFFF", "#808080", "#D2B48C"], createdAt: "2024-02-25" },
  { id: 10, name: "Shady Glass Cabinet", designer: "PK Cabinet", price: 1750, collection: "Shady", colors: ["#FFFFFF", "#808080", "#D2B48C"], createdAt: "2024-03-01" },

  // Franco
  { id: 11, name: "Franco Modern Base", designer: "PK Cabinet", price: 1350, collection: "Franco", colors: ["#E9E4D4", "#707070", "#DEB887", "#1A1A1A"], createdAt: "2024-01-22" },
  { id: 12, name: "Franco Wall Cabinet", designer: "PK Cabinet", price: 950, collection: "Franco", colors: ["#E9E4D4", "#707070", "#DEB887", "#1A1A1A"], createdAt: "2024-02-01" },
  { id: 13, name: "Franco Slim Pantry", designer: "PK Cabinet", price: 1900, collection: "Franco", colors: ["#E9E4D4", "#707070", "#DEB887", "#1A1A1A"], createdAt: "2024-02-15" },
  { id: 14, name: "Franco Double Island", designer: "PK Cabinet", price: 4200, collection: "Franco", colors: ["#E9E4D4", "#707070", "#DEB887", "#1A1A1A"], createdAt: "2024-03-05" },
  { id: 15, name: "Franco Utility Unit", designer: "PK Cabinet", price: 1150, collection: "Franco", colors: ["#E9E4D4", "#707070", "#DEB887", "#1A1A1A"], createdAt: "2024-03-12" },

  // Irena
  { id: 16, name: "Irena Classic Base", designer: "PK Cabinet", price: 1250, collection: "Irena", colors: ["#FFFFFF", "#808080", "#556B2F", "#F8F8F8", "#8B4513"], createdAt: "2024-01-30" },
  { id: 17, name: "Irena High Wall", designer: "PK Cabinet", price: 1050, collection: "Irena", colors: ["#FFFFFF", "#808080", "#556B2F", "#F8F8F8", "#8B4513"], createdAt: "2024-02-08" },
  { id: 18, name: "Irena Olive Island", designer: "PK Cabinet", price: 3500, collection: "Irena", colors: ["#FFFFFF", "#808080", "#556B2F", "#F8F8F8", "#8B4513"], createdAt: "2024-02-22" },
  { id: 19, name: "Irena Glossy Larder", designer: "PK Cabinet", price: 2950, collection: "Irena", colors: ["#FFFFFF", "#808080", "#556B2F", "#F8F8F8", "#8B4513"], createdAt: "2024-03-08" },
  { id: 20, name: "Irena Woodgrain Unit", designer: "PK Cabinet", price: 1850, collection: "Irena", colors: ["#FFFFFF", "#808080", "#556B2F", "#F8F8F8", "#8B4513"], createdAt: "2024-03-18" },

  // Newport
  { id: 21, name: "Newport Coastal Base", designer: "PK Cabinet", price: 1400, collection: "Newport", colors: ["#F5F5DC", "#4B3621", "#E0E0E0"], createdAt: "2024-01-05" },
  { id: 22, name: "Newport Shoreline Wall", designer: "PK Cabinet", price: 1150, collection: "Newport", colors: ["#F5F5DC", "#4B3621", "#E0E0E0"], createdAt: "2024-01-25" },
  { id: 23, name: "Newport Elm Island", designer: "PK Cabinet", price: 3800, collection: "Newport", colors: ["#F5F5DC", "#4B3621", "#E0E0E0"], createdAt: "2024-02-12" },
  { id: 24, name: "Newport Tan Pantry", designer: "PK Cabinet", price: 2600, collection: "Newport", colors: ["#F5F5DC", "#4B3621", "#E0E0E0"], createdAt: "2024-03-02" },
  { id: 25, name: "Newport Drawer Unit", designer: "PK Cabinet", price: 750, collection: "Newport", colors: ["#F5F5DC", "#4B3621", "#E0E0E0"], createdAt: "2024-03-22" },

  // Aspen
  { id: 26, name: "Aspen Stone Base", designer: "PK Cabinet", price: 1550, collection: "Aspen", colors: ["#708090", "#50C878", "#0B0B0B"], createdAt: "2024-01-10" },
  { id: 27, name: "Aspen Emerald Wall", designer: "PK Cabinet", price: 1250, collection: "Aspen", colors: ["#708090", "#50C878", "#0B0B0B"], createdAt: "2024-02-02" },
  { id: 28, name: "Aspen Raven Island", designer: "PK Cabinet", price: 4100, collection: "Aspen", colors: ["#708090", "#50C878", "#0B0B0B"], createdAt: "2024-02-18" },
  { id: 29, name: "Aspen Tall Unit", designer: "PK Cabinet", price: 2400, collection: "Aspen", colors: ["#708090", "#50C878", "#0B0B0B"], createdAt: "2024-03-05" },
  { id: 30, name: "Aspen Corner Larder", designer: "PK Cabinet", price: 3100, collection: "Aspen", colors: ["#708090", "#50C878", "#0B0B0B"], createdAt: "2024-03-25" },
];

const COLLECTIONS = ["Mallorca", "Shady", "Franco", "Irena", "Newport", "Aspen"];
const PRICE_RANGES = [
  { label: "Under $1,000", min: 0, max: 1000 },
  { label: "$1,000–$2,000", min: 1000, max: 2000 },
  { label: "$2,000–$3,000", min: 2000, max: 3000 },
  { label: "Over $3,000", min: 3000, max: Infinity },
];

const ProductsPage: React.FC = () => {
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCollections, setSelectedCollections] = useState<string[]>([]);
  const [selectedPriceRanges, setSelectedPriceRanges] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("Featured");
  const [visibleCount, setVisibleCount] = useState(12);

  useEffect(() => {
    setVisibleCount(12);
  }, [selectedCollections, selectedPriceRanges, sortBy]);

  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS_DATA];

    if (selectedCollections.length > 0) {
      result = result.filter(p => selectedCollections.includes(p.collection));
    }

    if (selectedPriceRanges.length > 0) {
      result = result.filter(p => {
        return selectedPriceRanges.some(rangeLabel => {
          const range = PRICE_RANGES.find(r => r.label === rangeLabel);
          if (!range) return false;
          return p.price >= range.min && p.price < range.max;
        });
      });
    }

    switch (sortBy) {
      case "Price: Low–High":
        result.sort((a, b) => a.price - b.price);
        break;
      case "Price: High–Low":
        result.sort((a, b) => b.price - a.price);
        break;
      case "Newest":
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      default:
        break;
    }

    return result;
  }, [selectedCollections, selectedPriceRanges, sortBy]);

  const displayedProducts = filteredProducts.slice(0, visibleCount);

  const toggleCollection = (collection: string) => {
    setSelectedCollections(prev => 
      prev.includes(collection) ? prev.filter(c => c !== collection) : [...prev, collection]
    );
  };

  const togglePriceRange = (range: string) => {
    setSelectedPriceRanges(prev => 
      prev.includes(range) ? prev.filter(r => r !== range) : [...prev, range]
    );
  };

  const clearAllFilters = () => {
    setSelectedCollections([]);
    setSelectedPriceRanges([]);
  };

  return (
    <Layout>
      <PageHeader 
        title="All Products" 
        breadcrumb={{ label: 'Products', path: '/products' }}
      />
      
      <main className="max-w-7xl mx-auto px-8 py-[72px] w-full bg-white">
        {/* Toolbar */}
        <div className="flex flex-col gap-6 mb-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              <button 
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.04em] text-pk-dark hover:text-pk-gold transition-colors"
              >
                {showFilters ? <Minus size={16} /> : <Plus size={16} />}
                {showFilters ? "Hide filters" : "Show filters"}
              </button>
              <span className="text-[11px] uppercase tracking-[0.12em] text-pk-gold font-bold">
                {filteredProducts.length} products
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[11px] uppercase tracking-[0.12em] text-pk-muted font-bold">Sort by:</span>
              <div className="relative">
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-transparent border border-pk-border px-4 py-2 pr-10 text-[13px] font-medium focus:outline-none cursor-pointer text-pk-dark focus:border-pk-gold transition-colors min-w-[160px]"
                >
                  <option>Featured</option>
                  <option>Price: Low–High</option>
                  <option>Price: High–Low</option>
                  <option>Newest</option>
                </select>
                <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-pk-gold" />
              </div>
            </div>
          </div>

          {/* Active Filter Chips */}
          <AnimatePresence>
            {(selectedCollections.length > 0 || selectedPriceRanges.length > 0) && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-wrap gap-2"
              >
                {selectedCollections.map(c => (
                  <button 
                    key={c}
                    onClick={() => toggleCollection(c)}
                    className="flex items-center gap-2 px-3 py-1.5 bg-pk-border/30 text-[11px] uppercase tracking-[0.04em] font-medium text-pk-dark hover:bg-pk-border/50 transition-colors"
                  >
                    {c} <X size={12} />
                  </button>
                ))}
                {selectedPriceRanges.map(r => (
                  <button 
                    key={r}
                    onClick={() => togglePriceRange(r)}
                    className="flex items-center gap-2 px-3 py-1.5 bg-pk-border/30 text-[11px] uppercase tracking-[0.04em] font-medium text-pk-dark hover:bg-pk-border/50 transition-colors"
                  >
                    {r} <X size={12} />
                  </button>
                ))}
                <button 
                  onClick={clearAllFilters}
                  className="text-[11px] uppercase tracking-[0.12em] font-bold text-pk-gold hover:text-pk-dark transition-colors ml-2"
                >
                  Clear all
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Filter Sidebar */}
          <AnimatePresence>
            {showFilters && (
              <motion.aside 
                initial={{ width: 0, opacity: 0, x: -20 }}
                animate={{ width: 240, opacity: 1, x: 0 }}
                exit={{ width: 0, opacity: 0, x: -20 }}
                className="flex-shrink-0 overflow-hidden"
              >
                <div className="w-60 space-y-10">
                  <div className="space-y-6">
                    <h3 className="text-[11px] font-bold uppercase tracking-[0.12em] text-pk-dark">Collection</h3>
                    <div className="space-y-3">
                      {COLLECTIONS.map(c => (
                        <label key={c} className="flex items-center gap-3 cursor-pointer group">
                          <input 
                            type="checkbox" 
                            checked={selectedCollections.includes(c)}
                            onChange={() => toggleCollection(c)}
                            className="w-4 h-4 border-pk-border rounded-none checked:bg-pk-gold transition-all cursor-pointer accent-pk-gold"
                          />
                          <span className="text-[13px] text-pk-muted group-hover:text-pk-dark transition-colors">{c}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h3 className="text-[11px] font-bold uppercase tracking-[0.12em] text-pk-dark">Price</h3>
                    <div className="space-y-3">
                      {PRICE_RANGES.map(r => (
                        <label key={r.label} className="flex items-center gap-3 cursor-pointer group">
                          <input 
                            type="checkbox" 
                            checked={selectedPriceRanges.includes(r.label)}
                            onChange={() => togglePriceRange(r.label)}
                            className="w-4 h-4 border-pk-border rounded-none checked:bg-pk-gold transition-all cursor-pointer accent-pk-gold"
                          />
                          <span className="text-[13px] text-pk-muted group-hover:text-pk-dark transition-colors">{r.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Product Grid */}
          <div className="flex-grow">
            <div className={`grid gap-x-8 gap-y-16 ${showFilters ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'}`}>
              {displayedProducts.map((product, index) => (
                <motion.div 
                  layout
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index % 4 * 0.1, duration: 0.5 }}
                  className="group cursor-pointer"
                >
                  <Link to="/product">
                    <ImagePlaceholder aspectRatio="aspect-square" className="mb-6" />
                    <div className="space-y-3">
                      <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-pk-gold">
                        {product.collection}
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-[15px] font-medium text-pk-dark group-hover:text-pk-gold transition-colors">{product.name}</h3>
                        <span className="text-[13px] text-pk-muted block">
                          From ${product.price.toLocaleString('en-US', { minimumFractionDigits: 0 })}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 pt-1">
                        {product.colors.map((color, i) => (
                          <div 
                            key={i}
                            className="w-[12px] h-[12px] rounded-full border border-pk-border"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Load More */}
            {visibleCount < filteredProducts.length && (
              <div className="mt-24 flex justify-center">
                <Button onClick={() => setVisibleCount(prev => prev + 12)}>
                  Load more
                </Button>
              </div>
            )}

            {filteredProducts.length === 0 && (
              <div className="py-32 text-center space-y-4">
                <p className="text-pk-muted text-[15px]">No products found matching your filters.</p>
                <button 
                  onClick={clearAllFilters}
                  className="text-pk-gold underline underline-offset-4 text-[13px] font-medium uppercase tracking-[0.04em] hover:text-pk-dark transition-colors"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default ProductsPage;
