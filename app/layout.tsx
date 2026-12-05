import type { Metadata } from "next";
import "./globals.css";
import Header from "./component/section/header/Header";
import Footer from "./component/section/footer/Footer";
import SmoothScroll from "./component/common/SmoothScroll";
import ScrollReveal from "./component/common/ScrollReveal";


export const metadata: Metadata = {
  title: "Wanderly",
  description: "Explore More",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col overflow-x-clip">
        <SmoothScroll>
          <ScrollReveal />
          <Header />
          {children}
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
