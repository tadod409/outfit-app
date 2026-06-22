"use client";

import { useState, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  Search,
  Heart,
  Star,
  ShoppingCart,
  LayoutGrid,
  Check,
  Share2,
  ShoppingBag,
  Home,
  Minus,
  Plus,
  Mail,
  PlayCircle
} from "lucide-react";

/* ----------------------------------------------------------------------- */
/* Static Data  */
/* ----------------------------------------------------------------------- */

const PRODUCT = {
  name: "Louis Vuitton Monogram Sarah Wallet & Minibag",
  brand: "Louis Vuitton",
  brandLogo: "/images/brand-lv.png", 
  category: "Clothes",
  rating: 4.2,
  reviewCount: 39,
  price: 4250,
  compareAtPrice: 5000,
  currency: "EGP",
  description:
    "A stunning Louis Vuitton Monogram Sarah Wallet paired with a stylish minibag. Crafted from premium leather with elegant gold-tone hardware. Perfect for carrying your essentials in absolute luxury and style day or night.",
  sizes: ["S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL"],
  colors: [
    { name: "Gray", hex: "#B2B3B2" },
    { name: "Light Blue", hex: "#9FBECD" },
    { name: "Brown", hex: "#9C785B" },
  ],
  images: [
    "/images/product-img1.jpg",
    "/images/product-img2.jpg",
    "/images/product-img3.jpg",
  ],
};

const VENDOR = {
  name: "Marian Marshall",
  time: "2 min ago",
  avatar: "/images/avatar.jpg"
};

const REVIEWS = [
  { id: 1, name: "Sarah Whitman", avatar: "/images/rev1.jpg", text: "Exceeded my expectations — the craftsmanship is impeccable." },
  { id: 2, name: "Daniel Cho", avatar: "/images/rev2.jpg", text: "Great quality leather, true to size. Highly recommended!" },
  { id: 3, name: "Amelie Laurent", avatar: "/images/rev3.jpg", text: "My third purchase from this vendor — consistent quality." },
];

const RELATED_PRODUCTS = [
  { id: 1, name: "Leaf Design Dress", price: 1500, seller: "Marian Marshall", rating: 4.6, image: "/images/related1.jpg" },
  { id: 2, name: "Quilted Crossbody Bag", price: 2350, seller: "Marian Marshall", rating: 4.8, image: "/images/related2.jpg" },
];

const NAV_ICONS = [
  { id: "home", icon: Home, label: "Home" },
  { id: "search", icon: Search, label: "Search" },
  { id: "play", icon: PlayCircle, label: "Reels" },
  { id: "favorites", icon: Star, label: "Top rated" },
  { id: "cart", icon: ShoppingCart, label: "Cart", badge: 2 },
  { id: "categories", icon: LayoutGrid, label: "Categories" },
];

/* ----------------------------------------------------------------------- */
/* Helper Components  */
/* ----------------------------------------------------------------------- */

function StarRating({ rating, size = 16, showValue = false }) {
  const stars = [0, 1, 2, 3, 4];
  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center gap-0.5">
        {stars.map((i) => {
          const filled = i < Math.round(rating);
          return (
            <Star
              key={i}
              width={size}
              height={size}
              className={filled ? "fill-[#FF9910] text-[#FF9910]" : "fill-transparent text-[#D8DCE8]"}
              strokeWidth={filled ? 0 : 1.5}
            />
          );
        })}
      </div>
      {showValue && (
        <span className="text-[15px] font-bold text-[#FF9910] ml-1">{rating.toFixed(1)}</span>
      )}
    </div>
  );
}

function formatPrice(amount, currency) {
  return `${amount.toLocaleString("en-US", { minimumFractionDigits: 2 })} ${currency}`;
}

/* ----------------------------------------------------------------------- */
/* Main Page Component  */
/* ----------------------------------------------------------------------- */

export default function ProductDetailsPage() {
  const router = useRouter();

  const [selectedSize, setSelectedSize] = useState("XL");
  const [selectedColor, setSelectedColor] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);
  const [cartCount, setCartCount] = useState(2);
  const [activeNav, setActiveNav] = useState("cart");
  const [justAdded, setJustAdded] = useState(false);

  const subtotal = useMemo(() => PRODUCT.price * quantity, [quantity]);

  const handleAddToCart = useCallback(() => {
    setCartCount((c) => c + quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  }, [quantity]);

  const handleBack = useCallback(() => {
    if (router?.back) router.back();
    else window.history.back();
  }, [router]);

  return (
    // تم إضافة antialiased لجعل الخط شديد الوضوح
    <div className="min-h-screen bg-[#FAFAFA] text-[#153268] font-sans antialiased">
      <div className="flex mx-auto max-w-[1500px]">
        
        {/* Left rail navigation */}
        <aside className="sticky top-0 hidden h-screen w-[100px] shrink-0 flex-col items-center gap-5 border-r border-[#EFEFF5] bg-white py-10 lg:flex shadow-sm z-20">
          <div className="mb-6 flex flex-col items-center gap-1 cursor-pointer">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#2AA8EA] to-[#AF50FD] text-2xl font-bold text-white shadow-md">
              O
            </div>
            <span className="text-[11px] font-bold tracking-[0.2em] text-gray-900 mt-1">OUTFIT</span>
          </div>

          {NAV_ICONS.map(({ id, icon: Icon, label, badge }) => {
            const isActive = activeNav === id;
            return (
              <button
                key={id}
                type="button"
                aria-label={label}
                onClick={() => setActiveNav(id)}
                className={`group relative flex h-[56px] w-[56px] items-center justify-center rounded-full transition-all duration-300 ${
                  isActive ? "bg-[#7161FF] shadow-lg scale-110" : "bg-[#F0EFFD] hover:bg-[#E3E0FD]"
                }`}
              >
                <Icon
                  width={24}
                  height={24}
                  strokeWidth={2}
                  className={isActive ? "text-white" : "text-[#5A637A]"}
                />
                {badge && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-red-500 text-[11px] font-bold text-white">
                    {cartCount > 0 ? cartCount : badge}
                  </span>
                )}
              </button>
            );
          })}
        </aside>

        {/* Main content */}
        <div className="min-w-0 flex-1 flex flex-col h-screen overflow-y-auto no-scrollbar">
          
          {/* Header */}
          <header className="sticky top-0 z-30 flex items-center justify-between gap-4 bg-white/90 px-6 py-5 backdrop-blur shadow-sm">
            <div className="flex min-w-0 items-center gap-4">
              <button
                type="button"
                onClick={handleBack}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-800 transition hover:bg-gray-50 hover:text-[#7161FF]"
              >
                <ChevronLeft width={24} height={24} />
              </button>
              <h1 className="truncate text-[22px] font-bold text-gray-900 tracking-wide">{PRODUCT.name}</h1>
            </div>
            <div className="flex shrink-0 items-center gap-4">
              <button
                type="button"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-800 transition hover:bg-gray-50"
              >
                <Share2 width={20} height={20} />
              </button>
            </div>
          </header>

          <main className="grid grid-cols-1 gap-10 px-6 py-8 pb-40 lg:grid-cols-3 lg:px-10">
            
            {/* --- Left Column --- */}
            <section className="space-y-10 lg:col-span-2">
              
              {/* Image Gallery */}
              <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
                {PRODUCT.images.map((img, i) => (
                  <div key={i} className="w-[280px] md:w-[320px] h-[440px] shrink-0 rounded-[28px] overflow-hidden bg-gray-100 shadow-sm relative group">
                    <img 
                      src={img} 
                      alt={`Product view ${i + 1}`} 
                      className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                      onError={(e) => { e.target.src = "https://via.placeholder.com/320x440?text=Product+Image" }} 
                    />
                  </div>
                ))}
              </div>

              <div className="flex flex-col md:flex-row justify-between items-start gap-8 border-b border-gray-200 pb-8">
                {/* Size */}
                <div className="flex-1">
                  <h2 className="mb-5 text-[20px] font-bold text-[#153268]">Size</h2>
                  <div className="flex flex-wrap gap-3">
                    {PRODUCT.sizes.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`flex h-[55px] min-w-[60px] px-2 items-center justify-center rounded-xl text-[18px] font-bold transition-all duration-300 ${
                          selectedSize === size
                            ? "bg-gradient-to-br from-[#2AA8EA] to-[#AF50FD] text-white shadow-lg border-none scale-105"
                            : "bg-white text-gray-800 border-2 border-gray-200 hover:border-gray-400 hover:bg-gray-50"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color */}
                <div className="flex-shrink-0">
                  <h2 className="mb-5 text-[20px] font-bold text-[#153268]">Color</h2>
                  <div className="flex flex-wrap gap-4 bg-gray-100 p-2 rounded-full border border-gray-200">
                    {PRODUCT.colors.map((color, i) => {
                      const isActive = selectedColor === i;
                      return (
                        <button
                          key={color.name}
                          type="button"
                          onClick={() => setSelectedColor(i)}
                          className="relative flex h-[50px] w-[50px] items-center justify-center rounded-full transition-transform hover:scale-110 shadow-sm border border-gray-300"
                          style={{ backgroundColor: color.hex }}
                        >
                          {isActive && (
                            <div className="absolute inset-0 rounded-full border-[3px] border-white"></div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Description & Category */}
              <div className="space-y-6">
                <div>
                  <h2 className="mb-3 text-[22px] font-bold text-[#153268]">Description</h2>
                  {/* تم تغميق لون النص هنا ليكون مقروء بوضوح وتكبيره */}
                  <p className="max-w-3xl text-[17px] leading-relaxed text-gray-700 font-medium">
                    {PRODUCT.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-8 pt-4">
                  <p className="text-[18px] font-bold text-[#153268] flex items-center gap-2">
                    Category <span className="font-bold text-gray-600">— {PRODUCT.category}</span>
                  </p>
                  <div className="flex items-center gap-3">
                    <span className="text-[18px] font-bold text-[#153268]">Brand</span>
                    <div className="flex items-center justify-center h-[46px] px-4 rounded-xl bg-white shadow-sm ring-1 ring-gray-300">
                      <img src={PRODUCT.brandLogo} alt={PRODUCT.brand} className="h-6 object-contain" onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'block'; }} />
                      <span className="hidden font-bold text-gray-800 text-[16px]">{PRODUCT.brand}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Related products */}
              <div className="pt-8">
                <h2 className="mb-6 text-[24px] font-bold text-[#153268]">You may also like</h2>
                <div className="flex gap-5 overflow-x-auto no-scrollbar pb-4">
                  {RELATED_PRODUCTS.map((item) => (
                    <div key={item.id} className="flex flex-col w-[260px] shrink-0">
                      <div className="h-[240px] w-full rounded-[24px] overflow-hidden bg-gray-100 mb-4 relative group cursor-pointer border border-gray-200">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover transition duration-500 group-hover:scale-105" onError={(e) => e.target.src = "https://via.placeholder.com/260x240"} />
                        <button className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center text-gray-800 hover:text-red-500 transition shadow-sm">
                          <Heart size={16} />
                        </button>
                      </div>
                      <h3 className="text-[18px] font-bold text-gray-900 truncate">{item.name}</h3>
                      <p className="text-[18px] font-bold text-[#7161FF] mt-1">{formatPrice(item.price, PRODUCT.currency)}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <StarRating rating={item.rating} size={15} />
                        <span className="text-[14px] font-semibold text-gray-600">{item.seller}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* --- Right Column --- */}
            <aside className="space-y-8">
              
              {/* Product Rating Card */}
              <div className="rounded-[28px] bg-white p-8 shadow-md border border-gray-100 flex flex-col items-center">
                <h3 className="mb-4 text-[20px] font-bold text-[#153268]">Product Rating</h3>
                <div className="text-[52px] font-bold text-[#FF9910] leading-none mb-3">{PRODUCT.rating.toFixed(1)}</div>
                <StarRating rating={PRODUCT.rating} size={24} />
                <p className="mt-4 text-[17px] font-bold text-[#FF9910]">
                  {PRODUCT.reviewCount} Reviews
                </p>
                <div className="mt-6 flex items-center justify-center -space-x-3">
                  {REVIEWS.map((r) => (
                    <img key={r.id} src={r.avatar} alt={r.name} className="h-11 w-11 rounded-full border-[3px] border-white object-cover shadow-sm" onError={(e) => e.target.src = "https://via.placeholder.com/44"} />
                  ))}
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border-[3px] border-white bg-[#FF9910] text-[13px] font-bold text-white z-10 shadow-sm">
                    +35
                  </div>
                </div>
              </div>

              {/* Vendor Card */}
              <div className="rounded-[28px] bg-white p-8 shadow-md border border-gray-100">
                <h3 className="mb-6 text-[22px] font-bold text-[#153268]">About Vendor</h3>
                <div className="flex items-center gap-4">
                  <img src={VENDOR.avatar} alt={VENDOR.name} className="h-16 w-16 rounded-full object-cover shadow-md border border-gray-100" onError={(e) => e.target.src = "https://via.placeholder.com/64"} />
                  <div>
                    <p className="text-[19px] font-bold text-gray-900">{VENDOR.name}</p>
                    <p className="text-[15px] font-semibold text-gray-500 mt-1">{VENDOR.time}</p>
                  </div>
                </div>
                <button className="w-full mt-6 py-3.5 rounded-xl bg-indigo-50 text-[#7161FF] font-bold text-[16px] hover:bg-[#7161FF] hover:text-white transition duration-300 flex items-center justify-center gap-2 border border-indigo-100 hover:border-transparent">
                  <Mail size={18} /> Contact Vendor
                </button>
              </div>

            </aside>
          </main>

        </div>
      </div>

      {/* -------------------------------------------------------------- */}
      {/* Sticky bottom action bar                                       */}
      {/* -------------------------------------------------------------- */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white/95 px-6 py-5 backdrop-blur lg:left-[100px] lg:px-12 shadow-[0_-10px_30px_rgba(0,0,0,0.06)]">
        <div className="flex flex-wrap items-center justify-between gap-4 max-w-[1400px] mx-auto">
          
          {/* Price & Quantity */}
          <div className="flex items-center gap-6">
            <div className="flex flex-col">
              <span className="text-[14px] text-gray-600 font-bold uppercase tracking-wider mb-1">Total Price</span>
              <span className="text-[28px] font-bold text-[#153268]">
                {formatPrice(subtotal, PRODUCT.currency)}
              </span>
            </div>

            <div className="hidden md:flex items-center gap-4 rounded-full bg-gray-100 px-2 py-2 ml-4 border border-gray-200">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-gray-900 shadow-sm transition hover:bg-gray-50 border border-gray-200"
              >
                <Minus width={20} height={20} strokeWidth={2.5} />
              </button>
              <span className="w-8 text-center text-[20px] font-bold text-gray-900">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#153268] text-white shadow-md transition hover:opacity-90"
              >
                <Plus width={20} height={20} strokeWidth={2.5} />
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setWishlisted((w) => !w)}
              className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full bg-white shadow-sm border-2 border-gray-200 transition hover:bg-gray-50"
            >
              <Heart width={26} height={26} className={wishlisted ? "fill-[#7161FF] text-[#7161FF]" : "text-gray-600"} strokeWidth={wishlisted ? 0 : 2} />
            </button>

            <button
              type="button"
              className="flex-1 sm:flex-none h-[60px] rounded-full border-2 border-[#AF50FD] px-10 text-[18px] font-bold text-[#AF50FD] transition hover:bg-[#AF50FD] hover:text-white"
            >
              Buy Now
            </button>

            <button
              type="button"
              onClick={handleAddToCart}
              className="flex-1 sm:flex-none h-[60px] flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2AA8EA] to-[#AF50FD] px-10 text-[18px] font-bold text-white shadow-lg transition hover:opacity-90 active:scale-95"
            >
              <ShoppingBag width={22} height={22} />
              {justAdded ? "Added!" : "Add to Cart"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}