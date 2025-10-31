import { motion } from 'framer-motion'
import {
  Github,
  ExternalLink,
  Shield,
  Cloud,
  Code,
  Database,
  Network,
  Bug,
  Sparkles,
  Star,
  Zap,
  Lock,
  Server,
  Globe
} from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      title: 'Secure Web Application Platform',
      description: 'Full-stack web application with comprehensive security features including authentication, authorization, and vulnerability protection.',
      category: 'Web Development & Security',
      technologies: ['React', 'Node.js', 'AWS', 'FortiGate', 'ModSecurity'],
      github: 'https://github.com/DiamondRoseVision/Labs-Coding',
      live: '#',
      image: '/api/placeholder/400/250',
      featured: true
    },
    {
      title: 'Cloud Infrastructure Automation',
      description: 'Automated cloud infrastructure deployment using CI/CD pipelines for production and development environments.',
      category: 'Cloud Engineering',
      technologies: ['AWS', 'Terraform', 'Docker', 'GitHub Actions', 'Ubuntu'],
      github: 'https://github.com/DiamondRoseVision/Labs-Coding',
      live: '#',
      image: '/api/placeholder/400/250',
      featured: true
    },
    {
      title: 'Security Monitoring Dashboard',
      description: 'Real-time security monitoring solution using Grafana and Prometheus for system and network security.',
      category: 'Security & Monitoring',
      technologies: ['Grafana', 'Prometheus', 'Python', 'Wazuh SIEM', 'VMware'],
      github: 'https://github.com/DiamondRoseVision/Labs-Coding',
      live: '#',
      image: '/api/placeholder/400/250',
      featured: true
    },
    {
      title: 'Penetration Testing Toolkit',
      description: 'Comprehensive penetration testing toolkit for web application security assessment and vulnerability discovery.',
      category: 'Security Research',
      technologies: ['Burp Suite', 'Python', 'Bash', 'Web Security', 'Bug Bounty'],
      github: 'https://github.com/DiamondRoseVision/Labs-Coding',
      live: '#',
      image: '/api/placeholder/400/250',
      featured: false
    },
    {
      title: 'Home Lab Infrastructure',
      description: 'Enterprise-grade home lab setup with 72 CPUs, 1260 GB RAM, 12 TB Storage, Cisco Switch, and FortiGate 60F.',
      category: 'Infrastructure',
      technologies: ['VMware', 'Ubuntu', 'Cisco', 'FortiGate', 'Network Security'],
      github: 'https://github.com/DiamondRoseVision/Labs-Coding',
      live: '#',
      image: '/api/placeholder/400/250',
      featured: false
    },
    {
      title: 'API Security Assessment Tool',
      description: 'Automated API security testing tool for identifying vulnerabilities in RESTful APIs and web services.',
      category: 'Security Tools',
      technologies: ['Python', 'REST APIs', 'Security Testing', 'Automation', 'JSON'],
      github: 'https://github.com/DiamondRoseVision/Labs-Coding',
      live: '#',
      image: '/api/placeholder/400/250',
      featured: false
    }
  ]

  const categories = ['All', 'Web Development & Security', 'Cloud Engineering', 'Security & Monitoring', 'Security Research', 'Infrastructure', 'Security Tools']

  return (
    <div className="min-h-screen pt-24 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary-400/5 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent-600/5 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>

      <div className="container-custom relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-400/10 border border-primary-400/20 text-primary-300 text-sm font-medium mb-6"
          >
            <Sparkles className="h-4 w-4" />
            My Work
          </motion.div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h1>
          <p className="text-xl text-secondary-300 max-w-3xl mx-auto">
            A showcase of my work in cybersecurity, cloud engineering, and web development
          </p>
        </motion.div>

        {/* GitHub Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-12"
        >
          <div className="grid md:grid-cols-3 gap-6">
            <motion.a
              href="https://github.com/DiamondRoseVision/Labs-Coding"
              target="_blank"
              rel="noopener noreferrer"
              className="card-hover group"
              whileHover={{ y: -5 }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Github className="h-8 w-8 text-primary-300 mr-3" />
                  <div>
                    <h3 className="text-lg font-semibold text-secondary-200">GitHub Profile</h3>
                    <p className="text-secondary-400 text-sm">View my repositories</p>
                  </div>
                </div>
                <ExternalLink className="h-5 w-5 text-secondary-400 group-hover:text-primary-300 transition-colors" />
              </div>
            </motion.a>

            <motion.a
              href="https://www.linkedin.com/in/andrew-smith-aa3a4a165/"
              target="_blank"
              rel="noopener noreferrer"
              className="card-hover group"
              whileHover={{ y: -5 }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Globe className="h-8 w-8 text-primary-300 mr-3" />
                  <div>
                    <h3 className="text-lg font-semibold text-secondary-200">LinkedIn</h3>
                    <p className="text-secondary-400 text-sm">Professional profile</p>
                  </div>
                </div>
                <ExternalLink className="h-5 w-5 text-secondary-400 group-hover:text-primary-300 transition-colors" />
              </div>
            </motion.a>

            <motion.a
              href="https://www.credly.com/users/andrewsmith.032997c4"
              target="_blank"
              rel="noopener noreferrer"
              className="card-hover group"
              whileHover={{ y: -5 }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Shield className="h-8 w-8 text-primary-300 mr-3" />
                  <div>
                    <h3 className="text-lg font-semibold text-secondary-200">Certifications</h3>
                    <p className="text-secondary-400 text-sm">View on Credly</p>
                  </div>
                </div>
                <ExternalLink className="h-5 w-5 text-secondary-400 group-hover:text-primary-300 transition-colors" />
              </div>
            </motion.a>
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              className="card-hover group"
              whileHover={{ y: -10 }}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden rounded-xl mb-6">
                <div className="aspect-video bg-gradient-to-br from-primary-400/20 to-accent-600/20 flex items-center justify-center">
                  {project.category === 'Web Development & Security' ? (
                    <Globe className="h-16 w-16 text-primary-300/50" />
                  ) : project.category === 'Cloud Engineering' ? (
                    <Cloud className="h-16 w-16 text-primary-300/50" />
                  ) : project.category === 'Security & Monitoring' ? (
                    <Shield className="h-16 w-16 text-primary-300/50" />
                  ) : project.category === 'Security Research' ? (
                    <Bug className="h-16 w-16 text-primary-300/50" />
                  ) : project.category === 'Infrastructure' ? (
                    <Server className="h-16 w-16 text-primary-300/50" />
                  ) : (
                    <Lock className="h-16 w-16 text-primary-300/50" />
                  )}
                </div>
                {project.featured && (
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-gradient-to-r from-primary-400 to-accent-600 text-white text-xs font-semibold rounded-full">
                      Featured
                    </span>
                  </div>
                )}
              </div>

              {/* Project Content */}
              <div className="space-y-4">
                <div>
                  <span className="inline-block px-3 py-1 bg-secondary-800/50 text-primary-300 text-xs font-medium rounded-full mb-3">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-bold text-secondary-200 mb-2 group-hover:text-gradient transition-all duration-300">
                    {project.title}
                  </h3>
                  <p className="text-secondary-400 text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-secondary-800/30 text-secondary-300 text-xs rounded border border-secondary-700 hover:border-primary-400 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="flex gap-3 pt-2">
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-secondary-400 hover:text-primary-300 transition-colors text-sm"
                    whileHover={{ scale: 1.05 }}
                  >
                    <Github className="h-4 w-4" />
                    Code
                  </motion.a>
                  {project.live !== '#' && (
                    <motion.a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-secondary-400 hover:text-primary-300 transition-colors text-sm"
                      whileHover={{ scale: 1.05 }}
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live Demo
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center"
        >
          <div className="card">
            <div className="flex items-center justify-center mb-6">
              <div className="bg-gradient-to-br from-primary-400 to-accent-600 rounded-2xl p-3 mr-4">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-2xl font-semibold text-gradient">Ready to Collaborate?</h2>
            </div>
            <p className="text-secondary-300 mb-6 max-w-2xl mx-auto">
              I'm always interested in new opportunities and exciting projects. Let's discuss how we can work together
              to bring your ideas to life with secure, scalable solutions.
            </p>
            <motion.a
              href="/contact"
              className="btn-primary inline-flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
            >
              <Globe className="h-5 w-5" />
              Get In Touch
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <motion.div
        animate={{ y: [-10, 10, -10] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 right-20 text-primary-300/20"
      >
        <Star className="h-6 w-6" />
      </motion.div>
      <motion.div
        animate={{ y: [10, -10, 10] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/3 left-20 text-accent-500/20"
      >
        <Code className="h-8 w-8" />
      </motion.div>
    </div>
  )
}

export default Projects
