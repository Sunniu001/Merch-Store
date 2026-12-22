"use client";

import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

// Single source of truth for House Membership annual subscription pricing
export const MEMBERSHIP_PRICING = {
  regularAnnual: 549,
  earlyBirdAnnual: 249,
  isEarlyBirdActive: true,
  memberDiscountRate: 0.1, // 10% member pricing on eligible House merchandise
  billingPeriod: "year",
  renewalDisclosure: "Annual membership. Renews according to the displayed membership terms.",
};

export const HOUSE_CONFIG = {
  DATURA: {
    name: "DATURA",
    color: "#1858d4",
    badgeText: "#ffffff",
    colorLabel: "BLUE",
    role: "The Philosophers",
    emoji: "🧘",
    subPrice: MEMBERSHIP_PRICING.isEarlyBirdActive
      ? MEMBERSHIP_PRICING.earlyBirdAnnual
      : MEMBERSHIP_PRICING.regularAnnual,
    regularSubPrice: MEMBERSHIP_PRICING.regularAnnual,
    poster: "/houses/datura.jpg",
    tagline: "Contemplative observers questioning terrestrial paradox.",
    fullDesc:
      "Contemplative observers questioning terrestrial paradox. House Datura explores quiet detachment, cosmic irony, and nocturnal clarity.",
  },
  IBOGA: {
    name: "IBOGA",
    color: "#9638c8",
    badgeText: "#ffffff",
    colorLabel: "PURPLE",
    role: "The Dreamers",
    emoji: "👁️",
    subPrice: MEMBERSHIP_PRICING.isEarlyBirdActive
      ? MEMBERSHIP_PRICING.earlyBirdAnnual
      : MEMBERSHIP_PRICING.regularAnnual,
    regularSubPrice: MEMBERSHIP_PRICING.regularAnnual,
    poster: "/houses/iboga.jpg",
    tagline: "Astral visionaries weaving surrealist cosmic silhouettes.",
    fullDesc:
      "Astral visionaries weaving surrealist silhouettes from nocturnal transmissions, lucid frequencies, and cosmic drift.",
  },
  PEYOTE: {
    name: "PEYOTE",
    color: "#eac52b",
    badgeText: "#171719",
    colorLabel: "YELLOW",
    role: "The Optimists",
    emoji: "🌵",
    subPrice: MEMBERSHIP_PRICING.isEarlyBirdActive
      ? MEMBERSHIP_PRICING.earlyBirdAnnual
      : MEMBERSHIP_PRICING.regularAnnual,
    regularSubPrice: MEMBERSHIP_PRICING.regularAnnual,
    poster: "/houses/peyote.jpg",
    tagline: "Solar travellers finding radiant humour in human chaos.",
    fullDesc:
      "Solar travellers finding radiant humour inside human chaos, chasing desert light and electric warmth across orbits.",
  },
  AYAHUASCA: {
    name: "AYAHUASCA",
    color: "#319d46",
    badgeText: "#ffffff",
    colorLabel: "GREEN",
    role: "The Stewards of Nature",
    emoji: "🌿",
    subPrice: MEMBERSHIP_PRICING.isEarlyBirdActive
      ? MEMBERSHIP_PRICING.earlyBirdAnnual
      : MEMBERSHIP_PRICING.regularAnnual,
    regularSubPrice: MEMBERSHIP_PRICING.regularAnnual,
    poster: "/houses/ayahuasca.jpg",
    tagline: "Guardians of living ecosystems and planetary roots.",
    fullDesc:
      "Guardians of living ecosystems and overgrown planetary roots, tuned into ancient botanical grids and deep Earth memory.",
  },
  KAVA: {
    name: "KAVA",
    color: "#d83b36",
    badgeText: "#ffffff",
    colorLabel: "RED",
    role: "The Adventurers",
    emoji: "🌊",
    subPrice: MEMBERSHIP_PRICING.isEarlyBirdActive
      ? MEMBERSHIP_PRICING.earlyBirdAnnual
      : MEMBERSHIP_PRICING.regularAnnual,
    regularSubPrice: MEMBERSHIP_PRICING.regularAnnual,
    poster: "/houses/kava.jpg",
    tagline: "Fearless explorers charting unmapped outer orbits.",
    fullDesc:
      "Fearless explorers charting unmapped craters and outer orbits, built for velocity, boundary-pushing missions, and raw discovery.",
  },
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
    const qtyToAdd = Math.max(1, Number(product.quantity) || 1);
    const cartItemId =
      product.cartItemId ||
      `${product.id}-${product.selectedColor || "default"}-${product.selectedSize || "default"}-${product.isSubscription ? "sub" : "std"}`;

    setCart((prev) => {
      const existing = prev.find((item) => (item.cartItemId || item.id) === cartItemId);
      if (existing) {
        // Prevent duplicate annual House membership quantities
        if (product.isHouseSubscription) return prev;
        return prev.map((item) =>
          (item.cartItemId || item.id) === cartItemId
            ? { ...item, quantity: item.quantity + qtyToAdd }
            : item
        );
      }
      return [
        ...prev,
        {
          ...product,
          cartItemId,
          productId: product.productId || product.id,
          quantity: product.isHouseSubscription ? 1 : qtyToAdd,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const addHouseSubscription = (houseKey) => {
    const house = (houseKey || "").toUpperCase();
    const cfg = HOUSE_CONFIG[house];
    if (!cfg) return;

    // Prevent duplicate subscriptions if already active
    if (subscribedHouses.includes(house)) {
      setIsCartOpen(true);
      return;
    }

    const activeAnnualPrice = MEMBERSHIP_PRICING.isEarlyBirdActive
      ? MEMBERSHIP_PRICING.earlyBirdAnnual
      : MEMBERSHIP_PRICING.regularAnnual;

    addToCart({
      id: `sub-${house}`,
      cartItemId: `sub-${house}`,
      name: `${house} House Annual Membership (${MEMBERSHIP_PRICING.isEarlyBirdActive ? "Early Bird" : "Annual"})`,
      price: `₹${activeAnnualPrice}`,
      image: cfg.poster,
      house,
      isHouseSubscription: true,
      quantity: 1,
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
      prev.map((item) => {
        if ((item.cartItemId || item.id) !== idOrCartItemId) return item;
        if (item.isHouseSubscription) return item; // Annual membership stays qty 1
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      })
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
