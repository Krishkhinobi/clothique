import "./globals.css";
import { CartProvider } from "./CartContext";
import Header from "./header";

export const metadata = {
  title: "CLOTHIQUE | Wear Your Identity",
  description: "Discover your style with CLOTHIQUE.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Header />
          {children}
        </CartProvider>
      </body>
    </html>
  );
}