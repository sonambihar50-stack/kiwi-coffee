/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { SearchProvider, useSearch } from './context/SearchContext';
import { AuthProvider } from './context/AuthContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { TopBar, Navbar, SubNavbar, Hero, FeatureCards, ProductCard, Footer, CartPage, AccountPage, LoginPage, SignupPage } from './components/CoffeeApp';
import { ChevronLeft, ChevronRight, Settings, ArrowRight, X, Facebook, Twitter, Instagram } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const homeProducts = [
  { id: 1, name: "Vanilla Bean Cream", price: 450, category: "coffee", description: "A decadent blend of cold brew coffee, real Madagascar vanilla, and a cloud of velvety cream.", image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 2, name: "Dark Forest Matcha", price: 550, category: "coffee", description: "Earthy ceremonial-grade matcha meets rich dark cocoa notes for a sophisticated treat.", image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 3, name: "House Signature", price: 950, category: "coffee", description: "Our award-winning medium roast. Smooth, nutty, and perfectly balanced for your morning ritual.", image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 4, name: "Caramel Velvet", price: 480, category: "coffee", description: "Espresso with steamed milk and a generous swirl of buttery caramel and a pinch of sea salt.", image: "https://images.unsplash.com/photo-1572330191240-577724144247?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 5, name: "Kiwi Roast Whole", price: 1850, category: "coffee", description: "1kg of our premium volcanic-soil whole beans. Bold, aromatic, and distinctly New Zealand.", image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 201, name: "Professional Burr Grinder", price: 12500, category: "equipment", description: "Precision ceramic burrs for perfectly uniform grounds across 40 grind settings.", image: "https://images.unsplash.com/photo-1580915411954-282cb1b0d780?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 202, name: "Gooseneck Electric Kettle", price: 8500, category: "equipment", description: "Variable temperature control with 1-degree precision for the perfect pour-over extraction.", image: "https://images.unsplash.com/photo-1594132225292-a03c3b57f38a?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 203, name: "Precision Coffee Scale", price: 3200, category: "equipment", description: "Accurate to 0.1g with built-in timer to master your brewing ratios every single time.", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 204, name: "AeroPress Clear", price: 4200, category: "equipment", description: "The cult favorite. Versatile, durable, and capable of making everything from espresso-style to cold brew.", image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 205, name: "Italian Moka Pot", price: 2800, category: "equipment", description: "Traditional stovetop espresso maker for a rich, heavy-bodied cup that honors coffee heritage.", image: "https://images.unsplash.com/photo-1544921604-2067ed769741?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 206, name: "Cold Brew Glass Carafe", price: 3500, category: "equipment", description: "Minimalist glass design with stainless steel filter for smooth, low-acid cold brew at home.", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 207, name: "Manual Lever Espresso", price: 45000, category: "equipment", description: "The ultimate tactile brewing experience. Complete control over pressure profiles for world-class shots.", image: "https://images.unsplash.com/photo-1512568434627-2f16ad3e3c76?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 208, name: "Brass Pour-Over Stand", price: 7200, category: "equipment", description: "Artisanal walnut and brass stand. Elevates the ritual of coffee making to a visual masterpiece.", image: "https://images.unsplash.com/photo-1444418776041-9c7e33cc5a9c?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 209, name: "Nano Milk Foamer", price: 4800, category: "equipment", description: "High-speed handheld frother capable of creating true cafe-quality microfoam for latte art.", image: "https://images.unsplash.com/photo-1553909489-eb462f1007e2?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 210, name: "Airtight Storage Cell", price: 2400, category: "equipment", description: "Vacuum-sealed ceramic canister with CO2 release valve to keep your beans at peak freshness.", image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 8, name: "Artisan Flat White", price: 350, category: "coffee", description: "The kiwi classic, perfected with a double shot and a thin layer of silky micro-foam.", image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 101, name: "Monsoon Malabar AA", price: 850, category: "coffee", description: "Classic Indian coffee with unique spicy notes and low acidity.", image: "https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 102, name: "Araku Valley Organic", price: 1100, category: "coffee", description: "Award-winning organic coffee from the Eastern Ghats of India.", image: "https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 103, name: "Chikmagalur Blend", price: 750, category: "coffee", description: "Traditional South Indian roast from the birthplace of Indian coffee.", image: "https://images.unsplash.com/photo-1498603646931-15cf4e803c73?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 104, name: "Nilgiri Highland", price: 920, category: "coffee", description: "Bright and citrusy beans grown in the misty Blue Mountains.", image: "https://images.unsplash.com/photo-1447933631515-946cc4a3793c?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 105, name: "Bababudangiri Estate", price: 880, category: "coffee", description: "Rich, chocolatey beans from the sacred birthplace of coffee in India.", image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 106, name: "Coorg Peaberry", price: 1050, category: "coffee", description: "Intense and rare peaberry beans with a vibrant acidity and sweet finish.", image: "https://images.unsplash.com/photo-1524350300060-394f9972390a?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 107, name: "Wayanad Robusta", price: 650, category: "coffee", description: "Strong, bold robusta with high caffeine and deep earthy tones.", image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 108, name: "Shevaroys Selection", price: 980, category: "coffee", description: "Subtle floral notes and a smooth body from the Yercaud hills.", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 109, name: "Manjarabad Roast", price: 820, category: "coffee", description: "Classic medium roast with nutty undertones and a clean finish.", image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 110, name: "Pulney Hills Gold", price: 1150, category: "coffee", description: "High-altitude beans with a unique fruity aroma and complex acidity.", image: "https://images.unsplash.com/photo-1506371331180-2647c23f663f?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 111, name: "Kolli Hills Special", price: 790, category: "coffee", description: "Earthy and spice-toned coffee from the Agathiar hills.", image: "https://images.unsplash.com/photo-1512568434627-2f16ad3e3c76?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 112, name: "Biligiris Organic", price: 1280, category: "coffee", description: "Prestige organic beans with a maple-syrup sweetness and spicy kick.", image: "https://images.unsplash.com/photo-1559496417-e7f25cb247f3?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 113, name: "Anamalais Estate", price: 940, category: "coffee", description: "Balanced coffee with medium body and notes of bittersweet chocolate.", image: "https://images.unsplash.com/photo-1521302080334-4bebac2763a6?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 114, name: "Travancore Peaberry", price: 1080, category: "coffee", description: "Exotic peaberry with a smooth, winey acidity and floral fragrance.", image: "https://images.unsplash.com/photo-1599394022918-6c274aa882c7?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 115, name: "Kodaikanal Cloud", price: 1120, category: "coffee", description: "Mist-grown beans with a delicate sweetness and citrus brightness.", image: "https://images.unsplash.com/photo-1582722872445-41DC50bfce30?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 116, name: "Yercaud Estate", price: 860, category: "coffee", description: "Classic South Indian coffee with a well-rounded flavor profile.", image: "https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 117, name: "Malabar Monsoon Gold", price: 1350, category: "coffee", description: "Extra-aged monsoon malabar for an incredibly low-acid, heavy-bodied cup.", image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 118, name: "Araku Premium", price: 1450, category: "coffee", description: "Special selection from the highest peaks of Araku Valley.", image: "https://images.unsplash.com/photo-1444418776041-9c7e33cc5a9c?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 119, name: "Chikmagalur Reserve", price: 1200, category: "coffee", description: "Limited edition dark roast with intense cocoa and spice notes.", image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=400&h=400" },
];

import { useLocation } from 'react-router-dom';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function CategoryPage({ category }: { category: string }) {
  const [products, setProducts] = useState(homeProducts);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;
  const { searchQuery } = useSearch();
  const { t } = useLanguage();

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error("API fetch failed, using fallback", err));
  }, []);

  // Filter products based on category and search query
  const filteredProducts = products.filter(p => 
    (p.category === category || category === 'all') &&
    (p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.description?.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // Pagination logic
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  // Reset to first page when category or search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [category, searchQuery]);

  const handlePrevPage = () => {
    setCurrentPage(prev => Math.max(prev - 1, 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNextPage = () => {
    setCurrentPage(prev => Math.min(prev + 1, totalPages));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <div className="mb-12 border-b pb-8">
        <h2 className="text-4xl font-bold uppercase tracking-tight text-gray-900 italic serif mb-2">
          {t(category)} {t('selection')}
        </h2>
        <p className="text-zinc-500 font-medium">Discover our hand-picked range of {t(category)} products.</p>
      </div>
      
      {paginatedProducts.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {paginatedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="mt-20 flex justify-center items-center gap-8">
              <button 
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                className="flex items-center gap-2 px-6 py-3 rounded-full border border-zinc-200 text-xs font-black uppercase tracking-widest transition-all hover:bg-zinc-50 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={16} /> Previous
              </button>
              
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Page</span>
                <span className="w-10 h-10 bg-amber-900 text-white rounded-full flex items-center justify-center font-bold text-sm shadow-lg">{currentPage}</span>
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">of {totalPages}</span>
              </div>

              <button 
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                className="flex items-center gap-2 px-6 py-3 rounded-full border border-zinc-200 text-xs font-black uppercase tracking-widest transition-all hover:bg-zinc-50 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Next <ChevronRight size={16} />
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-20 text-gray-500">
          <p className="text-lg">No products found for this selection.</p>
        </div>
      )}
    </div>
  );
}

function AboutUs() {
  const { t } = useLanguage();
  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <h2 className="text-5xl font-black italic serif mb-12 tracking-tight text-zinc-900">{t('about')}</h2>
      
      <div className="prose prose-zinc lg:prose-xl text-zinc-600 space-y-12">
        <section className="space-y-6">
          <p className="text-xl leading-relaxed first-letter:text-7xl first-letter:font-black first-letter:mr-3 first-letter:float-left first-letter:text-amber-900">
            Kiwi Coffee Lab started with a simple obsession: finding the perfect bean. From the volcanic soils of Guatemala to the high-altitude estates of Ethiopia, we go to the ends of the earth to bring you flavors you've never tasted before.
          </p>
          <p>
            Our journey began in a small garage in Auckland, where a group of baristas and bio-chemists decided that coffee deserved more than just a quick roast. We wanted to understand the molecular impact of temperature profiles, the soil chemistry's influence on acidity, and the human connection that transforms a simple drink into a morning ritual.
          </p>
        </section>

        <section className="relative group overflow-hidden rounded-3xl shadow-2xl my-20">
          <img 
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1200" 
            className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
            alt="Our Roastery"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-12">
            <p className="text-white font-bold italic serif text-2xl">"Every bean tells a story of the land it came from."</p>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-zinc-900 italic serif">The Lab Philosophy</h3>
            <p>
              Our lab in Auckland isn't just a roastery; it's a playground for experiments in extraction, roasting curves, and sensory experiences. Every batch is treated like a scientific study, ensuring that every cup you brew is a masterpiece.
            </p>
            <p>
              We use state-of-the-art Loring smart roasters that reduce carbon emissions by 80% while providing unparalleled control over the heat transfer, resulting in coffee that is cleaner, brighter, and more consistent than traditional methods.
            </p>
          </div>
          <div className="bg-zinc-50 p-8 rounded-3xl border border-zinc-100 italic space-y-4">
            <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-900 mb-4">
              <Settings size={24} />
            </div>
            <p className="font-bold text-zinc-900">"We don't believe in medium or dark roasts. We believe in finding the exact point where a bean's unique character shines brightest."</p>
            <p className="text-sm text-zinc-500">— Chief Roaster, Kiwi Coffee Lab</p>
          </div>
        </section>

        <section className="space-y-8 pt-12 border-t">
          <h3 className="text-3xl font-bold text-zinc-900 italic serif">Traceability & Direct Trade</h3>
          <p>
            We believe great coffee shouldn't cost the earth. That's why we work directly with farmers, paying above fair-trade prices to ensure that the people who grow our coffee can thrive as much as we do.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div className="p-6 bg-white border rounded-2xl shadow-sm">
              <p className="text-3xl font-black text-amber-900 mb-2">100%</p>
              <p className="text-[10px] uppercase font-bold tracking-widest text-zinc-500">Traceable Beans</p>
            </div>
            <div className="p-6 bg-white border rounded-2xl shadow-sm">
              <p className="text-3xl font-black text-amber-900 mb-2">2.5x</p>
              <p className="text-[10px] uppercase font-bold tracking-widest text-zinc-500">Fair Trade Premium</p>
            </div>
            <div className="p-6 bg-white border rounded-2xl shadow-sm">
              <p className="text-3xl font-black text-amber-900 mb-2">Shade</p>
              <p className="text-[10px] uppercase font-bold tracking-widest text-zinc-500">Grown Harvests</p>
            </div>
          </div>
          <p>
            Our partnerships extend beyond just buying beans. We invest in education, healthcare, and water infrastructure PROJECTS in the communities that support us. When you drink Kiwi Coffee, you're becoming part of a global ecosystem of care and quality.
          </p>
        </section>
      </div>

      <div className="mt-24 pt-16 border-t flex flex-col items-center gap-8">
        <h3 className="text-2xl font-bold italic serif">Want to experience the lab?</h3>
        <Link 
          to="/story" 
          className="inline-flex items-center gap-3 bg-zinc-900 text-white px-10 py-4 font-black uppercase text-xs tracking-[0.2em] hover:bg-amber-900 transition-all shadow-xl rounded-full group"
        >
          Read the Full Story <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}

function CoffeeStory() {
  return (
    <div className="bg-zinc-50 min-h-screen">
      <div className="relative h-[70vh] overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=2000" 
          className="w-full h-full object-cover"
          alt="Coffee Origin"
        />
        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-white px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-9xl font-black italic serif mb-6 tracking-tighter"
          >
            The Legend
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl max-w-2xl font-medium tracking-[0.3em] uppercase opacity-80"
          >
            From Ancient Ethiopia to the Hills of India
          </motion.p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-24 bg-white -mt-32 relative z-10 shadow-2xl rounded-t-[4rem]">
        <div className="max-w-3xl mx-auto prose prose-zinc lg:prose-xl space-y-16">
          <section>
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-amber-700 block mb-4">Origins</span>
            <h2 className="text-4xl font-black uppercase tracking-tighter text-zinc-900 mb-8 italic serif">The Ethiopian Spark</h2>
            <p className="text-zinc-600 leading-relaxed first-letter:text-7xl first-letter:font-black first-letter:mr-3 first-letter:float-left first-letter:text-amber-900">
              Legend has it that coffee was discovered by a goat herder named Kaldi in the Ethiopian plateau. He noticed his goats became so energetic after eating berries from a certain tree that they didn't want to sleep at night. He shared his discovery with local monks who initially threw the "sacred berries" into the fire, only to find the aroma irresistible.
            </p>
            <p className="text-zinc-600 leading-relaxed">
              This "magical cherry" traveled from Ethiopia to the Arab world, where it became a cornerstone of culture, trade, and intellectual discourse.
            </p>
          </section>

          <section className="bg-amber-50 p-12 rounded-[3rem] border border-amber-100 shadow-inner">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-amber-900 block mb-4 italic">The Secret Mission</span>
            <h2 className="text-4xl font-black uppercase tracking-tighter text-amber-950 mb-8 italic serif">The Seven Seeds of Baba Budan</h2>
            <p className="text-amber-900/80 leading-relaxed mb-8">
              The story of coffee in India is one of spiritual rebellion and devotion. In the 17th century, a Sufi saint named <strong>Baba Budan</strong> went on a pilgrimage to Mecca. At the time, the Arab world strictly guarded its coffee production, exporting only roasted beans to prevent others from growing the plant.
            </p>
            <div className="bg-white/50 border-l-4 border-amber-600 p-8 rounded-r-2xl mb-8">
              <p className="text-amber-950 leading-relaxed font-bold italic text-lg m-0">
                "Driven by a vision to bring this gift to his homeland, Baba Budan smuggled seven fertile coffee seeds strapped to his chest, bypassing the watchful eyes of the port authorities at Mocha."
              </p>
            </div>
            <p className="text-amber-900/80 leading-relaxed">
              He planted these seeds in the <strong>Chandragiri Hills</strong> of Chikmagalur, Karnataka. Those seven seeds birthed an entire industry, making India one of the few places in the world where coffee is grown in the shade of lush forests alongside spices like cardamom and pepper.
            </p>
          </section>

          <section>
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-amber-700 block mb-4">Legacy</span>
            <h2 className="text-4xl font-black uppercase tracking-tighter text-zinc-900 mb-8 italic serif">The Value it Holds in India</h2>
            <p className="text-zinc-600 leading-relaxed">
              In India, coffee is more than a beverage; it is a ritual of hospitality. From the iconic "Filter Kaapi" of South India—served in brass tumblers and frothed with a rhythmic pouring technique—to the high-altitude artisan farms of the Nilgiris and Araku Valley, coffee is woven into the social fabric.
            </p>
            <div className="grid grid-cols-2 gap-8 my-12">
               <div className="space-y-2">
                 <h4 className="font-black uppercase text-xs tracking-widest text-zinc-900">Cultural Ritual</h4>
                 <p className="text-sm text-zinc-500">The decoction method used in Indian households produces a heavy-bodied cup that defines South Indian mornings.</p>
               </div>
               <div className="space-y-2">
                 <h4 className="font-black uppercase text-xs tracking-widest text-zinc-900">Eco-System</h4>
                 <p className="text-sm text-zinc-500">Indian coffee is almost entirely shade-grown, preserving biodiversity and resulting in a cleaner, smoother finish.</p>
               </div>
            </div>
            <p className="text-zinc-600 leading-relaxed">
              Today, Indian coffee is celebrated globally for its unique "monsooning" process and its balanced, spice-tinged flavor profile. At Kiwi Coffee Lab, we honor this heritage by sourcing the finest shade-grown beans directly from Indian estates, ensuring that the legacy of Baba Budan lives on in every cup.
            </p>
          </section>

          <div className="flex justify-center pt-16 border-t">
            <Link to="/coffee" className="bg-amber-900 text-white px-12 py-5 font-black uppercase text-xs tracking-[0.4em] hover:bg-black transition-all rounded-full shadow-2xl hover:scale-105 duration-300">
              Explorer Our Indian Collection
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

const KnowledgeModal: React.FC<{ article: any; isOpen: boolean; onClose: () => void }> = ({ article, isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && article && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
            onClick={onClose}
          />
          <motion.div 
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="relative bg-white w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
          >
            <div className="w-full md:w-1/2 relative h-64 md:h-auto">
              <img src={article.img} className="absolute inset-0 w-full h-full object-cover" alt={article.title} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent md:hidden" />
            </div>
            
            <div className="w-full md:w-1/2 flex flex-col p-8 sm:p-12 overflow-y-auto custom-scrollbar">
              <button 
                onClick={onClose} 
                className="absolute top-6 right-6 p-2 bg-white/20 backdrop-blur-lg hover:bg-white/40 rounded-full transition-colors md:bg-zinc-100 md:hover:bg-zinc-200 text-zinc-900 z-10"
              >
                <X size={20} />
              </button>
              
              <div className="mb-6">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-amber-700 bg-amber-50 px-3 py-1 rounded-full">{article.category || 'Brewing Guide'}</span>
                <h3 className="text-4xl font-black italic serif text-zinc-900 mt-4 leading-tight">{article.title}</h3>
                <p className="text-zinc-400 text-[10px] font-bold uppercase tracking-widest mt-2">{article.author || 'By Kiwi Coffee Lab'} • 5 Min Read</p>
              </div>

              <div className="space-y-6 text-zinc-600 leading-relaxed text-sm">
                <p className="font-bold text-zinc-900 border-l-4 border-amber-900 pl-4 py-2 italic">
                  {article.desc}
                </p>
                <p>
                  At Kiwi Coffee Lab, we believe that every bean tells a story, and the way you brew it is the final chapter. Mastering your morning ritual starts with understanding the variables that define extraction.
                </p>
                <h4 className="font-black text-zinc-900 uppercase tracking-wider text-xs">The Fundamentals</h4>
                <p>
                  Whether you prefer the crisp acidity of a pour-over or the heavy body of a French press, consistency is key. We recommend using a scale to measure your coffee-to-water ratio (1:16 is a great starting point) and filtered water heated to approximately 94°C.
                </p>
                <p>
                  The journey from farm to cup is long and complex. Our goal is to provide you with the knowledge to honor that journey in your own kitchen. Stay curious, brew often, and never settle for a mediocre cup.
                </p>
              </div>
              
              <div className="mt-12 pt-8 border-t border-zinc-100 flex items-center justify-between">
                <div className="flex gap-4">
                   <Facebook size={18} className="text-zinc-300 hover:text-zinc-900 cursor-pointer transition-colors" />
                   <Twitter size={18} className="text-zinc-300 hover:text-zinc-900 cursor-pointer transition-colors" />
                   <Instagram size={18} className="text-zinc-300 hover:text-zinc-900 cursor-pointer transition-colors" />
                </div>
                <button className="text-[10px] font-black uppercase tracking-widest text-amber-900 flex items-center gap-2 hover:gap-4 transition-all">
                  Next Article <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

function Knowledge() {
  const { t } = useLanguage();
  const [selectedArticle, setSelectedArticle] = useState<any>(null);

  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <h2 className="text-4xl font-bold italic serif mb-12">{t('knowledge')}</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { title: "The Art of the Pour Over", desc: "Learn how to master the V60 glass dripper for a clean, vibrant cup.", img: "https://images.unsplash.com/photo-1444418776041-9c7e33cc5a9c?auto=format&fit=crop&q=80&w=400&h=300" },
          { title: "Understanding Roast Levels", desc: "From light to dark, find out how roasting affects the flavor profile.", img: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=400&h=300" },
          { title: "The Science of Grinding", desc: "Why grind size is the most important variable in your brewing process.", img: "https://images.unsplash.com/photo-1580915411954-282cb1b0d780?auto=format&fit=crop&q=80&w=400&h=300" }
        ].map((article, i) => (
          <motion.div 
            key={i} 
            whileHover={{ y: -10 }}
            className="group cursor-pointer"
            onClick={() => setSelectedArticle(article)}
          >
            <div className="overflow-hidden rounded-lg mb-4 shadow-sm group-hover:shadow-xl transition-all duration-500">
              <img src={article.img} className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700" />
            </div>
            <h3 className="text-xl font-bold mb-2 group-hover:text-amber-700 transition-colors uppercase tracking-tight">{article.title}</h3>
            <p className="text-zinc-500 text-sm leading-relaxed mb-4">{article.desc}</p>
            <div className="flex items-center gap-2 text-amber-700 text-[10px] font-black uppercase tracking-widest group-hover:gap-4 transition-all">
              {t('read_more')} <ArrowRight size={14} />
            </div>
          </motion.div>
        ))}
      </div>

      <KnowledgeModal 
        article={selectedArticle} 
        isOpen={!!selectedArticle} 
        onClose={() => setSelectedArticle(null)} 
      />
    </div>
  );
}

function AdminPanel() {
  const [products, setProducts] = useState(homeProducts);

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error("API fetch failed", err));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-900 uppercase">Dashboard</h2>
        <div className="flex gap-4">
           <div className="bg-zinc-100 p-3 rounded-lg">
             <p className="text-[10px] uppercase font-bold text-zinc-500">Total Products</p>
             <p className="text-xl font-bold">{products.length}</p>
           </div>
           <div className="bg-zinc-100 p-3 rounded-lg">
             <p className="text-[10px] uppercase font-bold text-zinc-500">Active Orders</p>
             <p className="text-xl font-bold text-amber-700">12</p>
           </div>
        </div>
      </div>
      
      <div className="bg-white border rounded-lg overflow-hidden shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-zinc-50 border-b text-zinc-500 font-bold uppercase text-[10px]">
            <tr>
              <th className="px-6 py-4">ID</th>
              <th className="px-6 py-4">Product Name</th>
              <th className="px-6 py-4 text-right">Price</th>
              <th className="px-6 py-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-zinc-50 transition-colors">
                <td className="px-6 py-4 font-mono text-zinc-400">#{p.id.toString().padStart(3, '0')}</td>
                <td className="px-6 py-4">
                   <div className="flex items-center gap-3">
                      <img src={p.image} className="w-8 h-8 rounded object-cover" />
                      <span className="font-medium text-zinc-900">{p.name}</span>
                   </div>
                </td>
                <td className="px-6 py-4 text-right font-bold text-amber-900">₹ {p.price}</td>
                <td className="px-6 py-4 text-center">
                  <button className="text-zinc-400 hover:text-amber-700 transition-colors px-2 underline font-bold">Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Home() {
  const [products, setProducts] = useState(homeProducts);
  const { searchQuery } = useSearch();
  const { t } = useLanguage();

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error("API fetch failed, using fallback", err));
  }, []);

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <Hero />
      <FeatureCards />
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex justify-between items-center mb-12 border-b pb-4">
          <h2 className="text-2xl font-bold uppercase tracking-tight text-gray-800">
            {searchQuery ? `Search Results for "${searchQuery}"` : t('featured')}
          </h2>
          <Link to="/coffee" className="text-xs font-black uppercase tracking-widest text-zinc-400 hover:text-amber-700 transition-colors flex items-center gap-2">
            {t('view_all')} <ChevronRight size={14} />
          </Link>
        </div>
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {filteredProducts.slice(0, 8).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-500">
            <p className="text-lg">No products found matching your search.</p>
          </div>
        )}
      </section>
      <div className="bg-amber-50 py-8 text-center border-y">
         <Link to="/admin" className="flex items-center justify-center gap-2 text-amber-900 font-bold hover:underline">
           <Settings size={16} />
           Store Management (Admin Only)
         </Link>
      </div>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <SearchProvider>
          <WishlistProvider>
            <CartProvider>
            <Router>
              <ScrollToTop />
              <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-amber-100 italic-serif-support">
                <TopBar />
                <Navbar />
                <SubNavbar />
                <main>
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/coffee" element={<CategoryPage category="coffee" />} />
                    <Route path="/equipment" element={<CategoryPage category="equipment" />} />
                    <Route path="/knowledge" element={<Knowledge />} />
                    <Route path="/about" element={<AboutUs />} />
                    <Route path="/story" element={<CoffeeStory />} />
                    <Route path="/cart" element={<CartPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/signup" element={<SignupPage />} />
                    <Route path="/account" element={<AccountPage />} />
                    <Route path="/admin" element={<AdminPanel />} />
                  </Routes>
                </main>
                <Footer />
              </div>
            </Router>
          </CartProvider>
        </WishlistProvider>
      </SearchProvider>
    </LanguageProvider>
    </AuthProvider>
  );
}

