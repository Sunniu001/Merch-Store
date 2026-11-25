"use client";

import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const HOUSE_CONFIG = {
  DATURA: { name: "DATURA", color: "#00b4ff", emoji: "🧘", subPrice: 299, tagline: "Philosophers of the Universe" },
  IBOGA: { name: "IBOGA", color: "#a85ecc", emoji: "👁️", subPrice: 299, tagline: "Dreamers of the Universe" },
  PEYOTE: { name: "PEYOTE", color: "#ffd700", emoji: "🌵", subPrice: 299, tagline: "Optimists of the Universe" },
  AYAHUASCA: { name: "AYAHUASCA", color: "#00ff87", emoji: "🌿", subPrice: 299, tagline: "Stewards of Nature" },
  KAVA: { name: "KAVA", color: "#ff3333", emoji: "🌊", subPrice: 299, tagline: "Adventurers of the Universe" },
};

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [subscribedHouses, setSubscribedHouses] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("zura_cart");
      const savedWishlist = localStorage.getItem("zura_wishlist");
      const savedSubs = localStorage.getItem("zura_subscribed_houses");
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
      if (savedSubs) setSubscribedHouses(JSON.parse(savedSubs));
    } catch (err) {
      console.error("Failed to load cart state:", err);
    }
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem("zura_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("zura_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("zura_subscribed_houses", JSON.stringify(subscribedHouses));
  }, [subscribedHouses]);

  const addToCart = (product) => {
    const cartItemId =
      product.cartItemId ||
      `${product.id}-${product.selectedColor || "default"}-${product.selectedSize || "default"}-${product.isSubscription ? "sub" : "std"}`;

    setCart((prev) => {
      const existing = prev.find((item) => (item.cartItemId || item.id) === cartItemId);
      if (existing) {
        return prev.map((item) =>
          (item.cartItemId || item.id) === cartItemId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, cartItemId, productId: product.productId || product.id, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const addHouseSubscription = (houseKey) => {
    const house = (houseKey || "").toUpperCase();
    const cfg = HOUSE_CONFIG[house];
    if (!cfg) return;

    addToCart({
      id: `sub-${house}`,
      cartItemId: `sub-${house}`,
      name: `${house} House Subscription (20% Off ${house} Drops)`,
      price: `₹${cfg.subPrice}`,
      image: `/${house.charAt(0) + house.slice(1).toLowerCase()} House.webp`,
      house,
      isHouseSubscription: true,
    });
  };

  const activateHouseSubscriptions = (houses = []) => {
    if (!houses.length) return;
    setSubscribedHouses((prev) => {
      const next = new Set(prev);
      houses.forEach((h) => next.add(h.toUpperCase()));
      return Array.from(next);
    });
  };

  const isHouseSubscribed = (house) => {
    if (!house) return false;
    return subscribedHouses.includes(house.toUpperCase());
  };

  const removeFromCart = (idOrCartItemId) => {
    setCart((prev) => prev.filter((item) => (item.cartItemId || item.id) !== idOrCartItemId));
  };

  const updateQuantity = (idOrCartItemId, delta) => {
    setCart((prev) =>
      prev.map((item) =>
        (item.cartItemId || item.id) === idOrCartItemId
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) return prev.filter((p) => p.id !== product.id);
      return [...prev, product];
    });
  };

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        subscribedHouses,
        isCartOpen,
        setIsCartOpen,
        isWishlistOpen,
        setIsWishlistOpen,
        addToCart,
        addHouseSubscription,
        activateHouseSubscriptions,
        isHouseSubscribed,
        removeFromCart,
        updateQuantity,
        toggleWishlist,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
}
