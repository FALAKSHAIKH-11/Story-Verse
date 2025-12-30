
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
    id: 'bear-and-bee',
    title: 'The Bear and the Bee',
    description: 'A grumpy bear learns about friendship from a persistent little bee.',
    ageRange: '4-6',
    coverImageId: 'bear-and-bee-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'Barnaby the bear was very grumpy. He wanted some honey, but a little bee was buzzing right in front of the hive. "Go away!" grumbled Barnaby.',
        imageId: 'bear-and-bee-cover',
        choices: [
          { text: 'Wait for the bee to leave', nextNodeId: 2 },
          { text: 'Ask the bee for some honey', nextNodeId: 3 },
        ],
      },
      2: {
        id: 2,
        text: 'Barnaby waited and waited, but the bee just kept buzzing. His tummy rumbled. Maybe being grumpy wasn\'t working.',
        imageId: 'bear-and-bee-cover',
        choices: [
          { text: 'Try asking nicely', nextNodeId: 3 },
        ],
      },
      3: {
        id: 3,
        text: 'Barnaby took a deep breath. "Excuse me, little bee," he said softly. "I would really love some honey." The bee smiled. "Of course! Friends share!" she buzzed, and led him to the sweetest honeycomb. Barnaby learned that making a friend is sweeter than any honey.',
        imageId: 'bear-and-bee-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'new-story-placeholder',
    title: 'Coming Soon!',
    description: 'A new adventure is on its way.',
    ageRange: 'all',
    coverImageId: 'new-story-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A new and exciting story will be available here soon. Check back later!',
        imageId: 'new-story-cover',
        isEnd: true,
      },
    },
  },
  {
    id: 'fishing-friends',
    title: 'The Fishing Friends',
    description: 'Two friends learn that patience is the best catch of the day.',
    ageRange: '4-7',
    coverImageId: 'fishing-friends-cover',
    startNodeId: 1,
    nodes: {
      1: {
        id: 1,
        text: 'A cat and a bear, the best of friends, went fishing by a quiet lake. They cast their lines and waited.',
        imageId: 'fishing-friends-cover',
        choices: [
          { text: 'Wait patiently', nextNodeId: 2 },
        ],
      },
      2: {
        id: 2,
        text: 'Hours passed, but no fish were biting. The bear started to get grumpy. "This is boring!" he sighed. The cat smiled, "The best part of fishing is spending time together!" Just then, a fish tugged on the line! They caught one!',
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
];

export const getStoryById = (id: string): Story | undefined => {
  return stories.find((story) => story.id === id);
};

    