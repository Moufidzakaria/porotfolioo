'use client';

import { motion } from 'framer-motion';
import { Heart, Code2, ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-border/40">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-6"
        >
          {/* Logo */}
          <div className="flex justify-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Code2 className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl">Zakaria Moufid</span>
            </div>
          </div>

          {/* Copyright */}
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-1 text-muted-foreground">
            <span>© {currentYear} Développé avec</span>
            <Heart className="w-4 h-4 text-red-500 animate-pulse" />
            <span>par Zakaria Moufid</span>
          </div>

          {/* Tech Stack */}
          <p className="text-sm text-muted-foreground">
            Construit avec Next.js, React, Tailwind CSS, Framer Motion & MongoDB
          </p>

          {/* Back to Top */}
          <Button
            variant="outline"
            size="icon"
            onClick={scrollToTop}
            className="mx-auto hover:bg-accent/50"
          >
            <ArrowUp className="w-4 h-4" />
          </Button>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;