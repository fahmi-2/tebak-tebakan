'use client';

import { useState, useEffect, FormEvent, ChangeEvent } from 'react';

export default function Home() {
  const MAX_ATTEMPTS = 6;
  const [targetNumber, setTargetNumber] = useState<number>(0);
  const [guess, setGuess] = useState<string>('');
  const [attempts, setAttempts] = useState<number>(0);
  const [message, setMessage] = useState<string>('');
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [isInitialized, setIsInitialized] = useState<boolean>(false);

  // Generate angka acak saat komponen pertama kali dimuat (client-side only)
  useEffect(() => {
    setTargetNumber(Math.floor(Math.random() * 100) + 1);
    setIsInitialized(true);
  }, []);

  const handleGuess = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (gameOver || !isInitialized) return;

    const num = parseInt(guess, 10);
    
    // Validasi input
    if (isNaN(num) || num < 1 || num > 100) {
      setMessage('⚠️ Masukkan angka antara 1 dan 100 ya!');
      return;
    }

    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    if (num > targetNumber) {
      setMessage('📉 Tinggi Polll cak');
    } else if (num < targetNumber) {
      setMessage('📈 Rendah Polll cak');
    } else {
      setMessage('🎉 JOs bener we!');
      setGameOver(true);
      return;
    }

    // Cek apakah percobaan sudah habis
    if (newAttempts >= MAX_ATTEMPTS) {
      setMessage(`💀 Game over! AaaAA Dongo Ongko ne ki Lo : ${targetNumber}`);
      setGameOver(true);
    }

    setGuess('');
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setGuess(e.target.value);
  };

  const restartGame = () => {
    setTargetNumber(Math.floor(Math.random() * 100) + 1);
    setGuess('');
    setAttempts(0);
    setMessage('');
    setGameOver(false);
  };

  const remaining = MAX_ATTEMPTS - attempts;

  // Hindari flash saat hydrasi
  if (!isInitialized) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
        <p className="text-zinc-500">Memuat game...</p>
      </div>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black p-4">
      <div className="w-full max-w-md bg-white dark:bg-zinc-900 p-8 rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-800 text-center">
        
        {/* Header */}
        <h1 className="text-3xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
          🎯 Tebak-tebakan Cok
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 mb-6 text-sm italic">
          "Tebak en jal yennn iso 1 - 100 tok, nek salah ojo sedih, nek bener yo seneng"
        </p>

        {/* Status Percobaan */}
        <div className="mb-6">
          <span className="text-xs uppercase tracking-wide text-zinc-400">Sisa percobaan gari</span>
          <div className="text-3xl font-bold mt-1">
            <span className={`${remaining <= 2 ? 'text-red-500' : 'text-green-600 dark:text-green-400'}`}>
              {remaining}
            </span>
            <span className="text-zinc-400 text-lg"> / {MAX_ATTEMPTS}</span>
          </div>
        </div>

        {/* Form Input */}
        {!gameOver ? (
          <form onSubmit={handleGuess} className="flex flex-col gap-4">
            <input
              type="number"
              min="1"
              max="100"
              value={guess}
              onChange={handleInputChange}
              placeholder="Masukkan angka (1-100)"
              className="w-full px-4 py-3 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-center text-lg font-mono text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 transition-all"
              required
              disabled={gameOver}
            />
            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 active:scale-[0.98] rounded-xl font-semibold text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Nebak cok
            </button>
          </form>
        ) : (
          <button
            onClick={restartGame}
            className="w-full py-4 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 active:scale-[0.98] rounded-xl font-bold text-white transition-all"
          >
            Maen Maneh
          </button>
        )}

        {/* Pesan Feedback */}
        {message && (
          <div className={`mt-6 p-4 rounded-xl text-sm font-medium transition-all ${
            message.includes('benar') 
              ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 border border-green-200 dark:border-green-800' 
              : message.includes('Game over') 
                ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800' 
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700'
          }`}>
            {message}
          </div>
        )}
      </div>

      {/* Footer */}
      <p className="mt-8 text-zinc-400 dark:text-zinc-600 text-xs">
        Suwun wes main
      </p>
    </main>
  );
}