import React from 'react';
import { motion } from 'motion/react';
import Layout from '../components/Layout';
import PageHeader from '../components/PageHeader';
import ImagePlaceholder from '../components/ImagePlaceholder';

interface Variant {
  name: string;
  image?: string;
}

interface Collection {
  name: string;
  variants: Variant[];
  layout: string;
}

const FurniturePage: React.FC = () => {
  const collections: Collection[] = [
    {
      name: 'Mallorca',
      layout: 'grid-cols-1 md:grid-cols-2',
      variants: [
        { name: 'White', image: '/src/collection-image/mallorca-white.webp' },
        { name: 'Dolphin Gray', image: '/src/collection-image/mallorca-gray.webp' },
      ]
    },
    {
      name: 'Shady',
      layout: 'grid-cols-1 md:grid-cols-3',
      variants: [
        { name: 'White', image: '/src/collection-image/shady-white.webp' },
        { name: 'Gray', image: '/src/collection-image/shady-gray.webp' },
        { name: 'Neutral', image: '/src/collection-image/shady-natural.webp' },
      ]
    },
    {
      name: 'Franco',
      layout: 'custom-franco',
      variants: [
        { name: 'White', image: '/src/collection-image/franco-white.webp' },
        { name: 'Gray', image: '/src/collection-image/franco-gray.webp' },
        { name: 'Oak', image: '/src/collection-image/franco-oak.webp' },
        { name: 'Slim White', image: '/src/collection-image/franco-slim-white.webp' },
        { name: 'Slim Black', image: '/src/collection-image/franco-black.webp' },
        { name: 'Slim Oak', image: '/src/collection-image/franco-slim-oak.webp' },
      ]
    },
    {
      name: 'Irena',
      layout: 'custom-irena',
      variants: [
        { name: 'White', image: '/src/collection-image/irena-white.webp' },
        { name: 'Gray', image: '/src/collection-image/irena-gray.webp' },
        { name: 'Olive', image: '/src/collection-image/irena-olive.webp' },
        { name: 'Glossy White', image: '/src/collection-image/irena-glossy-white.webp' },
        { name: 'Woodgrains', image: '/src/collection-image/irena-woodgrains.webp' },
      ]
    },
    {
      name: 'Newport',
      layout: 'grid-cols-1 md:grid-cols-3',
      variants: [
        { name: 'Natural', image: '/src/collection-image/newport-oak.webp' },
        { name: 'Umbria Elm', image: '/src/collection-image/newport-umbria.webp' },
        { name: 'Shoreline', image: '/src/collection-image/newport-shoreline.webp' },
      ]
    },
    {
      name: 'Aspen',
      layout: 'grid-cols-1 md:grid-cols-3',
      variants: [
        { name: 'Stone Gray', image: '/src/collection-image/aspen-gray.webp' },
        { name: 'Emerald', image: '/src/collection-image/aspen-emerald.webp' },
        { name: 'Raven', image: '/src/collection-image/aspen-raven.webp' },
      ]
    }
  ];

  const VariantCard: React.FC<{ variant: Variant }> = ({ variant }) => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="space-y-4 group cursor-pointer"
    >
      <div className="relative aspect-[8/5] overflow-hidden bg-pk-beige">
        {variant.image ? (
          <img 
            src={variant.image} 
            alt={variant.name}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="absolute inset-0 bg-[#eeebe6]" />
        )}
        <ImagePlaceholder aspectRatio="aspect-full" className="opacity-10 mix-blend-overlay" />
      </div>
      <div className="flex justify-between items-center">
        <span className="text-[14px] font-medium text-pk-dark">{variant.name}</span>
        <span className="text-[20px] text-pk-gold transform translate-x-0 group-hover:translate-x-1 transition-transform">→</span>
      </div>
    </motion.div>
  );

  return (
    <Layout>
      <PageHeader 
        title="Collections" 
        breadcrumb={{ label: 'Collections', path: '/collections' }}
      />
      
      <main className="bg-white px-8 py-[72px]">
        <div className="max-w-7xl mx-auto space-y-24">
          {collections.map((collection) => (
            <section key={collection.name} className="space-y-8">
              <div className="space-y-4">
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-pk-gold">
                  {collection.name}
                </span>
                <hr className="border-t border-pk-border" />
              </div>

              {collection.layout === 'custom-franco' ? (
                <div className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {collection.variants.slice(0, 2).map(v => <VariantCard key={v.name} variant={v} />)}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                    {collection.variants.slice(2).map(v => <VariantCard key={v.name} variant={v} />)}
                  </div>
                </div>
              ) : collection.layout === 'custom-irena' ? (
                <div className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {collection.variants.slice(0, 2).map(v => <VariantCard key={v.name} variant={v} />)}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                    {collection.variants.slice(2).map(v => <VariantCard key={v.name} variant={v} />)}
                  </div>
                </div>
              ) : (
                <div className={`grid gap-8 ${collection.layout}`}>
                  {collection.variants.map(v => <VariantCard key={v.name} variant={v} />)}
                </div>
              )}
            </section>
          ))}
        </div>
      </main>
    </Layout>
  );
};

export default FurniturePage;
