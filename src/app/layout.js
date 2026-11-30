import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import { SpeedInsights } from "@vercel/speed-insights/next"
import CustomCursor from "./components/CustomCursor/CustomCursor";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata = {
  title: "Everyday Shine Cleaning | Professional Garden Cleaning Services",
  description: "Looking for professional garden cleaning in Ilford? EverydayShine Group Ltd offers garden clearance, lawn maintenance, grass cutting and outdoor cleaning services. Get in touch today!",
  keywords: "Garden Cleaning Ilford, Garden Maintenance Ilford, Garden Clearance Ilford, Lawn Mowing Ilford, Grass Cutting Ilford, Garden Tidy Up Ilford, Hedge Trimming Ilford, Outdoor Cleaning Ilford, Garden Cleaning Seven Kings, Garden Maintenance Goodmayes, Garden Clearance Barking, Lawn Mowing Chadwell Heath, Garden Services Newbury Park, Garden Cleaning Redbridge, Garden Maintenance East London ",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${fraunces.variable}`}
    >
      <body>
        <SpeedInsights/>
        <Header/>
        <CustomCursor />
        {children}
        <Footer/>
        </body>
    </html>
  );
}
