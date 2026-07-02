import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://scriptcrush.vercel.app"),

  title: {
    default:
      "ScriptCrush – Learn JavaScript with Interactive Tutorials, Practice & Projects",
    template: "%s | ScriptCrush",
  },

  description:
    "Master JavaScript from beginner to advanced with interactive tutorials, coding challenges, bug fixing, mini projects, online playground and mock interviews.",

  applicationName: "ScriptCrush",

  keywords: [
    "JavaScript",
    "Learn JavaScript",
    "JavaScript Tutorial",
    "JavaScript Practice",
    "JavaScript Playground",
    "JavaScript Challenges",
    "JavaScript Projects",
    "JavaScript Interview Questions",
    "Online JavaScript Editor",
    "Mock Interview",
    "ScriptCrush",
  ],

  authors: [
    {
      name: "ScriptCrush",
    },
  ],

  creator: "ScriptCrush",

  publisher: "ScriptCrush",

  category: "Education",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },

  openGraph: {
    title:
      "ScriptCrush – Learn JavaScript with Interactive Tutorials, Practice & Projects",

    description:
      "Learn JavaScript through interactive tutorials, coding challenges, debugging exercises, projects and mock interviews.",

    url: "https://scriptcrush.vercel.app",

    siteName: "ScriptCrush",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ScriptCrush",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "ScriptCrush",

    description:
      "Master JavaScript with interactive tutorials, projects and coding challenges.",

    images: ["/og-image.png"],
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#060608",
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "ScriptCrush",
    url: "https://scriptcrush.vercel.app",
    description:
      "Interactive JavaScript learning platform with tutorials, coding challenges, projects and mock interviews.",
    inLanguage: "en",
  };

  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="font-inter bg-[#060608] text-white antialiased min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />

        {children}
      </body>
    </html>
  );
}