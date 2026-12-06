import { DM_Sans, Manrope } from "next/font/google";
import "./globals.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import { SpeedInsights } from "@vercel/speed-insights/next"
import CustomCursor from "./components/CustomCursor/CustomCursor";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata = {

  metadataBase: new URL("https://everyday-shine-cleaning.vercel.app"),

  title: "Everydayshine Group Ltd |  Everydayshine Cleaning Services",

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
      className={`${manrope.variable} ${dmSans.variable}`}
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
