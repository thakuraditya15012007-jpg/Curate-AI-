@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
@import "tailwindcss";

@layer base {
  body {
    font-family: 'Inter', system-ui, sans-serif;
    background-color: #020617; /* slate-950 */
    color: #f4f4f5; /* zinc-100 */
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: 'Space Grotesk', system-ui, sans-serif;
  }

  code, pre {
    font-family: 'JetBrains Mono', monospace;
  }
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: #020617;
}

::-webkit-scrollbar-thumb {
  background: #1e293b;
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: #8b5cf6;
}

/* Glassmorphism Classes */
.glass-panel {
  background: rgba(15, 23, 42, 0.45);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px border-slate-800;
}

.glow-btn {
  position: relative;
  transition: all 0.3s ease;
}

.glow-btn::after {
  content: '';
  position: absolute;
  inset: -2px;
  background: linear-gradient(90deg, #8b5cf6, #d946ef);
  border-radius: inherit;
  z-index: -1;
  opacity: 0;
  transition: opacity 0.3s ease;
  filter: blur(4px);
}

.glow-btn:hover::after {
  opacity: 0.65;
}

/* Typing indicator animations */
@keyframes aura-bounce {
  0%, 100% {
    transform: translateY(0);
    opacity: 0.4;
  }
  50% {
    transform: translateY(-4px);
    opacity: 1;
  }
}

.typing-dot {
  animation: aura-bounce 1.4s infinite ease-in-out;
}

.typing-dot:nth-child(1) {
  animation-delay: 0s;
}

.typing-dot:nth-child(2) {
  animation-delay: 0.2s;
}

.typing-dot:nth-child(3) {
  animation-delay: 0.4s;
}

/* Pulse Glow */
@keyframes neon-pulse {
  0%, 100% {
    box-shadow: 0 0 5px rgba(139, 92, 246, 0.2), 0 0 10px rgba(139, 92, 246, 0.1);
  }
  50% {
    box-shadow: 0 0 15px rgba(139, 92, 246, 0.4), 0 0 25px rgba(139, 92, 246, 0.2);
  }
}

.neon-glow {
  animation: neon-pulse 3s infinite ease-in-out;
}

@keyframes shimmer-anim {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}

.animate-shimmer {
  animation: shimmer-anim 2.5s infinite linear;
}


