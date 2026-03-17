'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Phone, ClipboardList } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* Phone widget, bottom left */}
          <motion.a
            href="tel:+36709440231"
            initial={{ opacity: 0, x: -20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ delay: 0.2 }}
            className="fixed bottom-6 left-4 z-40 flex items-center gap-2.5 bg-anthracite border border-metal/25 text-white pl-3 pr-4 py-3 rounded-full shadow-lg hover:bg-anthracite-light transition-colors group"
            aria-label="Hívás indítása"
          >
            <div className="w-7 h-7 bg-cta rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
              <Phone className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-sm font-medium hidden sm:block">+36 70 944 0231</span>
          </motion.a>

          {/* CTA button, bottom right */}
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ delay: 0.3 }}
            className="fixed bottom-6 right-4 z-40"
          >
            <Link
              href="/kapcsolat"
              className="flex items-center gap-2 bg-cta hover:bg-cta-hover text-white pl-4 pr-5 py-3 rounded-full shadow-lg shadow-cta/30 transition-colors font-medium text-sm"
            >
              <ClipboardList className="w-4 h-4" />
              <span>Árajánlat Kérése</span>
            </Link>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
