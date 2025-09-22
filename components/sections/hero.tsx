'use client';

import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail, Code, Database, Server } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const technologies = [
    { name: 'React/Next.js', icon: Code },
    { name: 'Node.js', icon: Server },
    { name: 'MongoDB', icon: Database },
  ];

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-16 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Profile Image Placeholder */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 260, damping: 20 }}
            className="mx-auto w-32 h-32 rounded-full bg-gradient-to-br from-blue-600 via-purple-600 to-orange-500 p-1"
          >
            <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
              <span className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                ZM
              </span>
            </div>
          </motion.div>

          {/* Name and Title */}
          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold"
            >
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500 bg-clip-text text-transparent">
                Zakaria Moufid
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-xl sm:text-2xl text-muted-foreground font-medium"
            >
              Développeur Full-Stack
            </motion.p>
          </div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            Passionné par le développement d'applications web modernes et performantes.
            Spécialisé en React, Next.js, Node.js et MongoDB avec une approche centrée sur
            l'expérience utilisateur et les bonnes pratiques.
          </motion.p>

          {/* Technologies */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex flex-wrap justify-center gap-4 max-w-md mx-auto"
          >
            {technologies.map((tech) => (
              <Badge
                key={tech.name}
                variant="secondary"
                className="px-4 py-2 text-sm font-medium bg-accent/50 hover:bg-accent transition-colors"
              >
                <tech.icon className="w-4 h-4 mr-2" />
                {tech.name}
              </Badge>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <Button
              size="lg"
              onClick={() => scrollToSection('projects')}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3"
            >
              Voir mes projets
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              onClick={() => scrollToSection('contact')}
              className="px-8 py-3 border-2 hover:bg-accent/50"
            >
              <Mail className="w-4 h-4 mr-2" />
              Me contacter
            </Button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
            className="flex justify-center space-x-6 pt-8"
          >
            <Button variant="ghost" size="icon" className="w-12 h-12 hover:bg-accent/50">
              <Github className="w-6 h-6" />
            </Button>
            <Button variant="ghost" size="icon" className="w-12 h-12 hover:bg-accent/50">
              <Linkedin className="w-6 h-6" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="w-12 h-12 hover:bg-accent/50"
              onClick={() => window.location.href = 'mailto:moufidzakaria92@gmail.com'}
            >
              <Mail className="w-6 h-6" />
            </Button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6 }}
            className="pt-16"
          >
            <Button
              variant="ghost"
              size="icon"
              onClick={() => scrollToSection('about')}
              className="animate-bounce hover:bg-transparent"
            >
              <ArrowDown className="w-6 h-6 text-muted-foreground" />
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;