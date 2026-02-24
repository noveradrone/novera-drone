export type PortfolioItem = {
  id: number;
  title: string;
  category: "Mariage" | "Domaine" | "Evenement" | "Paysage";
  image: string;
  video?: string;
};

export const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: "Mariage au bord de mer",
    category: "Mariage",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=80",
    video: "https://player.vimeo.com/video/76979871"
  },
  {
    id: 2,
    title: "Domaine de reception",
    category: "Domaine",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1400&q=80"
  },
  {
    id: 3,
    title: "Festival prive",
    category: "Evenement",
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1400&q=80"
  },
  {
    id: 4,
    title: "Lignes de cote normandes",
    category: "Paysage",
    image: "/images/instagram/instagram-02.jpg"
  },
  {
    id: 5,
    title: "Ceremonie en domaine",
    category: "Mariage",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1400&q=80"
  },
  {
    id: 6,
    title: "Salle premium",
    category: "Domaine",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1400&q=80"
  }
];

export const services = [
  {
    title: "Mariage",
    description: "Plans aeriens cinematographiques de la ceremonie, du lieu et des moments signatures.",
    details: ["Repérage météo et lumière", "Captation 4K stabilisée", "Montage teaser social media"]
  },
  {
    title: "Domaine / Salle de reception",
    description: "Valorisez votre lieu avec des plans immersifs pour site web, ads et brochure premium.",
    details: ["Photos HDR optimisées web", "Plans FPV lents et élégants", "Livraison branding-ready"]
  },
  {
    title: "Agence immobiliere",
    description: "Valorisation aérienne de biens et programmes immobiliers.",
    details: ["Plans 4K stabilisés", "Photos aériennes HD", "Mise en valeur du terrain et de l’environnement"]
  },
  {
    title: "Entreprise / Promotion",
    description: "Contenus aeriens premium pour mettre en avant marque, site industriel ou immobilier.",
    details: ["Storyboard orienté conversion", "Etalonnage haut de gamme", "Exports vertical/horizontal"]
  }
];

export const testimonials = [
  {
    name: "Clara & Hugo",
    quote:
      "La video drone de notre mariage est incroyable. Chaque plan est elegant, fluide et emotionnel.",
    rating: 5
  },
  {
    name: "Domaine des Falaises",
    quote:
      "Depuis la publication des images Novera Drone, nos demandes de visite ont fortement augmenté.",
    rating: 5
  },
  {
    name: "Agence Event Horizon",
    quote:
      "Equipe rigoureuse, sécurisée et créative. Le rendu final dépasse clairement nos attentes.",
    rating: 5
  }
];

export const faqItems = [
  {
    q: "Avez-vous les autorisations drone nécessaires ?",
    a: "Oui, chaque vol est réalisé selon la réglementation en vigueur avec préparation des déclarations requises selon la zone."
  },
  {
    q: "Que se passe-t-il en cas de météo défavorable ?",
    a: "Nous prévoyons un plan de replis et un nouveau créneau de vol sécurisé pour garantir la qualité des images."
  },
  {
    q: "Comment garantissez-vous la sécurité ?",
    a: "Analyse de risque, briefing sur site, distance de sécurité et matériel redondant font partie de notre protocole systématique."
  },
  {
    q: "Quel est le délai de livraison ?",
    a: "Selon le format livré, comptez en général entre 5 et 10 jours ouvrés après la prestation."
  }
];

export const instagramMock = [
  "/images/instagram/instagram-01.jpg",
  "/images/instagram/instagram-02.jpg",
  "/images/instagram/instagram-03.jpg"
];
