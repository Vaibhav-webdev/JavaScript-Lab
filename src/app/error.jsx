'use client'; // Error components must be Client Components

import { useEffect } from 'react';
import { RefreshCw } from 'lucide-react';

export default function Error({ error, reset }) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-[#030303] px-4">
      {/* Container with Yellow/Orange glow */}
      <div className="relative flex max-w-md flex-col items-center rounded-2xl border border-white/10 bg-[#0a0a0a]/80 p-8 text-center backdrop-blur-xl shadow-[0_0_30px_rgba(234,179,8,0.1)]">
        
        {/* Warning Icon with Amber/Yellow Glow */}
        <div className="absolute -top-6 flex h-12 w-12 items-center justify-center rounded-full border border-yellow-500/30 bg-[#030303] shadow-[0_0_15px_rgba(234,179,8,0.4)]">
          <span className="text-xl font-bold text-yellow-400">!</span>
        </div>

        {/* Heading with Yellow to Orange Gradient */}
        <h2 className="mt-4 text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
          Compilation Error
        </h2>
        
        <p className="mt-4 text-sm text-gray-400">
          Something went wrong while rendering this component. Our lab equipment needs a quick restart.
        </p>

        {/* Updated Button to Yellow/Orange Theme */}
        <button
          onClick={() => reset()}
          className="flex justify-center items-center gap-2 mt-8 rounded-lg border border-yellow-500/30 bg-yellow-500/10 px-6 py-2.5 text-sm font-medium text-yellow-400 transition-all duration-300 hover:border-orange-500/60 hover:bg-orange-500/20 hover:text-orange-400 hover:shadow-[0_0_20px_rgba(249,115,22,0.3)]"
        >
          <div><RefreshCw size={16}/></div>
          <div>Re-run Code</div>
        </button>
      </div>
    </div>
  );
}