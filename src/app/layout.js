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

  metadataBase: new URL("https://everyday-shine-cleaning.vercel.app"),

  title: "Everyday Shine Cleaning | Garden Cleaning in Ilford",

  description:
    "Everyday Shine Cleaning provides professional garden cleaning, garden clearance, lawn maintenance, hedge trimming and weed removal services in Ilford, England.",

  keywords: [
    "Everyday Shine Cleaning",
    "Garden Cleaning Ilford",
    "Garden Clearance Ilford",
    "Lawn Maintenance",
    "Weed Removal",
    "Hedge Trimming",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Everyday Shine Cleaning",
    description:
      "Professional garden cleaning and maintenance services in Ilford.",
    url: "https://everyday-shine-cleaning.vercel.app/",
    siteName: "Everyday Shine Cleaning",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },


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
