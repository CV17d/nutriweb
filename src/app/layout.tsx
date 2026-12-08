import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import Navbar from "../components/Navbar";
import HistoryBackHandler from "../components/HistoryBackHandler";
import CookieBanner from "../components/CookieBanner";
import Analytics from "../components/Analytics";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://andresburbanonutricionista.com'),
  title: {
    default: 'Andrés Burbano | Nutricionista Clínico en Quito y Online',
    template: '%s | Andrés Burbano Nutricionista',
  },
  description: 'Consulta nutricional personalizada, planes clínicos y hábitos sostenibles en Quito y online. Agenda tu primera consulta gratuita.',
  keywords: [
    'Nutricionista en Quito',
    'Nutricionista Quito',
    'Nutricionista clínico Quito',
    'Nutricionista Ecuador',
    'Consulta nutricional online',
    'Planes de alimentación Quito',
    'Andrés Burbano Nutricionista',
  ],
  authors: [{ name: "Andrés Burbano" }],
  creator: "Andrés Burbano",
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Andrés Burbano | Nutricionista Clínico en Quito y Online',
    description: 'Consulta nutricional personalizada y planes clínicos en Quito y online. Agenda tu cita gratuita.',
    url: 'https://andresburbanonutricionista.com',
    siteName: 'Andrés Burbano Nutricionista',
    locale: 'es_EC',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Andrés Burbano Nutricionista - Planes y Citas Online',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Andrés Burbano | Nutricionista Clínico en Quito y Online',
    description: 'Consulta nutricional personalizada y planes clínicos en Quito y online. Agenda tu cita gratuita.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon.png', sizes: '512x512', type: 'image/png' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: [
      { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
  },
  verification: {
    google: "KzURVakMbwY63jq7nCUYa0Sc0vIUQnqFO3vcjqL1dbc",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["MedicalBusiness", "Physician"],
  "@id": "https://andresburbanonutricionista.com/#physician",
  "name": "Andrés Burbano | Nutricionista Deportivo y Clínico",
  "alternateName": "Andrés Burbano Nutricionista",
  "url": "https://andresburbanonutricionista.com",
  "logo": "https://andresburbanonutricionista.com/icon.png",
  "image": "https://andresburbanonutricionista.com/icon.png",
  "description": "Consulta nutricional deportiva y clínica personalizada presencial en Quito y online para optimización de composición corporal y salud.",
  "medicalSpecialty": ["Dietetics", "SportsMedicine"],
  "areaServed": [
    {
      "@type": "City",
      "name": "Quito",
    },
    {
      "@type": "Country",
      "name": "Ecuador",
    },
  ],
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Quito",
    "addressRegion": "Pichincha",
    "addressCountry": "EC",
  },
  "priceRange": "$$",
  "potentialAction": {
    "@type": "ReserveAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://andresburbanonutricionista.com/citas/gratis",
      "actionPlatform": [
        "http://schema.org/DesktopWebPlatform",
        "http://schema.org/MobileWebPlatform",
      ],
    },
    "result": {
      "@type": "Reservation",
      "name": "Consulta Nutricional de Valoración Gratuita",
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-brand-light text-brand-navy selection:bg-brand-electric/20 selection:text-brand-electric">
        <HistoryBackHandler />
        <Navbar />
        {children}
        <CookieBanner />
        <Analytics />
      </body>
    </html>
  );
}
