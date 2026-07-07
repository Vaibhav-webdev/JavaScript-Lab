import React from 'react'
import InterviewPage from './components/InterView'

export const metadata = {
  title: "JavaScript Mock Interview | Real-Time Coding Interview Practice",
  description:
    "Prepare for JavaScript developer interviews with real-time mock interviews on ScriptCrush. Solve randomly generated bug-fixing challenges under a timer, improve debugging skills, and practice coding like a real frontend interview.",

  keywords: [
    "JavaScript mock interview",
    "JavaScript interview practice",
    "JavaScript interview questions",
    "JavaScript coding interview",
    "Frontend interview practice",
    "Frontend developer interview",
    "JavaScript debugging",
    "JavaScript bug fixing",
    "Coding interview simulator",
    "Programming interview",
    "JavaScript coding challenges",
    "JavaScript assessment",
    "JavaScript online practice",
    "Technical interview preparation",
    "JavaScript developer interview",
    "ScriptCrush interview",
  ],

  alternates: {
    canonical: "/interview",
  },

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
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
    title: "JavaScript Mock Interview | ScriptCrush",
    description:
      "Practice real JavaScript mock interviews with timed bug-fixing challenges. Improve debugging skills, coding speed, and interview confidence.",

    url: "/interview",

    siteName: "ScriptCrush",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "/og/interview.png",
        width: 1200,
        height: 630,
        alt: "ScriptCrush JavaScript Mock Interview",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "JavaScript Mock Interview | ScriptCrush",

    description:
      "Solve real JavaScript debugging challenges in a timed mock interview and prepare for frontend developer interviews.",

    creator: "@scriptcrush",

    images: ["/og/interview.png"],
  },
};

export default function InterViewScreen () {
  return (
    <InterviewPage />
  )
}
