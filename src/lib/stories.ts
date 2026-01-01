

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
  nodes: Record<number, StoryNode>;
  startNodeId: number;
};

export const stories: Story[] = [
  {
    id: 'dragon-adventure',
    title: 'The Friendly Dragon',
    description: 'Befriend a dragon and help it protect its treasure!',
    ageRange: '5-7',
    coverImageId: 'dragon-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: "You are a brave adventurer exploring the Whispering Mountains. You stumble upon a large, shimmering cave. A soft, rumbling sound comes from within. It sounds like a giant purr.",
        imageId: 'dragon-cave',
        choices: [
          { text: 'Enter the cave bravely', nextNodeId: 2 },
          { text: 'Call out to see who is inside', nextNodeId: 3 },
        ],
      },
      2: {
        id: 2,
        text: 'You step inside and find a huge, golden dragon sleeping on a pile of treasure! It slowly opens one eye. "Well, hello there, little one," it rumbles. "You are not scared?"',
        imageId: 'dragon-treasure',
        choices: [
          { text: '"Not at all! You look very friendly."', nextNodeId: 4 },
          { text: 'Stand silently, in awe', nextNodeId: 4 },
        ],
      },
      3: {
        id: 3,
        text: 'You call out, "Hello? Is anyone in there?" The rumbling stops. A giant, golden head peeks out of the cave. "It has been a long time since I had a visitor," the dragon says with a smile.',
        imageId: 'dragon-cave',
        choices: [
          { text: '"I am an adventurer! Can I come in?"', nextNodeId: 4 },
        ],
      },
      4: {
        id: 4,
        text: 'The dragon, whose name is Ignis, is happy to have a friend. "A sneaky goblin has stolen a piece of my treasure map," he explains. "Without it, I cannot remember where I buried my favorite magical bouncy ball. Can you help me solve his puzzle to get it back?"',
        imageId: 'dragon-treasure',
        minigame: {
          type: 'puzzle',
          prompt: "The goblin left a riddle: I have cities, but no houses. I have mountains, but no trees. I have water, but no fish. What am I?",
          onCompleteNextNodeId: 5,
        }
      },
      5: {
        id: 5,
        text: 'You shout, "A map!" The goblin appears with a poof, hands over the map piece, and runs away. "Amazing!" roars Ignis. "Now we can find my bouncy ball! But the map is incomplete. Can you draw the path through the mountains to the big X?"',
        imageId: 'dragon-puzzle-piece',
        minigame: {
          type: 'drawing',
          prompt: "Draw a path from the cave to the big X!",
          onCompleteNextNodeId: 6,
        }
      },
      6: {
        id: 6,
        text: 'Following the path you drew, you and Ignis find the magical bouncy ball! You spend the rest of the day playing together in the mountains. You made a new, very large friend.',
        imageId: 'dragon-village',
        isEnd: true,
      },
    },
  },
  {
    id: 'space-quest',
    title: "Ebrar's Tea Garden Adventure",
    description: 'Pilot a spaceship, explore alien planets, and make new friends.',
    ageRange: '6-8',
    coverImageId: 'ebrars-tea-garden-adventure-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'ebrars-tea-garden-adventure-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'magic-forest',
    title: 'The Enchanted Forest',
    description: 'Uncover the secrets of an enchanted forest and its quirky inhabitants.',
    ageRange: '4-6',
    coverImageId: 'enchanted-forest-cover',
    startNodeId: 1,
    nodes: {
       1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'enchanted-forest-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'deep-sea-mystery',
    title: 'Deep Sea Mystery',
    description: 'A new and exciting story will be available here soon. Check back later!',
    ageRange: 'all',
    coverImageId: 'underwater-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'underwater-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'castle-mystery',
    title: 'The Royal Mishap',
    description: "The king's crown is missing! Explore the castle and find it before the royal parade.",
    ageRange: '5-8',
    coverImageId: 'castle-cover',
    startNodeId: 1,
    nodes: {
        1: {
            id: 1,
            text: "You are visiting a grand castle for the Royal Parade! But there's a problem—the king has lost his crown! The parade starts in one hour. The king thinks he might have left it in the Throne Room or the Royal Kitchen.",
            imageId: 'castle-throne-room',
            choices: [
                { text: "Check the Throne Room", nextNodeId: 2 },
                { text: "Check the Royal Kitchen", nextNodeId: 3 }
            ]
        },
        2: {
            id: 2,
            text: "You search the magnificent Throne Room. Behind the grand throne, you find a golden, sparkly crown! You saved the parade! The king is so grateful, he makes you the Royal Crown Finder for life.",
            imageId: 'castle-crown',
            isEnd: true
        },
        3: {
            id: 3,
            text: "You dash to the Royal Kitchen. It smells of delicious cakes, but there's no crown. A chef tells you he saw the court jester running towards the Throne Room with something shiny. You run to the Throne Room and find the crown just in time!",
            imageId: 'castle-kitchen',
            isEnd: true
        }
    }
  },
  {
    id: 'lost-star',
    title: 'The Lost Star',
    description: 'A new and exciting story will be available here soon. Check back later!',
    ageRange: 'all',
    coverImageId: 'lost-star-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'lost-star-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'leo-and-bolts-big-idea',
    title: "Leo and Bolt's Big Idea",
    description: 'A new and exciting story will be available here soon. Check back later!',
    ageRange: 'all',
    coverImageId: 'leo-and-bolt-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'leo-and-bolt-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'pirate-treasure',
    title: "The Pirate's Treasure",
    description: "A new and exciting story will be available here soon. Check back later!",
    ageRange: 'all',
    coverImageId: 'pirate-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'pirate-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'unicorn-quest',
    title: "The Island of Lost Light",
    description: "A new and exciting story will be available here soon. Check back later!",
    ageRange: 'all',
    coverImageId: 'island-of-lost-light-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'island-of-lost-light-cover',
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
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'You find a colorful land where letters are alive! A wise owl tells you that to open the magic gate, you must find the letters C, A, and T.',
        imageId: 'alphabet-adventure-cover',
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
    id: 'little-red-riding-hood',
    title: 'Little Red Riding Hood',
    description: 'A pair of magical shoes leads to an unexpected journey.',
    ageRange: '5-8',
    coverImageId: 'little-red-riding-hood-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'In a dusty attic, you discover a pair of sparkling ruby red shoes. You try them on, and suddenly, you are whisked away to a magical forest!',
        imageId: 'little-red-riding-hood-cover',
        choices: [
          { text: 'Explore the forest', nextNodeId: 2 },
        ],
      },
      2: {
        id: 2,
        text: 'You meet a friendly lion who has lost his courage. He asks for your help to find the Wizard of the Woods.',
        imageId: 'forest-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'the-fishing-friends',
    title: 'The Fishing Friends',
    description: 'A new adventure is on its way.',
    ageRange: 'all',
    coverImageId: 'fishing-friends-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'fishing-friends-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'daisy-and-the-giant',
    title: 'Daisy and the Giant',
    description: 'A new adventure is on its way.',
    ageRange: 'all',
    coverImageId: 'daisy-and-the-giant-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'daisy-and-the-giant-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'a-brave-stand',
    title: 'A Brave Stand',
    description: 'Learn the courage to stand up for a new friend.',
    ageRange: '6-8',
    coverImageId: 'a-brave-stand-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'At the park, you see a new kid named Alex sitting alone. Some other kids are pointing and laughing. Alex looks sad.',
        imageId: 'a-brave-stand-cover',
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
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'One sunny morning, Boni the bear found a huge, red apple. It was the biggest apple he had ever seen! "All for me!" he thought happily. But the apple was too big to carry.',
        imageId: 'bonis-big-apple-cover',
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
    id: 'the-kind-bus-riders',
    title: 'The Kind Bus Riders',
    description: 'A new story about kindness is coming soon.',
    ageRange: 'all',
    coverImageId: 'kind-bus-riders-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'kind-bus-riders-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'the-little-fox-and-the-star',
    title: 'The Little Fox and the Star',
    description: 'A new adventure is on its way.',
    ageRange: 'all',
    coverImageId: 'fox-star-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'fox-star-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'tommys-rainbow-journey',
    title: 'Tommy\'s Rainbow Journey',
    description: 'A new adventure is on its way.',
    ageRange: 'all',
    coverImageId: 'tommys-rainbow-journey-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'tommys-rainbow-journey-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'the-sleepless-child-and-the-dream-train',
    title: 'The Sleepless Child and the Dream Train',
    description: 'A new adventure is on its way.',
    ageRange: 'all',
    coverImageId: 'the-sleepless-child-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'the-sleepless-child-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'the-little-red-detective',
    title: 'The Little Red Detective',
    description: 'A new adventure is on its way.',
    ageRange: 'all',
    coverImageId: 'the-little-red-detective-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'the-little-red-detective-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'leo-and-bolt',
    title: "Leo and Bolt's Big Idea",
    description: 'A new adventure is on its way.',
    ageRange: 'all',
    coverImageId: 'leo-and-bolt-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'leo-and-bolt-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'peter-pan-sunken-city',
    title: 'Peter Pan and the Sunken City',
    description: 'A new adventure is on its way.',
    ageRange: 'all',
    coverImageId: 'peter-pan-sunken-city-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'peter-pan-sunken-city-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'rios-mountain-journey',
    title: "Rio's Mountain Journey",
    description: 'A new adventure is on its way.',
    ageRange: 'all',
    coverImageId: 'rios-mountain-journey-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'rios-mountain-journey-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'greece-and-eges-park-adventure',
    title: "Greece and Ege's Park Adventure",
    description: 'A new adventure is on its way.',
    ageRange: 'all',
    coverImageId: 'greece-ege-park-adventure-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'greece-ege-park-adventure-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'pistachio-and-sugars-adventure',
    title: "Pistachio and Sugar's Adventure",
    description: 'A new adventure is on its way.',
    ageRange: 'all',
    coverImageId: 'pistachio-and-sugars-adventure-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'pistachio-and-sugars-adventure-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'sparkle-and-the-midnight-mango',
    title: 'Sparkle and the Midnight Mango',
    description: 'A new adventure is on its way.',
    ageRange: 'all',
    coverImageId: 'sparkle-and-the-midnight-mango-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'sparkle-and-the-midnight-mango-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'boos-big-discovery',
    title: "Boo's Big Discovery",
    description: 'A new adventure is on its way.',
    ageRange: 'all',
    coverImageId: 'boos-big-discovery-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'boos-big-discovery-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'the-magic-new-year-clock',
    title: 'The Magic New Year Clock',
    description: 'A new adventure is on its way.',
    ageRange: 'all',
    coverImageId: 'the-magic-new-year-clock-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'the-magic-new-year-clock-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'leos-lost-ball',
    title: "Leo's Lost Ball",
    description: 'A new adventure is on its way.',
    ageRange: 'all',
    coverImageId: 'leos-lost-ball-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'leos-lost-ball-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'the-dance-dreamers',
    title: 'The Dance Dreamers',
    description: 'A new adventure is on its way.',
    ageRange: 'all',
    coverImageId: 'the-dance-dreamers-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'the-dance-dreamers-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'leos-kind-race',
    title: "Leo's Kind Race",
    description: 'A new adventure is on its way.',
    ageRange: 'all',
    coverImageId: 'leos-kind-race-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'leos-kind-race-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'the-shadow',
    title: 'The Shadow',
    description: 'A new adventure is on its way.',
    ageRange: 'all',
    coverImageId: 'the-shadow-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'the-shadow-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'the-clever-girl-and-the-fox',
    title: 'The Clever Girl and the Fox',
    description: 'A new adventure is on its way.',
    ageRange: 'all',
    coverImageId: 'clever-girl-fox-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'clever-girl-fox-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'clouds-colourful-feelings',
    title: "Cloud's Colourful Feelings",
    description: 'A new adventure is on its way.',
    ageRange: 'all',
    coverImageId: 'clouds-colourful-feelings-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'clouds-colourful-feelings-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'the-cloud-catcher',
    title: 'The Cloud Catcher',
    description: 'A new adventure is on its way.',
    ageRange: 'all',
    coverImageId: 'the-cloud-catcher-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'the-cloud-catcher-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'yanas-sweet-sleep',
    title: "Yana's Sweet Sleep",
    description: 'A new adventure is on its way.',
    ageRange: 'all',
    coverImageId: 'yanas-sweet-sleep-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'yanas-sweet-sleep-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'a-new-years-wish',
    title: "A New Year's Wish",
    description: 'A new adventure is on its way.',
    ageRange: 'all',
    coverImageId: 'new-year-wish-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'new-year-wish-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'jahandars-flying-dreams',
    title: "Jahandar's Flying Dreams",
    description: 'A new adventure is on its way.',
    ageRange: 'all',
    coverImageId: 'jahandars-flying-dreams-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'jahandars-flying-dreams-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'rapunzels-magical-escape',
    title: "Rapunzel's Magical Escape",
    description: 'A new adventure is on its way.',
    ageRange: 'all',
    coverImageId: 'rapunzels-magical-escape-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'rapunzels-magical-escape-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'the-crystal-bond',
    title: 'The Crystal Bond',
    description: 'A new adventure is on its way.',
    ageRange: 'all',
    coverImageId: 'the-crystal-bond-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'the-crystal-bond-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'lion-king-kindness',
    title: "The Lion King's Kindness",
    description: 'A story about a kind lion.',
    ageRange: 'all',
    coverImageId: 'lion-king-kindness-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'lion-king-kindness-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'bunnys-forest-friends',
    title: "Bunny's Forest Friends",
    description: "A new adventure is on its way.",
    ageRange: 'all',
    coverImageId: 'bunnys-forest-friends-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'bunnys-forest-friends-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'tiny-steps-big-fun',
    title: "Tiny Steps, Big Fun",
    description: "A new adventure is on its way.",
    ageRange: 'all',
    coverImageId: 'tiny-steps-big-fun-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'tiny-steps-big-fun-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'the-whispering-woods',
    title: 'The Whispering Woods',
    description: 'A new adventure is on its way.',
    ageRange: 'all',
    coverImageId: 'the-whispering-woods-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'the-whispering-woods-cover',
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
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'the-honest-woodcutter-cover',
        isEnd: true,
      },
    },
  },
    {
    id: 'turtle-ninjas-unite',
    title: 'Turtle Ninjas Unite',
    description: 'A new adventure is on its way.',
    ageRange: 'all',
    coverImageId: 'turtle-ninjas-unite-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'turtle-ninjas-unite-cover',
        isEnd: true,
      },
    },
  },
];

export const getStoryById = (id: string): Story | undefined => {
  return stories.find((story) => story.id === id);
};

    
    
    


    

    
    






