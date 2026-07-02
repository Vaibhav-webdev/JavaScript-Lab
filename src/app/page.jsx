import Navbar from "./components/common/Navbar";
import Hero from "./components/Hero";
import FeaturesSection from "./components/FeatureSection";
import LearningPathComponent from "./components/LearningPathSection";
import LivePlayground from "./components/LivePlaygroundSection";
import CallToAction from "./components/CallToActionSection";
import Footer from "./components/common/Footer";

export const metadata = {
  title:
    "ScriptCrush – Learn JavaScript with Interactive Tutorials, Practice & Mock Interviews",

  description:
    "Master JavaScript from beginner to advanced with interactive tutorials, coding practice, online code editor, debugging challenges, mini projects, and mock interviews. Learn by building on ScriptCrush.",

  keywords: [
    "JavaScript",
    "Learn JavaScript",
    "JavaScript Tutorial",
    "JavaScript Practice",
    "JavaScript Playground",
    "JavaScript Interview Questions",
    "JavaScript Challenges",
    "JavaScript Online Compiler",
    "JavaScript Course",
    "JavaScript Exercises",
    "JavaScript Projects",
    "JavaScript Debugging",
    "Frontend Development",
    "ES6",
    "Async Await",
    "Promises",
    "Closures",
    "Event Loop",
    "ScriptCrush"
  ],

  alternates: {
    canonical: "https://scriptcrush.vercel.app"
  },

  openGraph: {
    title:
      "ScriptCrush – Master JavaScript with Interactive Learning",

    description:
      "Learn JavaScript by coding. Practice challenges, solve bugs, build projects, and prepare for interviews—all in one platform.",

    url: "https://scriptcrush.vercel.app",

    siteName: "ScriptCrush",

    locale: "en_US",

    type: "website"
  },

  twitter: {
    card: "summary_large_image",

    title:
      "ScriptCrush – Learn JavaScript Smarter",

    description:
      "Interactive JavaScript learning platform with tutorials, playground, projects and interview preparation."
  },

  robots: {
    index: true,
    follow: true
  }
};

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <FeaturesSection />
      <LearningPathComponent />
      <LivePlayground />
      <CallToAction />
      <Footer />
    </main>
  );
}
