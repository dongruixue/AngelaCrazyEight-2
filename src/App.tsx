import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useCrazyEights } from './hooks/useCrazyEights';
import { Card } from './components/Card';
import { SUIT_SYMBOLS, SUIT_COLORS } from './constants';
import { Suit, CardData } from './types';
import { Trophy, RefreshCw, Play, Info, ChevronRight, Layers } from 'lucide-react';

export default function App() {
  const { state, startGame, playCard, drawCard, selectSuit, endTurn } = useCrazyEights();

  const isCardPlayable = (card: CardData) => {
    if (state.turn !== 'player' || state.isSuitPicking) return false;
    return card.rank === '8' || card.suit === state.currentSuit || card.rank === state.currentRank;
  };

  const hasPlayableCards = state.playerHand.some(isCardPlayable);

  if (state.status === 'landing') {
// ... (rest of landing page remains same)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#0a0a0a] relative overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-red-500/10 rounded-full blur-[120px]" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="z-10 text-center space-y-8 max-w-2xl"
        >
          <div className="space-y-2">
            <motion.h2 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-emerald-500 font-mono tracking-[0.3em] uppercase text-sm font-bold"
            >
              Angela Presents
            </motion.h2>
            <h1 className="text-7xl sm:text-8xl font-serif italic font-bold tracking-tighter text-white">
              Crazy <span className="text-emerald-500 not-italic">8</span>s
            </h1>
          </div>

          <p className="text-zinc-400 text-lg font-light leading-relaxed max-w-md mx-auto">
            A sophisticated take on the classic card game. Match suits, play your eights, and outsmart the AI.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={startGame}
              className="group relative px-8 py-4 bg-white text-black rounded-full font-bold text-lg flex items-center gap-2 overflow-hidden transition-transform hover:scale-105 active:scale-95"
            >
              <div className="absolute inset-0 bg-emerald-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span className="relative z-10 flex items-center gap-2 group-hover:text-white transition-colors">
                Start Game <Play size={20} fill="currentColor" />
              </span>
            </button>
            
            <button className="px-8 py-4 border border-zinc-800 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-900 transition-all flex items-center gap-2">
              How to Play <Info size={20} />
            </button>
          </div>

          <div className="pt-12 flex justify-center gap-8 opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
             <div className="w-16 h-24 bg-zinc-800 rounded-lg border border-zinc-700 rotate-[-15deg] translate-x-4" />
             <div className="w-16 h-24 bg-white rounded-lg border border-zinc-200 z-10 flex items-center justify-center text-red-500 font-bold text-2xl">8</div>
             <div className="w-16 h-24 bg-zinc-800 rounded-lg border border-zinc-700 rotate-[15deg] translate-x-[-16px]" />
          </div>
        </motion.div>

        <div className="absolute bottom-8 left-8 text-zinc-600 font-mono text-xs tracking-widest uppercase">
          Build v1.0.4 // System Stable
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen felt-bg flex flex-col overflow-hidden relative">
      {/* HUD / Header */}
      <header className="p-4 flex justify-between items-center z-20 bg-black/20 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-serif italic font-bold">Angela Crazy 8s</h1>
          <div className="h-4 w-[1px] bg-white/20" />
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
            <Layers size={14} />
            <span>DECK: {state.deck.length}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="text-right">
            <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Current Suit</div>
            <div className={`text-2xl flex items-center justify-end gap-1 ${SUIT_COLORS[state.currentSuit]}`}>
              {SUIT_SYMBOLS[state.currentSuit]}
              <span className="text-xs uppercase font-mono text-white/60">{state.currentSuit}</span>
            </div>
          </div>
          <button 
            onClick={() => window.location.reload()}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <RefreshCw size={20} />
          </button>
        </div>
      </header>

      {/* Game Board */}
      <main className="flex-1 relative flex flex-col items-center justify-between p-4 sm:p-8">
        
        {/* AI Hand */}
        <div className="w-full flex flex-col items-center gap-2">
          <div className="flex items-center gap-2 text-xs font-mono text-white/40 uppercase tracking-widest">
            <div className={`w-2 h-2 rounded-full ${state.turn === 'ai' ? 'bg-emerald-500 animate-pulse' : 'bg-zinc-600'}`} />
            AI Opponent ({state.aiHand.length})
          </div>
          <div className="flex justify-center -space-x-12 sm:-space-x-16 h-32 sm:h-40">
            {state.aiHand.map((card, i) => (
              <Card 
                key={card.id} 
                card={card} 
                isFaceUp={false} 
                disabled 
                className="scale-75 sm:scale-90"
              />
            ))}
          </div>
        </div>

        {/* Center Area: Deck & Discard */}
        <div className="flex items-center gap-8 sm:gap-16">
          {/* Draw Pile */}
          <div className="relative group">
            <div className="absolute -inset-2 bg-emerald-500/0 group-hover:bg-emerald-500/10 rounded-2xl transition-all duration-300" />
            <div className="relative">
              {state.deck.length > 0 ? (
                <Card 
                  card={state.deck[0]} 
                  isFaceUp={false} 
                  onClick={() => state.turn === 'player' && drawCard('player')}
                  disabled={state.turn !== 'player'}
                  className="hover:shadow-emerald-500/20"
                />
              ) : (
                <div className="w-24 h-36 sm:w-28 sm:h-40 rounded-xl border-2 border-dashed border-white/10 flex items-center justify-center text-white/20 font-mono text-xs text-center p-4">
                  DECK EMPTY
                </div>
              )}
              {state.deck.length > 1 && (
                <div className="absolute top-1 left-1 -z-10 w-full h-full bg-zinc-800 rounded-xl border border-white/5" />
              )}
              {state.deck.length > 2 && (
                <div className="absolute top-2 left-2 -z-20 w-full h-full bg-zinc-900 rounded-xl border border-white/5" />
              )}
            </div>
          </div>

          {/* Discard Pile */}
          <div className="relative">
            <AnimatePresence mode="popLayout">
              <Card 
                key={state.discardPile[state.discardPile.length - 1].id}
                card={state.discardPile[state.discardPile.length - 1]} 
                isFaceUp={true}
                disabled
                layoutId="discard"
              />
            </AnimatePresence>
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-mono text-white/40 uppercase tracking-tighter">
              Discard Pile
            </div>
          </div>
        </div>

        {/* Player Hand */}
        <div className="w-full flex flex-col items-center gap-4">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-xs font-mono text-white/40 uppercase tracking-widest">
              <div className={`w-2 h-2 rounded-full ${state.turn === 'player' ? 'bg-emerald-500 animate-pulse' : 'bg-zinc-600'}`} />
              Your Hand ({state.playerHand.length})
            </div>
            
            <AnimatePresence>
              {state.turn === 'player' && !state.isSuitPicking && (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex gap-2"
                >
                  {!hasPlayableCards && !state.hasDrawn && (
                    <button 
                      onClick={() => drawCard('player')}
                      className="px-4 py-1.5 bg-emerald-500 text-black text-[10px] font-bold uppercase tracking-widest rounded-full hover:scale-105 active:scale-95 transition-transform"
                    >
                      Draw Card
                    </button>
                  )}
                  {state.hasDrawn && !hasPlayableCards && (
                    <button 
                      onClick={endTurn}
                      className="px-4 py-1.5 bg-white/10 text-white text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-white/20 transition-colors"
                    >
                      Pass Turn
                    </button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          <div className="flex justify-center -space-x-8 sm:-space-x-12 h-40 sm:h-48 pb-4 overflow-x-auto max-w-full px-12">
            {state.playerHand.map((card) => (
              <Card 
                key={card.id} 
                card={card} 
                isPlayable={isCardPlayable(card)}
                onClick={() => isCardPlayable(card) && playCard('player', card)}
                disabled={state.turn !== 'player' || state.isSuitPicking}
              />
            ))}
          </div>
        </div>
      </main>

      {/* Suit Picker Modal */}
      <AnimatePresence>
        {state.isSuitPicking && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-zinc-900 border border-white/10 p-8 rounded-3xl max-w-md w-full text-center space-y-8 shadow-2xl"
            >
              <div className="space-y-2">
                <h3 className="text-3xl font-serif italic font-bold">Wild Eight!</h3>
                <p className="text-zinc-400 font-light">Choose the next suit to continue the game.</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                {(['hearts', 'diamonds', 'clubs', 'spades'] as Suit[]).map((suit) => (
                  <button
                    key={suit}
                    onClick={() => selectSuit(suit)}
                    className="group flex flex-col items-center justify-center p-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/20 transition-all"
                  >
                    <span className={`text-5xl mb-2 transition-transform group-hover:scale-110 ${SUIT_COLORS[suit]}`}>
                      {SUIT_SYMBOLS[suit]}
                    </span>
                    <span className="text-xs uppercase font-mono tracking-widest text-zinc-500 group-hover:text-white">
                      {suit}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Game Over Modal */}
      <AnimatePresence>
        {state.status === 'gameover' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-6"
          >
            <motion.div 
              initial={{ scale: 0.8, y: 40 }}
              animate={{ scale: 1, y: 0 }}
              className="text-center space-y-8"
            >
              <div className="relative inline-block">
                <Trophy size={120} className={state.winner === 'player' ? 'text-yellow-500' : 'text-zinc-600'} />
                {state.winner === 'player' && (
                  <motion.div 
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute inset-0 bg-yellow-500/20 blur-3xl rounded-full -z-10"
                  />
                )}
              </div>
              
              <div className="space-y-2">
                <h2 className="text-6xl font-serif italic font-bold">
                  {state.winner === 'player' ? 'Victory!' : 'Defeat'}
                </h2>
                <p className="text-zinc-400 text-lg">
                  {state.winner === 'player' 
                    ? 'You played brilliantly. The table is yours.' 
                    : 'The AI outplayed you this time. Care for a rematch?'}
                </p>
              </div>

              <button
                onClick={startGame}
                className="px-12 py-4 bg-white text-black rounded-full font-bold text-xl hover:scale-105 active:scale-95 transition-transform flex items-center gap-3 mx-auto"
              >
                Play Again <RefreshCw size={24} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Turn Indicator Overlay */}
      <div className="absolute bottom-4 right-4 z-10">
        <div className={`px-4 py-2 rounded-full border backdrop-blur-md flex items-center gap-3 transition-colors ${state.turn === 'player' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' : 'bg-white/5 border-white/10 text-white/40'}`}>
          <div className={`w-2 h-2 rounded-full ${state.turn === 'player' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]' : 'bg-zinc-600'}`} />
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] font-bold">
            {state.turn === 'player' ? 'Your Turn' : "AI Thinking..."}
          </span>
        </div>
      </div>
    </div>
  );
}
