import './tailwind.css';
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-gray-50">
      <h1 className="text-3xl font-bold text-blue-600">
        Tailwind Working 🎉
      </h1>
      <button className="px-4 py-2 rounded-md bg-black text-white hover:bg-gray-800 transition">
        Test Button
      </button>
      <p className="text-sm text-gray-600">
        Edit <code>src/App.jsx</code> and save to test HMR
      </p>
    </div>
  );
}

