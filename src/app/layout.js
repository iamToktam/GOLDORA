import "./globals.css";

export const metadata = {
  title: "GOLDORA",
  description: "Luxury jewelry and custom jewelry design",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
