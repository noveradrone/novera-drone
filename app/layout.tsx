import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://noveradrone.fr";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Novera Drone | Photo et vidéo aérienne mariage en Normandie",
  description:
    "Novera Drone réalise des photos et vidéos aériennes premium pour mariages, domaines et événements en Manche, Orne et Calvados.",
  keywords: [
    "Photographe drone mariage Manche",
    "Vidéo drone Calvados",
    "Drone mariage Normandie",
    "Drone Orne",
    "Prise de vue aérienne mariage"
  ],
  openGraph: {
    title: "Novera Drone",
    description: "L'art de capturer vos moments depuis le ciel.",
    url: siteUrl,
    siteName: "Novera Drone",
    locale: "fr_FR",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Novera Drone",
    description: "Photo et vidéo aérienne premium en Normandie."
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Novera Drone",
    description: "Photo et vidéo aérienne premium pour mariages et événements en Normandie",
    areaServed: ["Manche", "Orne", "Calvados"],
    telephone: "+33 6 00 00 00 00",
    url: siteUrl,
    sameAs: ["https://www.instagram.com/noveradrone?igsh=NXdqOWZoMzVlcnRj&utm_source=qr"]
  };

  return (
    <html lang="fr" className="dark" suppressHydrationWarning>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
