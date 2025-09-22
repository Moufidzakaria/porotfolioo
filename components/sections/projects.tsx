'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github, Database, Globe, Code, Server, Smartphone } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'Next.js Form Project',
      description: 'Application web complète avec formulaires dynamiques, gestion des données utilisateur et interface moderne. Intégration MongoDB pour la persistance des données et containerisation Docker pour le déploiement.',
      image: 'https://images.pexels.com/photos/11035471/pexels-photo-11035471.jpeg?auto=compress&cs=tinysrgb&w=600',
      technologies: ['Next.js', 'MongoDB', 'Docker', 'TypeScript', 'Tailwind CSS'],
      features: [
        'Formulaires dynamiques avec validation',
        'Gestion d\'état avancée',
        'Interface utilisateur responsive',
        'Intégration base de données',
        'Containerisation Docker'
      ],
      links: {
        github: '#',
        demo: '#'
      },
      icon: Code,
      category: 'Full-Stack'
    },
    {
      id: 2,
      title: 'Scraper Jumia iPhone 13',
      description: 'Outil de web scraping automatisé utilisant Playwright pour extraire les données de produits iPhone 13 sur Jumia. Analyse des prix, disponibilité et caractéristiques techniques en temps réel.',
      image: 'https://images.pexels.com/photos/1482476/pexels-photo-1482476.jpeg?auto=compress&cs=tinysrgb&w=600',
      technologies: ['Playwright', 'Node.js', 'JavaScript', 'Web Scraping'],
      features: [
        'Scraping automatisé avec Playwright',
        'Extraction de données en temps réel',
        'Gestion des pages dynamiques',
        'Export des données structurées',
        'Surveillance des prix'
      ],
      links: {
        github: '#',
        demo: '#'
      },
      icon: Smartphone,
      category: 'Automation'
    },
    {
      id: 3,
      title: 'eBay Scraper avec MongoDB',
      description: 'Solution de scraping avancée pour eBay avec stockage des données dans MongoDB. Surveillance automatique des enchères, analyse des tendances de prix et notifications en temps réel.',
      image: 'https://images.pexels.com/photos/159888/pexels-photo-159888.jpeg?auto=compress&cs=tinysrgb&w=600',
      technologies: ['Playwright', 'MongoDB', 'Node.js', 'Express', 'API REST'],
      features: [
        'Scraping multi-pages avec Playwright',
        'Stockage MongoDB optimisé',
        'API REST pour accès aux données',
        'Surveillance des enchères',
        'Dashboard d\'analyse'
      ],
      links: {
        github: '#',
        demo: '#'
      },
      icon: Database,
      category: 'Data Mining'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-accent/5">
      <div className="container mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
          className="space-y-16"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold">Mes Projets</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Découvrez mes réalisations récentes en développement full-stack et automation
            </p>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid lg:grid-cols-1 gap-8 max-w-5xl mx-auto">
            {projects.map((project, index) => (
              <motion.div key={project.id} variants={itemVariants}>
                <Card className="group overflow-hidden border-2 hover:border-blue-500/20 transition-all duration-300 hover:shadow-xl">
                  <div className={`grid ${index % 2 === 0 ? 'lg:grid-cols-2' : 'lg:grid-cols-2'} gap-0`}>
                    {/* Image Section */}
                    <div className={`relative overflow-hidden ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.3 }}
                        className="aspect-video lg:aspect-square"
                      >
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </motion.div>
                      
                      {/* Category Badge */}
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                          {project.category}
                        </Badge>
                      </div>

                      {/* Project Icon */}
                      <div className="absolute top-4 right-4 w-12 h-12 bg-background/90 backdrop-blur-sm rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <project.icon className="w-6 h-6 text-blue-600" />
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="p-8 flex flex-col justify-center space-y-6">
                      <div>
                        <CardTitle className="text-2xl mb-3 group-hover:text-blue-600 transition-colors">
                          {project.title}
                        </CardTitle>
                        <p className="text-muted-foreground leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      {/* Technologies */}
                      <div className="space-y-3">
                        <h4 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">
                          Technologies
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <Badge key={tech} variant="secondary" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Features */}
                      <div className="space-y-3">
                        <h4 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">
                          Fonctionnalités clés
                        </h4>
                        <ul className="space-y-1">
                          {project.features.slice(0, 3).map((feature, idx) => (
                            <li key={idx} className="text-sm text-muted-foreground flex items-start space-x-2">
                              <span className="w-1 h-1 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Links */}
                      <div className="flex space-x-3 pt-2">
                        <Button variant="outline" size="sm" className="hover:bg-accent/50">
                          <Github className="w-4 h-4 mr-2" />
                          Code
                        </Button>
                        <Button size="sm" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Démo
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* CTA Section */}
          <motion.div variants={itemVariants} className="text-center pt-8">
            <p className="text-muted-foreground mb-6">
              Intéressé par mon travail ? Discutons de votre prochain projet !
            </p>
            <Button
              size="lg"
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-8 py-3"
            >
              Démarrer un projet
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;