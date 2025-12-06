import "./globals.css";
import { CartProvider } from "../context/CartContext";

export const metadata = {
  title: "Ecommerce Mock",
  description: "Frontend project for job portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}

