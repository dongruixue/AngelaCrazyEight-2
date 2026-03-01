export type Suit = 'hearts' | 'diamonds' | 'clubs' | 'spades';
export type Rank = 'A' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | 'J' | 'Q' | 'K';

export interface CardData {
  id: string;
  suit: Suit;
  rank: Rank;
}

export type GameStatus = 'landing' | 'playing' | 'gameover';
export type PlayerType = 'player' | 'ai';

export interface GameState {
  deck: CardData[];
  playerHand: CardData[];
  aiHand: CardData[];
  discardPile: CardData[];
  currentSuit: Suit;
  currentRank: Rank;
  turn: PlayerType;
  status: GameStatus;
  winner: PlayerType | null;
  isSuitPicking: boolean;
  hasDrawn: boolean;
}
