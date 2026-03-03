import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

export type StoryChoice = {
  text: string;
  nextNodeId: number;
};

export type MiniGame = {
  type: 'puzzle' | 'drawing';
  prompt: string;
  onCompleteNextNodeId: number;
}

export type StoryNode = {
  id: number;
  text: string;
  imageId: ImagePlaceholder['id'];
  videoUrl?: string;
  subtitleUrl?: string;
  narration?: string;
  choices?: StoryChoice[];
  minigame?: MiniGame;
  isEnd?: boolean;
};

export type Story = {
  id: string;
  title: string;
  description: string;
  ageRange: string;
  coverImageId: ImagePlaceholder['id'];
  characters: string[];
  tags: string[];
  nodes: Record<number, StoryNode>;
  startNodeId: number;
};

export const stories: Story[] = [
  {
    id: 'space-quest',
    title: "Ebrar's Tea Garden Adventure",
    description: "Ebrar's amazing adventure in the tea gardens of Turkey, discovering courage.",
    ageRange: '4-6',
    coverImageId: 'ebrars-tea-garden-adventure-cover',
    characters: ['Ebrar', 'Grandpa Mustafa', 'Luna the firefly', 'Grumpy Squirrel'],
    tags: ['Adventure', 'Family', 'Magic'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: "One sunny morning, Ebrar arrived at Grandpa Mustafa's tea garden, excited for adventure. Grandpa Mustafa showed Ebrar how to carefully pick the fresh green tea leaves. Suddenly, a tiny glowing firefly named Luna fluttered around Ebrar, inviting him deeper. Ebrar followed Luna through a secret winding path, feeling a little nervous but excited. They arrived at a beautiful clearing with a sparkling waterfall and colourful butterflies, but a small grumpy squirrel was guarding a special rare tea plant. Ebrar remembered Grandpa's kindness, offering the squirrel a delicious berry. The squirrel happily took the berry letting Ebrar admire the rare tea plant. With newfound courage, Ebrar returned to Grandpa Mustafa sharing his amazing discovery. Ebrar learned that kindness and courage always lead to wonderful adventures.",
        imageId: 'ebrars-tea-garden-adventure-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOVOb3n3bq2',
        subtitleUrl: '/subtitles/ebrars-tea-garden-adventure.vtt',
        isEnd: true,
      },
    },
  },
  {
    id: 'magic-forest',
    title: 'Digital Enchantment',
    description: 'Uncover the secrets of a digital enchantment and its quirky inhabitants.',
    ageRange: '4-6',
    coverImageId: 'enchanted-forest-cover',
    characters: ['Liam', 'Willow'],
    tags: ['Fantasy', 'Magic'],
    startNodeId: 1,
    nodes: {
       1: {
        id: 1,
        text: 'Liam stepped into the screen of his tablet and found himself in a forest where the trees were made of glowing neon circuits. He met Willow, a digital sprite who could turn binary code into sparkling butterflies. Together, they navigated a maze of light, solving puzzles to restore color to the faded pixels of the forest. By working together, they learned that magic exists even in the digital world.',
        imageId: 'enchanted-forest-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOee1UnZjlq',
        isEnd: true,
      },
    },
  },
    {
    id: 'lilys-big-surprise',
    title: "Lily's Big Surprise",
    description: 'Lily plans a surprise party for her friend.',
    ageRange: '4-6',
    coverImageId: 'lilys-big-surprise-cover',
    characters: ['Lily', 'Leo'],
    tags: ['Friendship', 'Party'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'lilys-big-surprise-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOnVoPn3zAD',
        isEnd: true,
      },
    },
  },
  {
    id: 'unicorn-quest',
    title: "The Island of Lost Light",
    description: "A mysterious island filled with secrets and glowing wonders.",
    ageRange: 'all',
    coverImageId: 'island-of-lost-light-cover',
    characters: ['Aria', 'Sparkle'],
    tags: ['Adventure', 'Mystery'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'island-of-lost-light-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOnVDcn3zAg',
        isEnd: true,
      },
    },
  },
  {
    id: 'alphabet-adventure',
    title: 'The Alphabet Adventure',
    description: 'Journey through a land of letters to solve a word puzzle.',
    ageRange: '4-6',
    coverImageId: 'alphabet-adventure-cover',
    characters: ['Alex', 'Owl'],
    tags: ['Educational', 'Puzzle'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'You find a colorful land where letters are alive! A wise owl tells you that to open the magic gate, you must find the letters C, A, and T.',
        imageId: 'alphabet-adventure-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOnVDen3zAd',
        choices: [
          { text: 'Look for the letter C', nextNodeId: 2 },
        ],
      },
      2: {
        id: 2,
        text: 'You found the letter C hiding behind a cloud! Now for the next one.',
        imageId: 'alphabet-adventure-cover',
        isEnd: true,
      },
    },
  },
    {
    id: 'ruby-red-adventure',
    title: 'Ruby Red Adventure',
    description: 'Elif discovers the vibrant color red on a magical adventure.',
    ageRange: '4',
    coverImageId: 'ruby-red-adventure-cover',
    characters: ['Elif', 'Pip'],
    tags: ['3D Animated Movie', 'Magic'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'In a dusty attic, you discover a pair of sparkling ruby red shoes. You try them on, and suddenly, you are whisked away to a magical forest!',
        imageId: 'ruby-red-adventure-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOnVD1n3zBV',
        choices: [
          { text: 'Explore the forest', nextNodeId: 2 },
        ],
      },
      2: {
        id: 2,
        text: 'You meet a friendly lion who has lost his courage. He asks for your help to find the Wizard of the Woods.',
        imageId: 'ruby-red-adventure-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'the-fishing-friends',
    title: 'The Fishing Friends',
    description: 'Two best friends spend a day by the lake and discover something magical.',
    ageRange: 'all',
    coverImageId: 'fishing-friends-cover',
    characters: ['Finn', 'Sam'],
    tags: ['Friendship', 'Outdoors'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'fishing-friends-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOnVD6n3zB2',
        isEnd: true,
      },
    },
  },
  {
    id: 'daisy-and-the-giant',
    title: 'Daisy and the Cherry River',
    description: 'Daisy discovers a river made of sweet cherries and magical ripples.',
    ageRange: 'all',
    coverImageId: 'daisy-and-the-giant-cover',
    characters: ['Daisy', 'Tilly the Turtle'],
    tags: ['Fantasy', 'Wonder'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'Daisy followed a trail of sweet-smelling blossoms until she found the legendary Cherry River. The water was a bright, sparkling red and tasted like the sunniest summer day. Along the banks, she met a friendly turtle named Tilly who invited her on a raft ride down the magical ripples. They floated past trees that grew candy-coated leaves and flowers that hummed happy tunes. Daisy learned that nature holds the sweetest surprises for those who follow their curiosity.',
        imageId: 'daisy-and-the-giant-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOee1bnZjQK',
        isEnd: true,
      },
    },
  },
  {
    id: 'a-brave-stand',
    title: 'A Gentle Breeze',
    description: 'Learn the courage to stand up for a new friend.',
    ageRange: '6-8',
    coverImageId: 'a-brave-stand-cover',
    characters: ['You', 'Alex'],
    tags: ['Life Lesson', 'Friendship'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'At the park, you see a new kid named Alex sitting alone. Some other kids are pointing and laughing. Alex looks sad.',
        imageId: 'a-brave-stand-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOee1xnZjIh',
        choices: [
          { text: 'Go and say hello to Alex', nextNodeId: 2 },
          { text: 'Ignore the situation', nextNodeId: 3 },
        ],
      },
      2: {
        id: 2,
        text: 'You walk over to Alex and say, "Hi, I like your cool shoes!" Alex smiles. You ask Alex to play, and soon you are both laughing. The other kids see you having fun and realize being mean is not fun at all. You made a new friend and helped someone feel welcome.',
        imageId: 'a-brave-stand-cover',
        isEnd: true,
      },
       3: {
        id: 3,
        text: 'You decide not to get involved and keep playing by yourself. Alex continues to sit alone, looking sad. Later, you wish you had done something to help.',
        imageId: 'a-brave-stand-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'bonis-big-apple',
    title: "Boni's Big Apple",
    description: "Boni the bear finds a giant apple and learns to share with his friends.",
    ageRange: '3-5',
    coverImageId: 'bonis-big-apple-cover',
    characters: ['Boni', 'Fox', 'Squirrel'],
    tags: ['Sharing', 'Animals'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'One sunny morning, Boni the bear found a huge, red apple. It was the biggest apple he had ever seen! "All for me!" he thought happily. But the apple was too big to carry.',
        imageId: 'bonis-big-apple-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOnVoMn3zz7',
        choices: [
          { text: 'Try to roll the apple home', nextNodeId: 2 },
          { text: 'Ask his friends for help', nextNodeId: 3 },
        ]
      },
      2: {
        id: 2,
        text: 'Boni pushed and pushed, but the apple only wiggled. It was too heavy! He was getting very tired.',
        imageId: 'bonis-big-apple-cover',
         choices: [
          { text: 'Ask his friends for help', nextNodeId: 3 },
        ]
      },
      3: {
        id: 3,
        text: 'Boni found his friends, a clever fox and a strong squirrel. "Can you help me?" he asked. Together, they rolled the giant apple to Boni\'s house. Boni sliced the apple and shared it with everyone. It was the crunchiest, sweetest apple ever, especially because he shared it with his friends.',
        imageId: 'bonis-big-apple-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'kind-bus-riders',
    title: 'The Kind Bus Riders',
    description: 'A story about everyday kindness in the city.',
    ageRange: 'all',
    coverImageId: 'kind-bus-riders-cover',
    characters: ['Milly', 'Bus Driver'],
    tags: ['Kindness', 'Community'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'kind-bus-riders-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOnVDln3zBO',
        isEnd: true,
      },
    },
  },
  {
    id: 'the-little-fox-and-the-star',
    title: 'The Little Fox and the Star',
    description: 'Ferdinand the fox wishes on a falling star.',
    ageRange: 'all',
    coverImageId: 'fox-star-cover',
    characters: ['Ferdinand', 'Twinkle'],
    tags: ['Wishes', 'Night Sky'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'fox-star-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOnVDon3zBE',
        isEnd: true,
      },
    },
  },
  {
    id: 'tommys-rainbow-journey',
    title: 'Tommy\'s Rainbow Journey',
    description: 'Tommy travels to the end of a rainbow to find its secret.',
    ageRange: 'all',
    coverImageId: 'tommys-rainbow-journey-cover',
    characters: ['Tommy', 'Rainbow Spirit'],
    tags: ['Colors', 'Adventure'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'tommys-rainbow-journey-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOnVDbn3zBN',
        isEnd: true,
      },
    },
  },
  {
    id: 'lunas-time-lantern',
    title: "Luna's Time Lantern",
    description: 'Luna finds an ancient lantern that can slow down time.',
    ageRange: 'all',
    coverImageId: 'lunas-time-lantern-cover',
    characters: ['Luna', 'Guardian of Time'],
    tags: ['Magic', 'Time Travel'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'lunas-time-lantern-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOnVDZn3zgU',
        isEnd: true,
      },
    },
  },
  {
    id: 'the-little-red-detective',
    title: 'The Little Red Detective',
    description: 'Rosie solves the mystery of the missing garden gnomes.',
    ageRange: 'all',
    coverImageId: 'the-little-red-detective-cover',
    characters: ['Rosie', 'Barnaby'],
    tags: ['Mystery', 'Detective'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'the-little-red-detective-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOnVD4n3zkQ',
        isEnd: true,
      },
    },
  },
  {
    id: 'leo-and-bolt',
    title: "Leo and Bolt's Big Idea",
    description: 'A boy and his robot build a machine that cleans the park.',
    ageRange: 'all',
    coverImageId: 'leo-and-bolt-cover',
    characters: ['Leo', 'Bolt'],
    tags: ['Robots', 'Invention'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'leo-and-bolt-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOnrjGn0khM',
        isEnd: true,
      },
    },
  },
  {
    id: 'peter-pan-sunken-city',
    title: 'Peter Pan and the Lost Treasure',
    description: 'Peter Pan and Tinkerbell search for treasure in a sunken city.',
    ageRange: 'all',
    coverImageId: 'peter-pan-sunken-city-cover',
    characters: ['Peter Pan', 'Tinkerbell'],
    tags: ['Fantasy', 'Adventure'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'peter-pan-sunken-city-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOnrj9n0k1C',
        isEnd: true,
      },
    },
  },
  {
    id: 'rios-mountain-journey',
    title: "Rio's Mountain Journey",
    description: 'Rio climbs the tallest peak to see the world from above.',
    ageRange: 'all',
    coverImageId: 'rios-mountain-journey-cover',
    characters: ['Rio', 'Kaya'],
    tags: ['Nature', 'Courage'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'Rio looked up at the Great Blue Mountain and took a deep breath. With his dog Kaya by his side, he hiked through whispering pines and over sparkling streams. When they reached the peak, the entire world looked like a beautiful patchwork quilt below them. Rio realized that every big journey starts with one small, brave step.',
        imageId: 'rios-mountain-journey-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOenDEnZ1Dz',
        isEnd: true,
      },
    },
  },
  {
    id: 'greece-and-eges-park-adventure',
    title: "Dino Park Adventure",
    description: 'Two friends discover a park where dinosaurs still roam.',
    ageRange: 'all',
    coverImageId: 'greece-ege-park-adventure-cover',
    characters: ['Greece', 'Ege'],
    tags: ['Friendship', 'Playtime'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'Greece and Ege were playing hide-and-seek when they found a hidden gate covered in ivy. Behind it was a park filled with friendly dinosaurs! A giant Brontosaurus helped them reach the highest slide, and a group of Triceratops joined them for a game of tag. They promised to keep the secret of the Dino Park forever.',
        imageId: 'greece-ege-park-adventure-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOenDdnZ1bU',
        isEnd: true,
      },
    },
  },
  {
    id: 'pistachio-and-sugars-adventure',
    title: "Pistachio and Sugar's Adventure",
    description: 'Two curious pets set off on a journey to the Treat Forest.',
    ageRange: 'all',
    coverImageId: 'pistachio-and-sugars-adventure-cover',
    characters: ['Pistachio', 'Sugar'],
    tags: ['Animals', 'Adventure'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'In a cozy kitchen, two curious pets named Pistachio and Sugar discover a map that leads to a legendary Treat Forest. They set off on a journey, encountering helpful forest friends and overcoming gentle obstacles. Along the way, they learn that friendship and teamwork make every adventure sweeter.',
        imageId: 'pistachio-and-sugars-adventure-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOnrjKn0k16',
        isEnd: true,
      },
    },
  },
  {
    id: 'sparkle-and-the-midnight-mango',
    title: 'Sparkle and the Midnight Mango',
    description: 'Sparkle the unicorn searches for the rare midnight mango.',
    ageRange: 'all',
    coverImageId: 'sparkle-and-the-midnight-mango-cover',
    characters: ['Sparkle', 'Mango'],
    tags: ['Magic', 'Fruit'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'sparkle-and-the-midnight-mango-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOnVDKn3zpt',
        isEnd: true,
      },
    },
  },
  {
    id: 'boos-big-discovery',
    title: "Boo's Big Discovery",
    description: 'A friendly ghost finds a secret room in the old mansion.',
    ageRange: 'all',
    coverImageId: 'boos-big-discovery-cover',
    characters: ['Boo', 'Whisper'],
    tags: ['Ghost', 'Mystery'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'boos-big-discovery-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOnVDCn3zkN',
        isEnd: true,      },
    },
  },
  {
    id: 'the-magic-new-year-clock',
    title: 'The Magic New Year Clock',
    description: 'Tilly helps Father Time fix the New Year clock.',
    ageRange: 'all',
    coverImageId: 'the-magic-new-year-clock-cover',
    characters: ['Tilly', 'Father Time'],
    tags: ['New Year', 'Magic'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'the-magic-new-year-clock-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOnVDCn3zkN',
        isEnd: true,
      },
    },
  },
  {
    id: 'leos-lost-ball',
    title: "Leo's Lost Ball",
    description: 'Leo and his puppy search high and low for a missing ball.',
    ageRange: 'all',
    coverImageId: 'leos-lost-ball-cover',
    characters: ['Leo', 'Squeaky'],
    tags: ['Toys', 'Problem Solving'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'leos-lost-ball-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOnVDAn3zkt',
        isEnd: true,
      },
    },
  },
  {
    id: 'the-dance-dreamers',
    title: 'The Dance Dreamers',
    description: 'Two sisters practice hard to perform in the village festival.',
    ageRange: 'all',
    coverImageId: 'the-dance-dreamers-cover',
    characters: ['Mia', 'Chloe'],
    tags: ['Dancing', 'Dreams'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'Mia and Chloe have always dreamed of dancing on the big stage. Through practice and perseverance, they discover that their movements can tell a beautiful story of friendship and hope.',
        imageId: 'the-dance-dreamers-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOnrjXn0keG',
        isEnd: true,
      },
    },
  },
  {
    id: 'leos-kind-race',
    title: "Leo's Kind Race",
    description: 'Leo learns that helping others is more important than winning.',
    ageRange: 'all',
    coverImageId: 'leos-kind-race-cover',
    characters: ['Leo', 'Zara'],
    tags: ['Competition', 'Kindness'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'leos-kind-race-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOnVDkn3zkm',
        isEnd: true,
      },
    },
  },
  {
    id: 'the-shadow',
    title: 'The Shadow',
    description: 'A story about overcoming fear of the dark.',
    ageRange: 'all',
    coverImageId: 'the-shadow-cover',
    characters: ['Leo', 'Shadow'],
    tags: ['Fear', 'Courage'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'the-shadow-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOnrQXn0kit',
        isEnd: true,
      },
    },
  },
  {
    id: 'the-clever-girl-and-the-fox',
    title: 'The Clever Girl and the Fox',
    description: 'Lily uses her wit to outsmart a tricky fox.',
    ageRange: 'all',
    coverImageId: 'clever-girl-fox-cover',
    characters: ['Lily', 'Foxy'],
    tags: ['Wit', 'Animals'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'Lily was walking home when she met a fox who tried to trick her into giving away her basket of apples. Lily used her quick thinking to suggest a game of riddles instead. When the fox got stuck on the last riddle, Lily skipped away safely, sharing her apples with her grandmother. She proved that being clever is just as good as being fast.',
        imageId: 'clever-girl-fox-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOee1wnZjlG',
        isEnd: true,
      },
    },
  },
  {
    id: 'clouds-colourful-feelings',
    title: "Cloud's Big Dream",
    description: 'Two clouds learn to express their emotions through colors.',
    ageRange: 'all',
    coverImageId: 'clouds-colourful-feelings-cover',
    characters: ['Cirrus', 'Cumulus'],
    tags: ['Emotions', 'Weather'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'Cirrus felt happy and turned a bright, sunny yellow, while Cumulus felt a bit shy and turned a soft, peaceful pink. They drifted across the sky, teaching the birds and the trees that it is okay to show how you feel on the outside. When they hugged, they created a giant, beautiful rainbow that lasted all afternoon.',
        imageId: 'clouds-colourful-feelings-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOee1FnZj6V',
        isEnd: true,
      },
    },
  },
  {
    id: 'the-cloud-catcher',
    title: 'The Cloud Tailor',
    description: 'Nina shapes the clouds to tell wonderful stories.',
    ageRange: 'all',
    coverImageId: 'the-cloud-catcher-cover',
    characters: ['Nina', 'Fluffy'],
    tags: ['Imagination', 'Sky'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'Nina, a young girl with a vivid imagination, discovers she has the ability to shape the clouds in the sky. She uses her gift to tell wonderful stories to the children in her village.',
        imageId: 'the-cloud-catcher-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOnrjAn0khr',
        isEnd: true,
      },
    },
  },
  {
    id: 'yanas-sweet-sleep',
    title: "Yana's Sweet Sleep",
    description: 'Yana travels to the land of dreams with the help of the Dream Sheep.',
    ageRange: 'all',
    coverImageId: 'yanas-sweet-sleep-cover',
    characters: ['Yana', 'Dream Sheep'],
    tags: ['Bedtime', 'Dreams'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'Yana couldn\'t sleep, so she closed her eyes and called for the Dream Sheep. Together, they jumped over a fence made of marshmallows and landed in a meadow of soft, glowing grass. The Dream Sheep sang a lullaby of whispering stars, and soon Yana was drifting into a world of happy adventures, knowing she was safe and loved.',
        imageId: 'yanas-sweet-sleep-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOee1TnZjXo',
        isEnd: true,
      },
    },
  },
  {
    id: 'a-new-years-wish',
    title: "A New Year's Wish",
    description: 'Ayla makes a wish on the first star of the New Year.',
    ageRange: 'all',
    coverImageId: 'new-year-wish-cover',
    characters: ['Ayla', 'Star'],
    tags: ['New Year', 'Wishes'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'new-year-wish-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOnIDbn0DqR',
        isEnd: true,
      },
    },
  },
  {
    id: 'jahandars-flying-dreams',
    title: "Jahandar's Grand Race",
    description: 'Jahandar enters the annual Grand Race across the kingdom.',
    ageRange: 'all',
    coverImageId: 'jahandars-flying-dreams-cover',
    characters: ['Jahandar', 'Eagle'],
    tags: ['Dreams', 'Flying'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'Jahandar, a young adventurer with dreams of flying, enters the annual Grand Race across the kingdom. With his trusty companion, Eagle, he navigates challenging terrains and learns the true meaning of sportsmanship.',
        imageId: 'jahandars-flying-dreams-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOnrjbn0kfj',
        isEnd: true,
      },
    },
  },
  {
    id: 'rapunzels-magical-escape',
    title: "Rapunzel's Magical Great Escape",
    description: 'Rapunzel plans a daring escape from her tower.',
    ageRange: 'all',
    coverImageId: 'rapunzels-magical-escape-cover',
    characters: ['Rapunzel', 'Flynn'],
    tags: ['Fairy Tale', 'Adventure'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'Rapunzel, with her magical long hair, plans a daring and magical escape from her tower with the help of the charming Flynn. Together, they embark on a journey of discovery and freedom.',
        imageId: 'rapunzels-magical-escape-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOnrj3n0kfw',
        isEnd: true,
      },
    },
  },
  {
    id: 'the-crystal-bond',
    title: 'The Crystal Bond',
    description: 'Elara and Zane find a bond through a magical crystal.',
    ageRange: 'all',
    coverImageId: 'the-crystal-bond-cover',
    characters: ['Elara', 'Zane'],
    tags: ['Magic', 'Friendship'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'the-crystal-bond-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOnVDsn3zpk',
        isEnd: true,
      },
    },
  },
  {
    id: 'lion-king-kindness',
    title: "The Lion King's Kindness",
    description: 'A story about a kind lion king who rules his land with grace.',
    ageRange: 'all',
    coverImageId: 'lion-king-kindness-cover',
    characters: ['Simba', 'Zazu'],
    tags: ['Kindness', 'Animals'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'King Simba sat upon Pride Rock, looking out over his vast kingdom. When a group of small animals lost their home in a storm, Simba didn\'t roar; he led the pride to build new shelters for them. Zazu watched with pride as the animals gathered together, realizing that a true heart, not his roar.',
        imageId: 'lion-king-kindness-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOee1YnZj6I',
        isEnd: true,
      },
    },
  },
  {
    id: 'bunnys-forest-friends',
    title: "Bunny's Forest Friends",
    description: "Benjamin the bunny explores the woods and makes new friends.",
    ageRange: 'all',
    coverImageId: 'bunnys-forest-friends-cover',
    characters: ['Benjamin', 'Hazel'],
    tags: ['Animals', 'Forest'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'Benjamin the Bunny hopped through the tall ferns, looking for the perfect dandelion. He met Hazel the Squirrel, who was busy gathering nuts. Instead of hopping away, Benjamin helped Hazel find a hidden acorn, and in return, Hazel shared her favorite sunny spot in the meadow. They spent the rest of the day sharing stories and learning that the best treats are the ones shared with friends.',
        imageId: 'bunnys-forest-friends-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOee13nZj6k',
        isEnd: true,
      },
    },
  },
  {
    id: 'tiny-steps-big-fun',
    title: "Tiny Steps, Big Fun",
    description: "Pippin learns to explore the world with curiosity and joy.",
    ageRange: 'all',
    coverImageId: 'tiny-steps-big-fun-cover',
    characters: ['Pippin'],
    tags: ['Learning', 'Play'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'tiny-steps-big-fun-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOnY2gn0Boy',
        isEnd: true,
      },
    },
  },
  {
    id: 'the-whispering-woods',
    title: 'The Whispering Woods',
    description: 'Rowan explores the mysterious Whispering Woods.',
    ageRange: 'all',
    coverImageId: 'the-whispering-woods-cover',
    characters: ['Rowan', 'Sprite'],
    tags: ['Mystery', 'Forest'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'the-whispering-woods-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOnY25n0BDv',
        isEnd: true,
      },
    },
  },
  {
    id: 'the-honest-woodcutter',
    title: 'The Honest Woodcutter',
    description: 'A classic tale about the rewards of honesty.',
    ageRange: '5-7',
    coverImageId: 'the-honest-woodcutter-cover',
    characters: ['Woodcutter', 'Mercury'],
    tags: ['Honesty', 'Fable'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'the-honest-woodcutter-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOnY2Hn0Bbn',
        isEnd: true,
      },
    },
  },
    {
    id: 'turtle-ninjas-unite',
    title: 'Turtle Ninjas Unite',
    description: 'Four turtle ninjas work together to protect their home.',
    ageRange: 'all',
    coverImageId: 'turtle-ninjas-unite-cover',
    characters: ['Leo', 'Raph', 'Mikey', 'Donnie'],
    tags: ['Action', 'Teamwork'],
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'turtle-ninjas-unite-cover',
        videoUrl: 'https://go.screenpal.com/watch/cOnrQln0ki4',
        isEnd: true,
      },
    },
  },
];

export const getStoryById = (id: string): Story | undefined => {
  return stories.find((story) => story.id === id);
};
