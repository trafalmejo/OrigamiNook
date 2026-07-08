export interface OrigamiStep {
  id: string;
  videoUrl?: string; // Will use Cloudflare Stream URL
  imageUrl?: string; // Fallback image
  instruction: string;
}

export interface OrigamiModel {
  id: string;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  timeEstimate: string;
  thumbnail: string;
  steps: OrigamiStep[];
  isPremium: boolean;
}

export const MODELS: OrigamiModel[] = [
  {
    id: 'paper-crane',
    title: 'Paper Crane',
    difficulty: 'Intermediate',
    timeEstimate: '10 min',
    thumbnail: 'https://images.unsplash.com/photo-1595188840656-74fc2d4e68eb?auto=format&fit=crop&w=800&q=80', // Placeholder
    isPremium: false,
    steps: [
      {
        id: 'c1',
        instruction: 'Start with a square piece of paper, color side up. Fold in half diagonally to make a triangle.',
        imageUrl: 'https://images.unsplash.com/photo-1616428789578-8314fbce3220?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'c2',
        instruction: 'Fold the triangle in half again.',
        imageUrl: 'https://images.unsplash.com/photo-1589725592813-f61b0d7710a3?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'c3',
        instruction: 'Open the top flap and squash fold it into a square.',
        imageUrl: 'https://images.unsplash.com/photo-1595188840656-74fc2d4e68eb?auto=format&fit=crop&w=800&q=80'
      },
    ],
  },
  {
    id: 'jumping-frog',
    title: 'Jumping Frog',
    difficulty: 'Beginner',
    timeEstimate: '5 min',
    thumbnail: 'https://images.unsplash.com/photo-1533038590840-1cbea976a473?auto=format&fit=crop&w=800&q=80',
    isPremium: false,
    steps: [
      {
        id: 'f1',
        instruction: 'Start with a rectangular paper (e.g. half a square). Fold the top corners down to the opposite edges and unfold to make an X crease.',
      }
    ],
  },
  {
    id: 'lotus-flower',
    title: 'Lotus Flower',
    difficulty: 'Advanced',
    timeEstimate: '15 min',
    thumbnail: 'https://images.unsplash.com/photo-1490264024445-6612c222fb20?auto=format&fit=crop&w=800&q=80',
    isPremium: true,
    steps: [],
  },
];
