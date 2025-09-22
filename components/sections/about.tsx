'use client';

import { motion } from 'framer-motion';
import { Code, Palette, Zap, Users, Coffee, Heart } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

const About = () => {
  const skills = [
    { name: 'React/Next.js', level: 90, color: 'bg-blue-500' },
    { name: 'Node.js', level: 85, color: 'bg-green-500' },
    { name: 'MongoDB', level: 80, color: 'bg-green-600' },
    { name: 'TypeScript', level: 85, color: 'bg-blue-600' },
    { name: 'Tailwind CSS', level: 90, color: 'bg-cyan-500' },
    { name: 'Docker', level: 75, color: 'bg-blue-400' },
  ];

  const values = [
    {
      icon: Code,
      title: 'Code Propre',
      description: 'J\'écris du code lisible, maintenable et bien structuré en suivant les meilleures pratiques.',
    },
    {
      icon: Zap,
      title: 'Performance',
      description: 'Optimisation constante pour des applications rapides et efficaces.',
    },
    {
      icon: Palette,
      title: 'UX/UI',
      description: 'Design intuitif et expérience utilisateur exceptionnelle.',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Travail en équipe efficace et communication transparente.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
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
            <h2 className="text-3xl sm:text-4xl font-bold">À propos de moi</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Développeur passionné avec une approche moderne du développement web
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Personal Story */}
            <motion.div variants={itemVariants} className="space-y-6">
              <Card className="border-2 hover:border-blue-500/20 transition-colors">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Heart className="w-5 h-5 text-red-500" />
                    <span>Ma passion</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Développeur full-stack junior passionné par la création d'applications web modernes et performantes. 
                    J'aime transformer des idées complexes en solutions digitales élégantes et fonctionnelles.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Spécialisé dans l'écosystème JavaScript moderne avec React, Next.js, Node.js et MongoDB, 
                    je m'efforce constamment d'apprendre et d'appliquer les meilleures pratiques du développement web.
                  </p>
                  <div className="flex items-center space-x-2 pt-2">
                    <Coffee className="w-4 h-4 text-amber-600" />
                    <span className="text-sm text-muted-foreground">
                      Alimenté par le café et la curiosité technologique
                    </span>
                  </div>
                </CardContent>
              </Card>

              {/* Values */}
              <div className="grid sm:grid-cols-2 gap-4">
                {values.map((value) => (
                  <motion.div key={value.title} variants={itemVariants}>
                    <Card className="h-full hover:bg-accent/5 transition-colors">
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                            <value.icon className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <h3 className="font-semibold mb-1">{value.title}</h3>
                            <p className="text-sm text-muted-foreground">{value.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Skills */}
            <motion.div variants={itemVariants} className="space-y-6">
              <Card className="border-2">
                <CardHeader>
                  <CardTitle>Compétences techniques</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {skills.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="space-y-2"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{skill.name}</span>
                        <span className="text-sm text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="relative">
                        <Progress value={0} className="h-2" />
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: index * 0.1 + 0.5 }}
                          className={`absolute top-0 left-0 h-2 rounded-full ${skill.color}`}
                        />
                      </div>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>

              {/* Contact Info */}
              <Card className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 border-2">
                <CardHeader>
                  <CardTitle>Contact</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <span className="text-white text-sm">@</span>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-medium">moufidzakaria92@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-blue-600 rounded-lg flex items-center justify-center">
                      <span className="text-white text-sm">📱</span>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Téléphone</p>
                      <p className="font-medium">06 88 61 10 05</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;