import { GalleryItem, ExploreTopic, TimelineEvent } from "./types";

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "manuscript",
    title: "The Aryabhatiya Palm-Leaf Treatise",
    category: "Literature",
    description: "An ancient Sanskrit writing in poetic verse form containing 121 verses. Divided into four critical sections: Gitikapada, Ganitapada, Kalakriyapada, and Golapada. Each palm leaf was meticulously etched with a iron stylus and inked.",
    imageUrl: "manuscript"
  },
  {
    id: "satellite",
    title: "India's First Satellite: Aryabhata (1975)",
    category: "Space Science",
    description: "Named in honor of the legendary 5th-century astronomer. Launched by India on April 19, 1975, this spacecraft conducted crucial technological and chemical experiments in X-ray astronomy, aeronomy, and solar physics, marking India's entry into the space age.",
    imageUrl: "satellite"
  },
  {
    id: "observatory",
    title: "The Ancient Observatory at Kusumapura",
    category: "Archaeology",
    description: "Reconstructed vision of the ancient scientific hub near Patliputra (Patna), where Aryabhata designed the 'Gola-Yantra' (Armillary Sphere), sundials (Shanku), and celestial shadow trackers to align physical coordinates with mathematical values.",
    imageUrl: "observatory"
  },
  {
    id: "eclipse-model",
    title: "Geometric Sun-Moon Alignment Board",
    category: "Astronomy",
    description: "A spatial shadow projection demonstrating solar and lunar eclipses. This math-driven model mathematically proved that eclipses are merely intersecting celestial shadows (Earth's conical shadow) instead of celestial demonic interference.",
    imageUrl: "eclipse"
  }
];

export const EXPLORE_TOPICS: ExploreTopic[] = [
  {
    id: "pi",
    title: "Precision Calculation of Pi (π)",
    description: "In Ganitapada Verse 10, Aryabhata calculated the approximate value of Pi with high-accuracy. His formulation states: Add 4 to 100, multiply by 8, and add 62,000. For a circle of diameter 20,000, the circumference is approximately 62,832. This resolves to 3.1416, which layed the foundation of geometric calculations.",
    codeSnippet: `// Aryabhata's Pi formulation (Verse 10)
function calculateAryabhataPi(): number {
  const diameter = 20000;
  const circumference = ((100 + 4) * 8) + 62000;
  return circumference / diameter; // Output: 3.1416
}`,
    iconName: "Binary",
    category: "mathematics"
  },
  {
    id: "place-value",
    title: "Place-Value & The Concept of Zero",
    description: "Aryabhata formalized the base-10 decimal system and utilized the word 'kha' to represent local voids and placeholders, which directly paved the way for our modern binary calculations and zero. He recorded large numerical parameters using an elegant Sanskrit syllabic alphabet scheme.",
    codeSnippet: `// Base-10 exponential multiplier
function getPlaceValue(power: number): number {
  return Math.pow(10, power); // 1, 10, 100, 1000...
}`,
    iconName: "Hash",
    category: "mathematics"
  },
  {
    id: "trigonometry",
    title: "Sine Table (Ardhajya) & Versine",
    description: "Aryabhata created the first rigorous sine table, calculating half-chords (Ardhajya) for arcs divided into intervals of 3 degrees 45 minutes. He defined three basic concepts: Jya (sine), Kojya (cosine), and Otkramajya (versine), which were later translated to Arabic and Latin.",
    codeSnippet: `// Sine Table Intervals (3° 45')
const INTERVAL_MINUTES = 225; // 3.75 degrees
function getJya(angleDegrees: number): number {
  return Math.sin(angleDegrees * Math.PI / 180);
}`,
    iconName: "Compass",
    category: "mathematics"
  },
  {
    id: "earth-spin",
    title: "Diurnal Rotation of the Earth",
    description: "Aryabhata postulated that Earth is a rotating spherical sphere spinning on its own axis, creating day and night. He wrote: 'Just as a person inside a fast-bound ship moving downstream sees stationary buildings moving backward, so does a static starfield appear moving westward of Kusumapura.'",
    codeSnippet: `// Earth Axle Rotation Simulator
interface EarthState {
  rotationProgress: number; // 0 to 360 degrees
  localTime: string; // Day or Night
}
function updateRotation(state: EarthState): EarthState {
  const next = (state.rotationProgress + 15) % 360;
  return {
    rotationProgress: next,
    localTime: (next > 90 && next < 270) ? "NIGHT" : "DAY"
  };
}`,
    iconName: "Globe",
    category: "astronomy"
  },
  {
    id: "eclipses",
    title: "The Physics of Shadows & Eclipses",
    description: "Breaking with ancient myths claiming heavenly eclipses were created by Rahu/Ketu devouring the lights, Aryabhata calculated that the moon is non-luminous, reflecting sunlight, and solar/lunar eclipses occur when Earth casts a conical shadow or Moon aligns inline with Sun.",
    codeSnippet: `// Conic Shadow Eclipse Calculation
interface CelestialAlignment {
  sunPosition: number; // orbital coordinates
  moonPosition: number;
  earthPosition: number;
}
function checkEclipse(align: CelestialAlignment): "NONE" | "SOLAR" | "LUNAR" {
  if (Math.abs(align.moonPosition - align.sunPosition) < 0.05) {
    return "SOLAR"; // moon is blockading physical light rays
  } else if (Math.abs(align.moonPosition - (align.earthPosition + 180) % 360) < 0.05) {
    return "LUNAR"; // moon enters volumetric Earth cone shadow
  }
  return "NONE";
}`,
    iconName: "Moon",
    category: "astronomy"
  }
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: "476 CE",
    title: "Birth of Aryabhata",
    description: "Born in Ashmaka (geographic records point to either Central India or the ancient southern kingdoms). He later traveled north to Kusumapura (capital of the Gupta empire).",
    location: "Ashmaka"
  },
  {
    year: "499 CE",
    title: "Authoring of the 'Aryabhatiya'",
    description: "At the young age of only 23, Aryabhata authored his magnum opus, summarizing mathematics, geometry, sine tables, solar calender dynamics, and solar system parameters, writing entirely in Sanskrit verse.",
    location: "Kusumapura (Patna)"
  },
  {
    year: "510 CE",
    title: "Creation of the 'Arya-Siddhanta'",
    description: "A prominent guide for daily calculations, describing astrological instruments (water clocks, gnomon, flag structures) and celestial calendar scheduling. Unfortunately, mostly survived via arabic translations.",
    location: "Kusumapura"
  },
  {
    year: "550 CE & Beyond",
    title: "Astronomical Legacy & Global Influence",
    description: "Aryabhata's equations were translated into Arabic in the 8th century, significantly influencing Al-Khwarizmi (father of Algebra), and eventually spreading to Spain and Renaissance Europe, where they changed heliocentric models.",
    location: "Global"
  }
];

export const SUGGESTED_QUESTIONS = [
  "What is Aryabhata's calculation for Pi?",
  "How did Aryabhata explain solar eclipses?",
  "Tell me about the boat analogy of Earth's rotation.",
  "Which chapters are in the Aryabhatiya book?",
  "At what age and when did he write his main treatise?",
  "How was India's first space satellite related to him?"
];
