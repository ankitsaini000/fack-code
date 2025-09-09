import type { Metadata } from "next";
import { Inter, Poppins, Playfair_Display, JetBrains_Mono, Outfit, Plus_Jakarta_Sans, Space_Grotesk, DM_Sans } from "next/font/google";
import "./globals.css";
import ClientProviders from "../components/ClientProviders";
import { Toaster } from 'react-hot-toast';
import AIChat from '@/components/ai/AIChat';
import BottomBar from '../components/ui/BottomBar';
import OfflineOverlay from '../components/OfflineOverlay';

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-outfit",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Influencer Marketplace",
  description: "Connect with influencers and grow your brand",
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} ${plusJakartaSans.variable} ${spaceGrotesk.variable} ${dmSans.variable} ${playfair.variable} ${jetbrainsMono.variable}`}>
      <body className={`antialiased font-body has-bottom-nav`}>
        <ClientProviders>
          {children}
          <OfflineOverlay />
          {/* Hide bottom bar on creator-setup routes via CSS utility class */}
          <div className="creator-setup-hide-bottombar">
            <BottomBar />
          </div>
          <Toaster />
          <AIChat />
        </ClientProviders>
      </body>
    </html>
  );
}
