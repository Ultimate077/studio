export type Contestant = {
  id: number;
  slug: string;
  name: string;
  profile: {
    introduction: string;
    ambitions: string;
    communityInvolvement: string;
  };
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
    profile: {
      introduction: "A passionate advocate for environmental conservation, Amina is a recent botany graduate. She hopes to use the pageant platform to promote sustainable living and community gardening projects throughout Raffia City.",
      ambitions: "Looking to the future, Amina plans to establish a non-profit organization dedicated to urban greening. Her goal is to create rooftop gardens on public buildings, providing fresh produce for local communities and beautifying the cityscape.",
      communityInvolvement: "Amina is deeply rooted in her community, volunteering weekly at the Raffia City Botanical Gardens. She leads educational workshops for children, teaching them about native plant species and the importance of biodiversity in their own backyards."
    },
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
    profile: {
      introduction: "A talented musician and composer, Bella believes in the power of music to heal and unite. She has performed at numerous charity events and dreams of opening a music school for underprivileged children.",
      ambitions: "Bella's primary ambition is to make music education accessible to all. She is currently developing a business plan for a mobile music bus that will travel to underserved neighborhoods, offering free instrument lessons and music theory classes.",
      communityInvolvement: "Every weekend, Bella volunteers at a local senior center, where she plays the piano and leads sing-alongs. She finds immense joy in connecting with the elderly residents, sharing stories and creating moments of happiness through music."
    },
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
    profile: {
      introduction: "An aspiring architect, Chloe is fascinated by the blend of modern and traditional design. Her goal is to create beautiful, functional, and sustainable public spaces that reflect the unique spirit of Raffia City.",
      ambitions: "Chloe hopes to one day lead a major urban renewal project in the city's historic district. Her vision is to preserve the architectural heritage while integrating modern, eco-friendly technologies to create vibrant, livable spaces for future generations.",
      communityInvolvement: "Chloe volunteers with 'Habitat for Humanity,' lending her design skills to help build affordable housing. She believes that good design should be a right, not a privilege, and works tirelessly to create dignified homes for families in need."
    },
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
    profile: {
      introduction: "A culinary artist with a flair for fusion cuisine, Daniela owns a small but popular bistro. She champions local producers and aims to put Raffia City on the map as a top food destination.",
      ambitions: "Daniela's dream is to earn a Michelin star for her bistro, not just for the prestige, but as a testament to the quality of Raffia City's local ingredients. She also plans to write a cookbook celebrating the region's culinary heritage.",
      communityInvolvement: "Once a month, Daniela hosts free cooking classes for low-income families at her bistro. She teaches them how to prepare nutritious, budget-friendly meals using locally sourced produce, empowering them to eat healthily and sustainably."
    },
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
    profile: {
      introduction: "With a degree in journalism, Eliza is committed to telling the stories that matter. She currently works as a reporter for a local news outlet and is passionate about investigative journalism and community storytelling.",
      ambitions: "Eliza aims to produce a documentary series that shines a light on the unsung heroes of Raffia City. Her goal is to give a voice to the voiceless and foster a deeper sense of connection and understanding among residents.",
      communityInvolvement: "She volunteers her time to teach media literacy workshops at local high schools. Eliza is passionate about helping young people become critical consumers of information and responsible digital citizens in an increasingly complex world."
    },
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
    profile: {
      introduction: "A dedicated social worker, Fatima focuses on youth empowerment and education. She runs a mentorship program that connects young people with local professionals, fostering skills and confidence for a brighter future.",
      ambitions: "Fatima's long-term goal is to secure funding to expand her mentorship program city-wide. She envisions a future where every young person in Raffia City has access to a mentor who can guide and support them in achieving their dreams.",
      communityInvolvement: "In addition to her mentorship program, Fatima organizes an annual 'Career Day' for local teens. She brings in professionals from various fields to share their experiences and inspire the next generation of leaders in her community."
    },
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
