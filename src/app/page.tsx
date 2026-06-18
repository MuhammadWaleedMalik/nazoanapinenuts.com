"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { FaChevronLeft, FaChevronRight, FaStar, FaShoppingCart, FaEye, FaHeart, FaRegHeart } from "react-icons/fa";

// ============================================================================
// COLOR CONSTANT
// ============================================================================
const PRIMARY_COLOR = "#2E7D32";
const SECONDARY_COLOR = "#1B5E20";
const ACCENT_COLOR = "#FFC107";
const BG_LIGHT = "#F8F9FA";
const TEXT_DARK = "#212529";
const TEXT_GRAY = "#6C757D";
const SALE_COLOR = "#DC3545";

// ============================================================================
// CENTRALIZED IMAGE ARRAY - All images come from this single array
// ============================================================================
const imagesArray = {
  // Slider Images
  slider1: "https://asanshop.eu/images/abt__ut2/banners/all/10/Untitled__3_.jpeg",
  slider2: "https://asanshop.eu/images/abt__ut2/banners/all/10/for-banner.jpg",
  slider3: "https://asanshop.eu/images/abt__ut2/banners/all/11/spices-banner-7.jpeg",

  // Category Images (Page 2 - 4 divs)
  categorySpices: "https://asanshop.eu/images/abt__ut2/banners/all/10/Pistachio-kernel-website-photos-3-Adbul-Wahidi_Kernel__1_-removebg-preview_iqqd-2p.png",
  categoryHerbs: "https://asanshop.eu/images/abt__ut2/banners/all/10/shilajit-1.jpeg",
  categoryNuts: "https://asanshop.eu/images/abt__ut2/banners/all/10/91382-removebg-preview_2101-wn.png",
  categoryTea: "https://asanshop.eu/images/abt__ut2/banners/all/10/Untitled__8_-removebg-preview__1_.png",

  // Product Images - On Sale Section
  productGreenChili: "https://asanshop.eu/images/thumbnails/480/580/detailed/11/ChatGPT_Image_Dec_6,_2025,_02_36_14_PM.png",
  productAjwain: "https://asanshop.eu/images/thumbnails/480/580/detailed/11/website-spices-6_4mli-i8.jpeg",
  productBlackCumin: "https://asanshop.eu/images/thumbnails/480/580/detailed/11/website-spices-2.jpeg",
  productGarlicPowder: "https://asanshop.eu/images/thumbnails/480/580/detailed/11/website-spices-6_akoi-v2.jpeg",
  productSesameSeeds: "https://asanshop.eu/images/thumbnails/480/580/detailed/11/sesame_seeds-2.jpeg",
  productSchwarzerCumin: "https://asanshop.eu/images/thumbnails/480/580/detailed/11/sesame_seeds-4.jpeg",
  productCardamom: "https://asanshop.eu/images/thumbnails/480/580/detailed/11/Cumin-Seed-Black-3.jpeg",
  productCrackedAlmonds800: "https://asanshop.eu/images/thumbnails/480/580/detailed/11/IMG_1406.jpeg",
  productCrackedAlmonds400: "https://asanshop.eu/images/thumbnails/480/580/detailed/11/Untitled-79.jpeg",
  productSalantyMana: "https://asanshop.eu/images/thumbnails/480/580/detailed/11/Untitled-78.jpeg",
  productBlackSeeds: "https://asanshop.eu/images/thumbnails/480/580/detailed/11/Untitled-72.jpeg",
  productPsyllium: "https://asanshop.eu/images/thumbnails/480/580/detailed/11/Untitled-69.jpeg",
  productAniseeds: "https://asanshop.eu/images/thumbnails/480/580/detailed/11/Untitled-65.jpeg",
  productCorianderPowder: "https://asanshop.eu/images/thumbnails/480/580/detailed/11/Untitled-3.png",
  productTapalTea: "https://asanshop.eu/images/thumbnails/480/580/detailed/11/Untitled-10.png",
  productCustardPowder: "https://asanshop.eu/images/thumbnails/480/580/detailed/11/Untitled-14.png",
  productRoohAfza: "https://asanshop.eu/images/thumbnails/480/580/detailed/11/Untitled-16.png",
  productCoconutDried: "https://asanshop.eu/images/thumbnails/400/400/detailed/10/red-pallavi-raisin-website-photos-4-Adbul-Wahidi_Kernel.png",
  productCorianderSeeds: "https://asanshop.eu/images/thumbnails/400/400/detailed/11/WhatsApp_Image_2024-06-07_at_14.52.08_7fbb13ec.jpg",
  productNidoMilk: "https://asanshop.eu/images/thumbnails/400/400/detailed/11/blue-pray-mat.jpg",
  productTurmericPowder: "https://asanshop.eu/images/thumbnails/400/400/detailed/11/red-pray-mat.jpg",
  productUkraineHoney: "https://asanshop.eu/images/thumbnails/400/400/detailed/10/Dried-Plum-Box-website-products-1-Adbul-Wahidi_Kernel.jpeg",
  productMustardOil: "https://asanshop.eu/images/thumbnails/480/580/detailed/11/Untitled-66__1_.jpeg",
  productJoharJoshand: "https://asanshop.eu/images/thumbnails/480/580/detailed/10/Black-mulberry-website-photos-5-Adbul-Wahidi_Kernel.png",
  productKingdomDate: "https://asanshop.eu/images/thumbnails/480/580/detailed/10/Gerdak-Green-Raisin-website-Photos-1-Adbul-Wahidi_Kernel.jpeg",
  productSoftShellAlmonds800: "https://asanshop.eu/images/thumbnails/480/580/detailed/10/Dried_Apricots__Seed_Bari__New.jpg",
  productSoftShellAlmonds400: "https://asanshop.eu/images/thumbnails/400/400/detailed/10/Dried-Plum-Box-website-products-2-Adbul-Wahidi_Kernel.jpeg",
  productGoldenChickpeas: "https://asanshop.eu/images/thumbnails/400/400/detailed/10/Pine-nuts-2_edsa-gj.jpeg",
  productOnab: "https://asanshop.eu/images/thumbnails/480/580/detailed/11/sesame_seeds-3.jpeg",
  productSesameCake: "https://asanshop.eu/images/thumbnails/480/580/detailed/10/Apricot-seeds-website-photos-1-Adbul-Wahidi_Kernel_189k-y5.png",
  productDriedFigs: "https://asanshop.eu/images/thumbnails/480/580/detailed/10/Gerdak-Raisin-website-products-3-Adbul-Wahidi_Kernel.jpeg",
  productBlackPineNuts: "https://asanshop.eu/images/thumbnails/480/580/detailed/10/Chick-Peas-Afghani-website-products-2-Adbul-Wahidi_Kernel.jpeg",
  productShilajit: "https://asanshop.eu/images/thumbnails/480/580/detailed/11/sesame_seeds-2.jpeg",
  productIraniSweets: "https://asanshop.eu/images/thumbnails/480/580/detailed/10/Apricot-seeds-website-photos-1-Adbul-Wahidi_Kernel_nfo4-92.png",
  productAfghaniSweet: "https://asanshop.eu/images/thumbnails/480/580/detailed/11/website-spices-6_r4ex-2b.jpeg",

  // Best Sells Section Products
  productFigPowder: "https://asanshop.eu/images/thumbnails/480/580/detailed/11/website-spices-6_r4ex-2b.jpeg",
  productBlackMulberry: "https://asanshop.eu/images/thumbnails/480/580/detailed/10/black-raisin-website-images-1-image-1.png",
  productOleaster: "https://asanshop.eu/images/thumbnails/480/580/detailed/11/Untitled-39.png",
  productApricotOasis: "https://asanshop.eu/images/thumbnails/480/580/detailed/10/Apricot-Seedless-website-products-1-Adbul-Wahidi_Kernel_r0p2-p1.jpeg",
  productAsanRice: "https://asanshop.eu/images/thumbnails/480/580/detailed/10/Pine-Nuts-Afghani-website-products-1-Adbul-Wahidi_Kernel.jpeg",

  // Full Width Images (Page 4 & 5)
  fullWidth1: "/1.png",
  fullWidth2: "/2.png",
};

// ============================================================================
// PAGE 1: SLIDER DATA
// ============================================================================
const sliderData = [
  { id: 1, imageKey: "slider1", alt: "Fresh Spices", title: "Premium Quality Spices", subtitle: "Direct from Afghanistan" },
  { id: 2, imageKey: "slider2", alt: "Organic Products", title: "100% Natural & Organic", subtitle: "Healthy Living Starts Here" },
  { id: 3, imageKey: "slider3", alt: "Herbs Collection", title: "Traditional Herbs", subtitle: "Authentic Afghan Flavors" },
];

// ============================================================================
// PAGE 2: CATEGORY CARDS (4 divs in one row)
// ============================================================================
const categoryData = [
  { id: 1, name: "Spices", imageKey: "categorySpices", link: "/category/spices" },
  { id: 2, name: "Herbs", imageKey: "categoryHerbs", link: "/category/herbs" },
  { id: 3, name: "Nuts & Seeds", imageKey: "categoryNuts", link: "/category/nuts" },
  { id: 4, name: "Tea & Beverages", imageKey: "categoryTea", link: "/category/tea" },
];

// ============================================================================
// PAGE 3: ON SALE PRODUCTS (5 per row, multiple rows)
// ============================================================================
const onSaleProducts = [
  { id: 1, name: "Spiced Green Chili 200g", description: "Premium quality green chili", originalPrice: 549, salePrice: 490, discount: 11, imageKey: "productGreenChili", stock: 36, rating: 0 },
  { id: 2, name: "Premium Carom Seeds (Ajwain) – 200g", description: "100% Natural carom seeds", originalPrice: 599, salePrice: 489, discount: 18, imageKey: "productAjwain", stock: 36, rating: 0 },
  { id: 3, name: "Helmandi Black Cumin 200g", description: "Premium black cumin seeds", originalPrice: 749, salePrice: 590, discount: 21, imageKey: "productBlackCumin", stock: 36, rating: 0 },
  { id: 4, name: "Garlic Powder ASAN | 300g", description: "Pure garlic powder", originalPrice: 689, salePrice: 599, discount: 13, imageKey: "productGarlicPowder", stock: 36, rating: 0 },
  { id: 5, name: "ASAN Premium Sesame Seeds 250g", description: "100% Natural, Unroasted, Pure", originalPrice: 599, salePrice: 549, discount: 8, imageKey: "productSesameSeeds", stock: 20, rating: 0 },
  { id: 6, name: "Nature's Best Schwarzer Helmandi Cumin", description: "Premium cumin seeds", originalPrice: 799, salePrice: 599, discount: 25, imageKey: "productSchwarzerCumin", stock: 30, rating: 0 },
  { id: 7, name: "Cardamom 50 gram", description: "Premium green cardamom", originalPrice: 649, salePrice: 549, discount: 15, imageKey: "productCardamom", stock: 0, rating: 0, outOfStock: true },
  { id: 8, name: "Cracked Shell Almonds Salted 800 gram", description: "Salted cracked almonds", originalPrice: 1590, salePrice: 1490, discount: 6, imageKey: "productCrackedAlmonds800", stock: 16, rating: 0 },
  { id: 9, name: "Cracked Shell Almonds Salted 400 gram", description: "Salted cracked almonds", originalPrice: 899, salePrice: 749, discount: 17, imageKey: "productCrackedAlmonds400", stock: 15, rating: 0 },
  { id: 10, name: "Salanty Tasty Mana", description: "Delicious snack", originalPrice: 200, salePrice: 149, discount: 26, imageKey: "productSalantyMana", stock: 0, rating: 0, outOfStock: true },
  { id: 11, name: "Black Seeds Afghani 250gr", description: "Pure black seeds", originalPrice: 799, salePrice: 649, discount: 19, imageKey: "productBlackSeeds", stock: 10, rating: 0 },
  { id: 12, name: "Psyliym | Sparza Afghani 250 gram", description: "Premium psyllium husk", originalPrice: 799, salePrice: 699, discount: 13, imageKey: "productPsyllium", stock: 10, rating: 0 },
  { id: 13, name: "Premium Afghan Aniseeds (Badyan) – 400g", description: "Pure aniseeds", originalPrice: 700, salePrice: 590, discount: 16, imageKey: "productAniseeds", stock: 9, rating: 0 },
  { id: 14, name: "Afghani Coriander Powder (250g)", description: "Pure coriander powder", originalPrice: 599, salePrice: 399, discount: 33, imageKey: "productCorianderPowder", stock: 16, rating: 0 },
  { id: 15, name: "Tapal Family Mixture Tea", description: "Premium tea blend", originalPrice: 999, salePrice: 829, discount: 17, imageKey: "productTapalTea", stock: 4, rating: 0 },
  { id: 16, name: "WeikField Custard Powder Mango", description: "Mango custard powder", originalPrice: 499, salePrice: 349, discount: 30, imageKey: "productCustardPowder", stock: 3, rating: 0 },
  { id: 17, name: "Rooh Afza", description: "Refreshing drink syrup", originalPrice: 699, salePrice: 549, discount: 21, imageKey: "productRoohAfza", stock: 4, rating: 0 },
  { id: 18, name: "Coconut Dried Half 250 gram", description: "Dried coconut", originalPrice: 499, salePrice: 399, discount: 20, imageKey: "productCoconutDried", stock: 5, rating: 0 },
  { id: 19, name: "Afghani Coriander Seeds 400 gram", description: "Pure coriander seeds", originalPrice: 599, salePrice: 499, discount: 17, imageKey: "productCorianderSeeds", stock: 19, rating: 0 },
  { id: 20, name: "Nido Milk Powder 400 gram", description: "Premium milk powder", originalPrice: 959, salePrice: 799, discount: 17, imageKey: "productNidoMilk", stock: 6, rating: 0 },
  { id: 21, name: "Afghani Turmeric Powder 250 gram", description: "Pure turmeric powder", originalPrice: 599, salePrice: 399, discount: 33, imageKey: "productTurmericPowder", stock: 6, rating: 0 },
  { id: 22, name: "Pure Ukraine Honey 1kg", description: "100% pure honey", originalPrice: 1999, salePrice: 1799, discount: 10, imageKey: "productUkraineHoney", stock: 3, rating: 0 },
  { id: 23, name: "Pure Mustard Oil 250 ml", description: "Cold pressed mustard oil", originalPrice: 449, salePrice: 349, discount: 22, imageKey: "productMustardOil", stock: 4, rating: 0 },
  { id: 24, name: "Johar Joshand 25 Pieces", description: "Traditional sweets", originalPrice: 1249, salePrice: 949, discount: 24, imageKey: "productJoharJoshand", stock: 9, rating: 0 },
  { id: 25, name: "Kingdom Date Premium & Fresh UAE 500 gram", description: "Premium fresh dates", originalPrice: 999, salePrice: 849, discount: 15, imageKey: "productKingdomDate", stock: 10, rating: 0 },
  { id: 26, name: "Soft Shell Cracked Almond 800 gram", description: "Soft shell almonds", originalPrice: 1499, salePrice: 1299, discount: 13, imageKey: "productSoftShellAlmonds800", stock: 18, rating: 0 },
  { id: 27, name: "Soft Shell Cracked Almond 400 gram", description: "Soft shell almonds", originalPrice: 749, salePrice: 699, discount: 7, imageKey: "productSoftShellAlmonds400", stock: 18, rating: 0 },
  { id: 28, name: "Golden ChickPeas Sour 400 gram", description: "Sour chickpeas", originalPrice: 499, salePrice: 349, discount: 30, imageKey: "productGoldenChickpeas", stock: 0, rating: 0, outOfStock: true },
  { id: 29, name: "Onab 400 gram", description: "Traditional snack", originalPrice: 549, salePrice: 479, discount: 13, imageKey: "productOnab", stock: 18, rating: 0 },
  { id: 30, name: "Original Sesame Cake 400 gram", description: "Pure sesame cake", originalPrice: 559, salePrice: 459, discount: 18, imageKey: "productSesameCake", stock: 100, rating: 0 },
  { id: 31, name: "Afghan Dried Figs – 500g", description: "Premium sun-dried figs", originalPrice: 949, salePrice: 749, discount: 21, imageKey: "productDriedFigs", stock: 95, rating: 0 },
  { id: 32, name: "Black Pine Nuts 200 gram", description: "Premium pine nuts", originalPrice: 1299, salePrice: 890, discount: 31, imageKey: "productBlackPineNuts", stock: 16, rating: 0 },
  { id: 33, name: "Shilajit 100% Pure | From Afghanistan 30 gram", description: "Pure Shilajit from Badakhshan", originalPrice: 2199, salePrice: 1499, discount: 32, imageKey: "productShilajit", stock: 1999, rating: 5, reviews: 1 },
  { id: 34, name: "Irani Sweets Nakhodchi 400 gram", description: "Traditional Iranian sweets", originalPrice: 499, salePrice: 329, discount: 34, imageKey: "productIraniSweets", stock: 0, rating: 0, outOfStock: true },
  { id: 35, name: "Afghani Traditional Sweet 400 gram", description: "Authentic Afghan sweets", originalPrice: 399, salePrice: 339, discount: 15, imageKey: "productAfghaniSweet", stock: 15, rating: 0 },
];

// ============================================================================
// BEST SELLS SECTION PRODUCTS
// ============================================================================
const bestSellsProducts = [
  { id: 101, name: "Fig Powder | Afghanistan | 250 gram", description: "Special For Kebab", originalPrice: 599, salePrice: 559, discount: 7, imageKey: "productFigPowder", stock: 29, rating: 0 },
  { id: 102, name: "Black Mulberry (400g) Fresh and Natural", description: "From Afghanistan", originalPrice: 499, salePrice: 349, discount: 30, imageKey: "productBlackMulberry", stock: 24, rating: 0 },
  { id: 103, name: "Premium Afghani Oleaster | 400 gram", description: "Natural and pure", originalPrice: 499, salePrice: 449, discount: 10, imageKey: "productOleaster", stock: 72, rating: 0 },
  { id: 104, name: "Apricot Oasis - (Chapa Namak) | Rolled Dried Apricots |400g", description: "Premium dried apricots", originalPrice: 599, salePrice: 490, discount: 18, imageKey: "productApricotOasis", stock: 18, rating: 0 },
  { id: 105, name: "ASAN Rice (A+ Grade Super Sella) | 10kg", description: "Long-Grain premium rice", originalPrice: 3000, salePrice: 3000, discount: 0, imageKey: "productAsanRice", stock: 0, rating: 5, reviews: 2, outOfStock: true },
];

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [wishlist, setWishlist] = useState<number[]>([]);

  // Auto-play slider
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderData.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setIsAutoPlaying(false);
    setCurrentSlide((prev) => (prev + 1) % sliderData.length);
  };

  const prevSlide = () => {
    setIsAutoPlaying(false);
    setCurrentSlide((prev) => (prev - 1 + sliderData.length) % sliderData.length);
  };

  const goToSlide = (index: number) => {
    setIsAutoPlaying(false);
    setCurrentSlide(index);
  };

  const toggleWishlist = (productId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setWishlist(prev =>
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
  };

  const handleProductClick = (productId: number) => {
    window.location.href = `/product/${productId}`;
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: BG_LIGHT }}>

      {/* ===== PAGE 1: SLIDER SECTION ===== */}
      <section className="relative h-screen min-h-[500px] md:min-h-[600px] overflow-hidden">
        {sliderData.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${currentSlide === index ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
          >
            <div className="relative w-full h-full">
              <Image
                src={imagesArray[slide.imageKey as keyof typeof imagesArray]}
                alt={slide.alt}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/20"></div>
            </div>


          </div>
        ))}

        <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center transition">
          <FaChevronLeft className="text-white text-xl" />
        </button>
        <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center transition">
          <FaChevronRight className="text-white text-xl" />
        </button>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-2">
          {sliderData.map((_, index) => (
            <button key={index} onClick={() => goToSlide(index)} className={`w-2 h-2 rounded-full transition-all ${currentSlide === index ? "w-6 bg-[#FFC107]" : "bg-white/50"}`} />
          ))}
        </div>
      </section>

      {/* ===== PAGE 2: CATEGORY CARDS (4 divs in one row) ===== */}
      <section className="py-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12" style={{ color: PRIMARY_COLOR }}>Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categoryData.map((category) => (
              <Link key={category.id} href={category.link} className="group">
                <div className="relative h-48 rounded-xl overflow-hidden shadow-md">
                  <Image src={imagesArray[category.imageKey as keyof typeof imagesArray]} alt={category.name} fill className="object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <h3 className="text-white text-xl font-bold">{category.name}</h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PAGE 3: ON SALE PRODUCTS SECTION ===== */}
      <section className="py-16 px-4 md:px-8" style={{ backgroundColor: "#F0F4F0" }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: PRIMARY_COLOR }}>On Sale</h2>
            <span className="text-sm text-red-500 font-semibold">Now in demand</span>
          </div>

          <div className="flex flex-col gap-12">
            {/* Group products into rows of 5 */}
            {Array.from({ length: Math.ceil(onSaleProducts.length / 5) }).map((_, rowIndex) => (
              <div key={rowIndex} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {onSaleProducts.slice(rowIndex * 5, rowIndex * 5 + 5).map((product) => (
                  <div key={product.id} onClick={() => handleProductClick(product.id)} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer group">
                    <div className="relative h-48 overflow-hidden">
                      <Image src={imagesArray[product.imageKey as keyof typeof imagesArray]} alt={product.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">-{product.discount}%</div>
                      <button onClick={(e) => toggleWishlist(product.id, e)} className="absolute top-2 right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-100">
                        {wishlist.includes(product.id) ? <FaHeart className="text-red-500" /> : <FaRegHeart className="text-gray-400" />}
                      </button>
                    </div>
                    <div className="p-3">
                      <h3 className="font-semibold text-gray-800 text-sm line-clamp-2 min-h-[40px]">{product.name}</h3>
                      <div className="flex items-center gap-1 mt-1">
                        <FaStar className="text-yellow-400 text-xs" />
                        <span className="text-xs text-gray-500">{product.rating}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">Availability: {product.stock} item(s)</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-lg font-bold" style={{ color: PRIMARY_COLOR }}>€{product.salePrice}</span>
                        <span className="text-xs text-gray-400 line-through">€{product.originalPrice}</span>
                      </div>
                      {product.outOfStock ? (
                        <button className="w-full mt-3 py-1.5 bg-gray-300 text-gray-600 rounded-lg text-sm font-semibold cursor-not-allowed">Out of Stock</button>
                      ) : (
                        <button className="w-full mt-3 py-1.5 bg-[#2E7D32] text-white rounded-lg text-sm font-semibold hover:bg-[#1B5E20] transition flex items-center justify-center gap-2">
                          <FaShoppingCart size={12} /> Add to Cart
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ===== THIS MONTH BEST SELLS SECTION ===== */}
      <section className="py-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4" style={{ color: PRIMARY_COLOR }}>This Month Best Sells</h2>
          <p className="text-center text-gray-500 mb-12">Possibly you may be interested</p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {bestSellsProducts.map((product) => (
              <div key={product.id} onClick={() => handleProductClick(product.id)} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer group">
                <div className="relative h-48 overflow-hidden">
                  <Image src={imagesArray[product.imageKey as keyof typeof imagesArray]} alt={product.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  {product.discount > 0 && <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">-{product.discount}%</div>}
                </div>
                <div className="p-3">
                  <h3 className="font-semibold text-gray-800 text-sm line-clamp-2 min-h-[40px]">{product.name}</h3>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-1">{product.description}</p>
                  {product.reviews && (
                    <div className="flex items-center gap-1 mt-1">
                      <FaStar className="text-yellow-400 text-xs" />
                      <span className="text-xs text-gray-500">({product.reviews})</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-lg font-bold" style={{ color: PRIMARY_COLOR }}>€{product.salePrice}</span>
                    {product.discount > 0 && <span className="text-xs text-gray-400 line-through">€{product.originalPrice}</span>}
                  </div>
                  {product.outOfStock ? (
                    <button className="w-full mt-3 py-1.5 bg-gray-300 text-gray-600 rounded-lg text-sm font-semibold cursor-not-allowed">Out of Stock</button>
                  ) : (
                    <button className="w-full mt-3 py-1.5 bg-[#2E7D32] text-white rounded-lg text-sm font-semibold hover:bg-[#1B5E20] transition flex items-center justify-center gap-2">
                      <FaShoppingCart size={12} /> Add to Cart
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PAGE 4: FULL WIDTH IMAGE 1 ===== */}
      <section className="w-full">
        <Image src={imagesArray.fullWidth1} alt="Full Width Banner 1" width={1920} height={400} className="w-full h-auto object-cover" />
      </section>

      {/* ===== PAGE 5: FULL WIDTH IMAGE 2 ===== */}
      <section className="w-full">
        <Image src={imagesArray.fullWidth2} alt="Full Width Banner 2" width={1920} height={400} className="w-full h-auto object-cover" />
      </section>

    </div>
  );
}