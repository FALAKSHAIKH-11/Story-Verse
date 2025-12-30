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
    title: 'Galaxy Quest',
    description: 'Pilot a spaceship, explore alien planets, and make new friends.',
    ageRange: '6-8',
    coverImageId: 'space-cover',
    startNodeId: 1,
    nodes: {},
  },
  {
    id: 'magic-forest',
    title: 'The Enchanted Forest',
    description: 'Uncover the secrets of an enchanted forest and its quirky inhabitants.',
    ageRange: '4-6',
    coverImageId: 'forest-cover',
    startNodeId: 1,
    nodes: {},
  },
  {
    id: 'deep-sea-mystery',
    title: 'Deep Sea Mystery',
    description: 'Explore the ocean depths and solve a fishy mystery.',
    ageRange: '7-9',
    coverImageId: 'underwater-cover',
    startNodeId: 1,
    nodes: {},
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
    id: 'talking-squirrel',
    title: 'The Talking Squirrel',
    description: 'A grumpy squirrel needs your help to find his lost acorns.',
    ageRange: '4-6',
    coverImageId: 'squirrel-cover',
    startNodeId: 1,
    nodes: {},
  },
  {
    id: 'lost-star',
    title: 'The Lost Star',
    description: 'Help a little star find its way back to its constellation.',
    ageRange: '5-7',
    coverImageId: 'lost-star-cover',
    startNodeId: 1,
    nodes: {},
  },
  {
    id: 'mermaid-pearl',
    title: "The Mermaid's Pearl",
    description: "A mermaid has lost her favorite pearl. Can you help her find it?",
    ageRange: '6-8',
    coverImageId: 'mermaid-cover',
    startNodeId: 1,
    nodes: {},
  },
  {
    id: 'robot-race',
    title: 'The Great Robot Race',
    description: 'Build a robot and compete in the annual robot race.',
    ageRange: '7-9',
    coverImageId: 'robot-race-cover',
    startNodeId: 1,
    nodes: {},
  },
  {
    id: 'ghost-friend',
    title: 'The Friendly Ghost',
    description: "You move into a new house and discover it's already occupied by a friendly ghost.",
    ageRange: '6-9',
    coverImageId: 'ghost-cover',
    startNodeId: 1,
    nodes: {},
  },
  {
    id: 'pirate-treasure',
    title: "The Pirate's Treasure",
    description: "You find a treasure map and go on an adventure to find the pirate's loot.",
    ageRange: '7-10',
    coverImageId: 'pirate-cover',
    startNodeId: 1,
    nodes: {},
  },
  {
    id: 'unicorn-quest',
    title: "The Unicorn's Quest",
    description: "A unicorn needs your help to find a magical flower to save its home.",
    ageRange: '5-8',
    coverImageId: 'unicorn-cover',
    startNodeId: 1,
    nodes: {},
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
    id: 'ruby-red-adventure',
    title: 'Ruby Red Adventure',
    description: 'A pair of magical shoes leads to an unexpected journey.',
    ageRange: '5-8',
    coverImageId: 'ruby-red-adventure-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'In a dusty attic, you discover a pair of sparkling ruby red shoes. You try them on, and suddenly, you are whisked away to a magical forest!',
        imageId: 'ruby-red-adventure-cover',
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
    id: 'island-of-lost-light',
    title: 'The Island of Lost Light',
    description: 'Bring back the light to a mysterious island shrouded in darkness.',
    ageRange: '7-9',
    coverImageId: 'lost-light-island-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'You sail to a mysterious island where the light has been stolen by a tricky shadow creature. The islanders ask for your help.',
        imageId: 'lost-light-island-cover',
        choices: [
          { text: 'Follow the shadow creature\'s trail', nextNodeId: 2 },
        ],
      },
      2: {
        id: 2,
        text: 'The trail leads you to a dark forest, but you are not afraid. You\'ve brought your own lantern!',
        imageId: 'lost-light-island-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'crystal-bond',
    title: 'The Crystal Bond',
    description: 'A story about a magical crystal.',
    ageRange: '5-7',
    coverImageId: 'crystal-bond-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'In a land of sparkling mountains, you find a glowing crystal.',
        imageId: 'crystal-bond-cover',
        isEnd: true
      }
    }
  },
  {
    id: 'ebrars-tea-garden',
    title: 'Ebrar\'s Tea Garden Adventure',
    description: 'An adventure in a magical tea garden.',
    ageRange: '4-6',
    coverImageId: 'tea-garden-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'Welcome to Ebrar\'s Tea Garden, where the tea leaves whisper secrets.',
        imageId: 'tea-garden-cover',
        isEnd: true
      }
    }
  },
  {
    id: 'babys-fruit-adventure',
    title: 'Baby\'s Fruit Adventure',
    description: 'A fun story about a baby exploring different fruits.',
    ageRange: '3-5',
    coverImageId: 'fruit-adventure-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'Once upon a time, a little baby went on an adventure to taste all the fruits in the world.',
        imageId: 'fruit-adventure-cover',
        isEnd: true
      }
    }
  },
  {
    id: 'magical-christmas-adventure',
    title: 'A Magical Christmas Adventure',
    description: 'A story about a magical Christmas adventure.',
    ageRange: '5-7',
    coverImageId: 'magical-christmas-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'It was Christmas Eve, and the air was filled with magic.',
        imageId: 'magical-christmas-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'tinkus-merry-christmas',
    title: "Tinku's Merry Christmas",
    description: "A little bear's first Christmas.",
    ageRange: '3-5',
    coverImageId: 'tinku-christmas-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'Tinku the bear was very excited. It was his first Christmas!',
        imageId: 'tinku-christmas-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'wild-hearts-migration',
    title: "Wild Heart's Song of the Great Migration",
    description: 'The epic journey of animals across the savanna.',
    ageRange: '6-8',
    coverImageId: 'great-migration-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'The sun rose over the savanna, signaling the start of the great migration.',
        imageId: 'great-migration-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'hazel-ellas-christmas-wish',
    title: "Hazel and Ella's Christmas Wish",
    description: "Two sisters make a special Christmas wish.",
    ageRange: '4-6',
    coverImageId: 'christmas-wish-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'Hazel and Ella looked out the window at the Christmas star and made a wish.',
        imageId: 'christmas-wish-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'cellists-magical-christmas',
    title: "The Cellist's Magical Christmas",
    description: 'A cellist discovers the magic of Christmas through music.',
    ageRange: '7-9',
    coverImageId: 'cellist-christmas-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'On a snowy Christmas night, a cellist played a magical tune that filled the air with warmth and joy.',
        imageId: 'cellist-christmas-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'lucys-pyramid-mystery',
    title: "Lucy's Pyramid Mystery",
    description: "Join Lucy as she solves ancient riddles in a mysterious Egyptian pyramid.",
    ageRange: '7-10',
    coverImageId: 'pyramid-mystery-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: "Lucy, a young explorer with a love for history, finds a mysterious map that leads her to the great pyramids of Egypt. She finds a hidden entrance and steps inside.",
        imageId: 'pyramid-mystery-cover',
        choices: [
          { text: 'Light a torch and go deeper', nextNodeId: 2 },
        ],
      },
      2: {
        id: 2,
        text: "The walls are covered in hieroglyphs! A carving of the cat-goddess Bastet seems to whisper a riddle: 'I have a neck without a head, and a body without legs. What am I?'",
        imageId: 'pyramid-mystery-cover',
        isEnd: true,
      },
    },
  },
];

export const getStoryById = (id: string): Story | undefined => {
  return stories.find((story) => story.id === id);
};
