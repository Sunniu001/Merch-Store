import "./globals.css";
import { CartProvider } from "./context/CartContext";
import CartDrawer from "./components/CartDrawer";
import WishlistDrawer from "./components/WishlistDrawer";

export const metadata = {
  title: "HACK — Hippie Alien Cosmic Klub",
  description:
    "Official merchandise and lifestyle label of the Hippie Aliens universe. Apparel, accessories, collectibles, and original Five Houses artwork.",
  icons: {
    icon: "/HACK Logo and Favicon/HACK_favicon_transparent.svg",
    shortcut: "/HACK Logo and Favicon/HACK_favicon_transparent.svg",
    apple: "/HACK Logo and Favicon/HACK_favicon_transparent.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;1,500&family=Space+Grotesk:wght@400;500;600;700&family=Syne:wght@700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <CartProvider>
          <CartDrawer />
          <WishlistDrawer />
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
