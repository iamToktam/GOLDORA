import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata = {
  title: {
    default: "GOLDORA | Fine jewelry, made personal",
    template: "%s | GOLDORA",
  },
  description:
    "GOLDORA creates considered fine jewelry for everyday rituals, meaningful gifts, and pieces made personal.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-ivory text-ink antialiased">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
