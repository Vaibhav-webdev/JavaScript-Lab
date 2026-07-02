import React from 'react'
import LearnPage from './components/learn'

export const metadata = {
  title: "Learn JavaScript | Complete JavaScript Tutorial, Practice & Projects",

  description:
    "Learn JavaScript from beginner to advanced with ScriptCrush. Explore 40+ JavaScript topics, hands-on coding exercises, debugging challenges, mini projects, and an interactive learning path to master modern JavaScript.",

  keywords: [
    "Learn JavaScript",
    "JavaScript Tutorial",
    "JavaScript Course",
    "JavaScript Guide",
    "JavaScript Basics",
    "Advanced JavaScript",
    "Modern JavaScript",
    "JavaScript Programming",
    "JavaScript Concepts",
    "JavaScript Practice",
    "JavaScript Exercises",
    "JavaScript Challenges",
    "JavaScript Debugging",
    "JavaScript Bug Fixing",
    "JavaScript Projects",
    "Mini JavaScript Projects",
    "JavaScript Examples",
    "JavaScript Coding",
    "JavaScript Learning Path",
    "JavaScript Roadmap",
    "JavaScript Interview Preparation",
    "Frontend JavaScript",
    "ES6 Tutorial",
    "JavaScript Online",
    "Master JavaScript",
    "JavaScript for Beginners",
    "JavaScript Notes",
    "JavaScript Study Material",
    "ScriptCrush"
  ],

  alternates: {
    canonical: "/learn",
  },

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },

  applicationName: "ScriptCrush",

  category: "Education",

  classification: "Programming Education",

  authors: [
    {
      name: "ScriptCrush",
    },
  ],

  creator: "ScriptCrush",

  publisher: "ScriptCrush",

  referrer: "origin-when-cross-origin",

  openGraph: {
    title:
      "Learn JavaScript | Complete JavaScript Tutorial & Practice | ScriptCrush",

    description:
      "Master JavaScript with structured lessons, coding challenges, debugging exercises, and real-world mini projects. Learn JavaScript step by step with ScriptCrush.",

    url: "/learn",

    siteName: "ScriptCrush",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "/og/learn.png",
        width: 1200,
        height: 630,
        alt: "Learn JavaScript on ScriptCrush",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Learn JavaScript | ScriptCrush",

    description:
      "40+ JavaScript lessons, coding exercises, debugging challenges, and mini projects to help you master JavaScript.",

    creator: "@scriptcrush",

    images: ["/og/learn.png"],
  },
};

export default function LearningPage() {
  return (
    <LearnPage />
  )
}
