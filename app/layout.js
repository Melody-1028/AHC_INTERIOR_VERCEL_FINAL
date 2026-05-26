
import "./globals.css";

export const metadata = {
  title: "AHC INTERIOR",
  description: "Residential Engineering & Construction Support Consultancy Sydney NSW",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
