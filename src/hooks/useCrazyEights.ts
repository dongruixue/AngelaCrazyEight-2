import { useState, useCallback, useEffect } from 'react';
import { CardData, GameState, Suit, PlayerType, Rank } from '../types';
import { createDeck, shuffle } from '../constants';

export const useCrazyEights = () => {
  const [state, setState] = useState<GameState>({
    deck: [],
    playerHand: [],
    aiHand: [],
    discardPile: [],
    currentSuit: 'hearts',
    currentRank: 'A',
    turn: 'player',
    status: 'landing',
    winner: null,
    isSuitPicking: false,
    hasDrawn: false,
  });

  const startGame = useCallback(() => {
    const fullDeck = createDeck();
    const playerHand = fullDeck.splice(0, 8);
    const aiHand = fullDeck.splice(0, 8);
    
    // Initial discard must not be an 8 for simplicity, or we just handle it
    let firstDiscard = fullDeck.pop()!;
    while (firstDiscard.rank === '8') {
      fullDeck.unshift(firstDiscard);
      shuffle(fullDeck);
      firstDiscard = fullDeck.pop()!;
    }

    setState({
      deck: fullDeck,
      playerHand,
      aiHand,
      discardPile: [firstDiscard],
      currentSuit: firstDiscard.suit,
      currentRank: firstDiscard.rank,
      turn: 'player',
      status: 'playing',
      winner: null,
      isSuitPicking: false,
      hasDrawn: false,
    });
  }, []);

  const endTurn = useCallback(() => {
    setState(prev => ({
      ...prev,
      turn: prev.turn === 'player' ? 'ai' : 'player',
      hasDrawn: false,
    }));
  }, []);

  const drawCard = useCallback((player: PlayerType) => {
    setState((prev) => {
      if (prev.deck.length === 0) {
        // Skip turn if deck is empty
        return { ...prev, turn: prev.turn === 'player' ? 'ai' : 'player', hasDrawn: false };
      }

      const newDeck = [...prev.deck];
      const drawnCard = newDeck.pop()!;
      const newHand = player === 'player' 
        ? [...prev.playerHand, drawnCard] 
        : [...prev.aiHand, drawnCard];

      // For AI, we still auto-end turn if they draw and can't play (handled in AI effect)
      // For Player, we don't auto-end turn so they can see the card
      const shouldEndTurn = player === 'ai';

      return {
        ...prev,
        deck: newDeck,
        [player === 'player' ? 'playerHand' : 'aiHand']: newHand,
        turn: shouldEndTurn ? (prev.turn === 'player' ? 'ai' : 'player') : prev.turn,
        hasDrawn: player === 'player' ? true : prev.hasDrawn,
      };
    });
  }, []);

  const playCard = useCallback((player: PlayerType, card: CardData, newSuit?: Suit) => {
    setState((prev) => {
      const isEight = card.rank === '8';
      const nextTurn = isEight && player === 'player' && !newSuit ? 'player' : (prev.turn === 'player' ? 'ai' : 'player');
      
      const newHand = (player === 'player' ? prev.playerHand : prev.aiHand).filter(c => c.id !== card.id);
      const newDiscardPile = [...prev.discardPile, card];
      
      const newState: GameState = {
        ...prev,
        [player === 'player' ? 'playerHand' : 'aiHand']: newHand,
        discardPile: newDiscardPile,
        currentSuit: isEight ? (newSuit || prev.currentSuit) : card.suit,
        currentRank: card.rank,
        turn: nextTurn as PlayerType,
        isSuitPicking: isEight && player === 'player' && !newSuit,
        hasDrawn: false, // Reset for next turn
      };

      if (newHand.length === 0) {
        newState.status = 'gameover';
        newState.winner = player;
      }

      return newState;
    });
  }, []);

  const selectSuit = useCallback((suit: Suit) => {
    setState(prev => ({
      ...prev,
      currentSuit: suit,
      isSuitPicking: false,
      turn: 'ai',
    }));
  }, []);

  // AI Logic
  useEffect(() => {
    if (state.status === 'playing' && state.turn === 'ai' && !state.isSuitPicking) {
      const timer = setTimeout(() => {
        const playableCards = state.aiHand.filter(card => 
          card.rank === '8' || card.suit === state.currentSuit || card.rank === state.currentRank
        );

        if (playableCards.length > 0) {
          // AI strategy: play non-8 first, then 8
          const nonEight = playableCards.find(c => c.rank !== '8');
          const cardToPlay = nonEight || playableCards[0];
          
          if (cardToPlay.rank === '8') {
            // AI picks its most frequent suit
            const suitCounts: Record<Suit, number> = { hearts: 0, diamonds: 0, clubs: 0, spades: 0 };
            state.aiHand.forEach(c => suitCounts[c.suit]++);
            const bestSuit = (Object.keys(suitCounts) as Suit[]).reduce((a, b) => suitCounts[a] > suitCounts[b] ? a : b);
            playCard('ai', cardToPlay, bestSuit);
          } else {
            playCard('ai', cardToPlay);
          }
        } else {
          drawCard('ai');
        }
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, [state.status, state.turn, state.aiHand, state.currentSuit, state.currentRank, state.isSuitPicking, playCard, drawCard]);

  return {
    state,
    startGame,
    playCard,
    drawCard,
    selectSuit,
    endTurn,
  };
};
