export type Contestant = {
  id: number;
  slug: string;
  name: string;
  bio: string;
  profileImage: {
    src: string;
    width: number;
    height: number;
    hint: string;
  };
  galleryImages: {
    src: string;
    width: number;
    height: number;
    hint: string;
  }[];
};

export type ScheduleItem = {
  time: string;
  event: string;
  description: string;
};

export const contestants: Contestant[] = [
  {
    id: 1,
    slug: "amina-al-jabi",
    name: "Amina Al-Jabi",
    bio: "A passionate advocate for environmental conservation, Amina is a recent botany graduate. She hopes to use the pageant platform to promote sustainable living and community gardening projects throughout Raffia City.",
    profileImage: { src: "https://picsum.photos/seed/contestant1/500/750", width: 500, height: 750, hint: "woman smiling" },
    galleryImages: [
      { src: "https://picsum.photos/seed/gallery1a/800/600", width: 800, height: 600, hint: "woman outdoors" },
      { src: "https://picsum.photos/seed/gallery1b/800/600", width: 800, height: 600, hint: "fashion portrait" },
      { src: "https://picsum.photos/seed/gallery1c/800/600", width: 800, height: 600, hint: "elegant dress" },
    ],
  },
  {
    id: 2,
    slug: "bella-chen",
    name: "Bella Chen",
    bio: "A talented musician and composer, Bella believes in the power of music to heal and unite. She has performed at numerous charity events and dreams of opening a music school for underprivileged children.",
    profileImage: { src: "https://picsum.photos/seed/contestant2/500/750", width: 500, height: 750, hint: "woman portrait" },
    galleryImages: [
      { src: "https://picsum.photos/seed/gallery2a/800/600", width: 800, height: 600, hint: "woman playing piano" },
      { src: "https://picsum.photos/seed/gallery2b/800/600", width: 800, height: 600, hint: "glamorous woman" },
      { src: "https://picsum.photos/seed/gallery2c/800/600", width: 800, height: 600, hint: "city fashion" },
    ],
  },
  {
    id: 3,
    slug: "chloe-davis",
    name: "Chloe Davis",
    bio: "An aspiring architect, Chloe is fascinated by the blend of modern and traditional design. Her goal is to create beautiful, functional, and sustainable public spaces that reflect the unique spirit of Raffia City.",
    profileImage: { src: "https://picsum.photos/seed/contestant3/500/750", width: 500, height: 750, hint: "woman posing" },
    galleryImages: [
      { src: "https://picsum.photos/seed/gallery3a/800/600", width: 800, height: 600, hint: "woman city" },
      { src: "https://picsum.photos/seed/gallery3b/800/600", width: 800, height: 600, hint: "stylish woman" },
      { src: "https://picsum.photos/seed/gallery3c/800/600", width: 800, height: 600, hint: "woman architecture" },
    ],
  },
  {
    id: 4,
    slug: "daniela-rodriguez",
    name: "Daniela Rodriguez",
    bio: "A culinary artist with a flair for fusion cuisine, Daniela owns a small but popular bistro. She champions local producers and aims to put Raffia City on the map as a top food destination.",
    profileImage: { src: "https://picsum.photos/seed/contestant4/500/750", width: 500, height: 750, hint: "woman smiling" },
    galleryImages: [
      { src: "https://picsum.photos/seed/gallery4a/800/600", width: 800, height: 600, hint: "woman cooking" },
      { src: "https://picsum.photos/seed/gallery4b/800/600", width: 800, height: 600, hint: "fashionable portrait" },
      { src: "https://picsum.photos/seed/gallery4c/800/600", width: 800, height: 600, hint: "elegant pose" },
    ],
  },
  {
    id: 5,
    slug: "eliza-vaughn",
    name: "Eliza Vaughn",
    bio: "With a degree in journalism, Eliza is committed to telling the stories that matter. She currently works as a reporter for a local news outlet and is passionate about investigative journalism and community storytelling.",
    profileImage: { src: "https://picsum.photos/seed/contestant5/500/750", width: 500, height: 750, hint: "woman portrait" },
    galleryImages: [
      { src: "https://picsum.photos/seed/gallery5a/800/600", width: 800, height: 600, hint: "woman professional" },
      { src: "https://picsum.photos/seed/gallery5b/800/600", width: 800, height: 600, hint: "woman writing" },
      { src: "https://picsum.photos/seed/gallery5c/800/600", width: 800, height: 600, hint: "glamour shot" },
    ],
  },
  {
    id: 6,
    slug: "fatima-khan",
    name: "Fatima Khan",
    bio: "A dedicated social worker, Fatima focuses on youth empowerment and education. She runs a mentorship program that connects young people with local professionals, fostering skills and confidence for a brighter future.",
    profileImage: { src: "https://picsum.photos/seed/contestant6/500/750", width: 500, height: 750, hint: "woman posing" },
    galleryImages: [
      { src: "https://picsum.photos/seed/gallery6a/800/600", width: 800, height: 600, hint: "woman community" },
      { src: "https://picsum.photos/seed/gallery6b/800/600", width: 800, height: 600, hint: "professional portrait" },
      { src: "https://picsum.photos/seed/gallery6c/800/600", width: 800, height: 600, hint: "woman elegant" },
    ],
  },
];

export const schedule: ScheduleItem[] = [
    {
        time: "6:00 PM",
        event: "Doors Open & Red Carpet Arrivals",
        description: "Guests arrive, mingle, and walk the red carpet."
    },
    {
        time: "7:00 PM",
        event: "Opening Number",
        description: "An energetic performance by all our talented contestants."
    },
    {
        time: "7:30 PM",
        event: "Swimsuit Competition",
        description: "Contestants showcase their confidence and physical fitness."
    },
    {
        time: "8:15 PM",
        event: "Evening Gown Competition",
        description: "Elegance and poise take center stage in this classic segment."
    },
    {
        time: "9:00 PM",
        event: "Final Question & Answer",
        description: "The top five finalists answer questions from our esteemed judges."
    },
    {
        time: "9:45 PM",
        event: "Crowning Ceremony",
        description: "The moment of truth: a new queen is crowned."
    }
];
