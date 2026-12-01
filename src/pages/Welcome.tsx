import React from 'react';
import { motion } from 'framer-motion';
import { Coffee } from 'lucide-react';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUIStore } from '@/store';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const coffeeSteamPaths = [
  'M40 100 Q40 80 60 70 Q80 60 80 40',
  'M60 100 Q60 80 80 70 Q100 60 100 40',
  'M80 100 Q80 80 100 70 Q120 60 120 40',
];

export function Welcome() {
  const navigate = useNavigate();
  const { setWelcomeShown } = useUIStore();

  useEffect(() => {
    const timer = setTimeout(() => {
      setWelcomeShown(true);
      navigate('/');
    }, 4000);

    return () => clearTimeout(timer);
  }, [navigate, setWelcomeShown]);

  const handleEnter = () => {
    setWelcomeShown(true);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center relative overflow-hidden">
      {/* Background steam animation */}
      <div className="absolute inset-0" aria-hidden="true">
        {coffeeSteamPaths.map((path, i) => (
          <motion.svg
            key={i}
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-64 opacity-20 text-warm-brown"
            viewBox="0 0 160 120"
            preserveAspectRatio="none"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: [0, 0.15, 0], y: [20, -60, -100] }}
            transition={{ duration: 3, delay: i * 0.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              d={path}
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>
        ))}
      </div>

      {/* Floating coffee beans */}
      <div className="absolute inset-0" aria-hidden="true">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <motion.div
            key={i}
            className="absolute w-3 h-3 rounded-full bg-warm-brown/30"
            style={{
              left: `${10 + (i * 15) % 80}%`,
              top: `${20 + (i * 20) % 60}%`,
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0, 0.3, 0],
              scale: [0, 1, 0],
              y: [0, -100, -200],
              x: [0, (i % 2 === 0 ? 30 : -30), (i % 2 === 0 ? 60 : -60)],
            }}
            transition={{ duration: 6, delay: i * 0.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>

      <div className="relative z-10 px-6 text-center">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="inline-flex items-center justify-center w-28 h-28 rounded-2xl bg-warm-brown mb-6 shadow-[0_16px_48px_rgba(111,78,55,0.3)]">
            <Coffee className="w-14 h-14 text-white" />
          </div>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
        >
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-black-deep mb-2 tracking-tight">
            2 Coffee
          </h1>
        </motion.div>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
        >
          <p className="font-arabic text-lg md:text-xl text-black-deep/70 max-w-xs mx-auto leading-relaxed">
            حيث تلتقي كل فنجان قصة
          </p>
        </motion.div>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6, ease: 'easeOut' }}
        >
          <p className="text-sm text-black-deep/50 mt-2 font-arabic">
            قهوة مختصة تُحضر بشغف وتُقدم بكرم
          </p>
        </motion.div>

        {/* Enter button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8, ease: 'easeOut' }}
        >
          <Button size="lg" onClick={handleEnter} className="w-full max-w-xs mt-10">
            <span className="flex items-center justify-center gap-2">
              ادخل المقهى
              <Coffee className="w-5 h-5" />
            </span>
          </Button>
        </motion.div>

        {/* Skip text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-6 text-sm text-black-deep/40 font-arabic"
        >
          أو انتظر لدخول تلقائي...
        </motion.p>
      </div>
    </div>
  );
}