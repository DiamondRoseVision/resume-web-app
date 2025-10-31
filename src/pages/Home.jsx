import { motion } from 'framer-motion'
import { 
  Github, 
  Linkedin, 
  Award, 
  Mail, 
  MapPin, 
  Calendar,
  Shield,
  Code,
  Cloud,
  Database,
  Globe,
  Zap
} from 'lucide-react'

const Home = () => {
  const stats = [
    { icon: Shield, label: 'Security Clearance', value: 'TS/SCI (Expired)' },
    { icon: Code, label: 'Years Experience', value: '5+ Years' },
    { icon: Cloud, label: 'Cloud Platforms', value: 'AWS, Azure' },
    { icon: Database, label: 'Technologies', value: '15+ Stacks' }
  ]

  const quickLinks = [
    { title: 'About Me', description: 'Learn about my background and expertise', href: '/about', icon: Globe },
    { title: 'Experience', description: 'View my professional journey', href: '/experience', icon: Calendar },
    { title: 'Skills', description: 'Explore my technical capabilities', href: '/skills', icon: Code },
    { title: 'Projects', description: 'See my latest work', href: '/projects', icon: Zap }
  ]

  return (
    <div className="min-h-screen pt-24 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary-400/5 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent-600/5 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>

      <div className="container-custom relative z-10">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-400/10 border border-primary-400/20 text-primary-300 text-sm font-medium mb-6"
          >
            <Shield className="h-4 w-4" />
            Available for new opportunities
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Andrew C. <span className="text-gradient">Smith</span>
          </h1>
          
          <h2 className="text-2xl md:text-3xl text-secondary-300 mb-8">
            Computer Scientist
          </h2>
          
          <p className="text-xl text-secondary-400 max-w-4xl mx-auto mb-8 leading-relaxed">
            Former TS/SCI cleared Geospatial Intelligence Analyst with strong background 
            in cybersecurity, DevOps, Web Development, Cloud Security & Engineering,and enterprise solutions architecture.
          </p>

          {/* Contact Info */}
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <motion.a
              href="mailto:drewchristianxs@gmail.com"
              className="flex items-center gap-2 text-secondary-300 hover:text-primary-300 transition-colors"
              whileHover={{ scale: 1.05 }}
            >
              <Mail className="h-5 w-5" />
              drewchristianxs@gmail.com
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/andrew-smith-aa3a4a165/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-secondary-300 hover:text-primary-300 transition-colors"
              whileHover={{ scale: 1.05 }}
            >
              <Linkedin className="h-5 w-5" />
              LinkedIn
            </motion.a>
            <motion.a
              href="https://github.com/DiamondRoseVision/Labs-Coding"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-secondary-300 hover:text-primary-300 transition-colors"
              whileHover={{ scale: 1.05 }}
            >
              <Github className="h-5 w-5" />
              GitHub
            </motion.a>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-4 mb-12">
            <motion.a
              href="https://www.linkedin.com/in/andrew-smith-aa3a4a165/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-secondary-900/50 hover:bg-secondary-800/50 p-4 rounded-xl border border-secondary-700 hover:border-primary-400 transition-all duration-300"
              whileHover={{ y: -5, scale: 1.05 }}
            >
              <Linkedin className="h-6 w-6 text-primary-300" />
            </motion.a>
            <motion.a
              href="https://github.com/DiamondRoseVision/Labs-Coding"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-secondary-900/50 hover:bg-secondary-800/50 p-4 rounded-xl border border-secondary-700 hover:border-primary-400 transition-all duration-300"
              whileHover={{ y: -5, scale: 1.05 }}
            >
              <Github className="h-6 w-6 text-primary-300" />
            </motion.a>
            <motion.a
              href="https://www.credly.com/users/andrewsmith.032997c4"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-secondary-900/50 hover:bg-secondary-800/50 p-4 rounded-xl border border-secondary-700 hover:border-primary-400 transition-all duration-300"
              whileHover={{ y: -5, scale: 1.05 }}
            >
              <Award className="h-6 w-6 text-primary-300" />
            </motion.a>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              className="card text-center group"
              whileHover={{ y: -10 }}
            >
              <div className="bg-gradient-to-br from-primary-400 to-accent-600 rounded-2xl w-12 h-12 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-gradient mb-2">{stat.value}</div>
              <div className="text-secondary-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-center mb-8">
            Explore My <span className="text-gradient">Portfolio</span>
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickLinks.map((link, index) => (
              <motion.a
                key={link.title}
                href={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                className="card-hover group"
                whileHover={{ y: -10 }}
              >
                <div className="bg-gradient-to-br from-primary-400 to-accent-600 rounded-2xl w-12 h-12 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <link.icon className="h-6 w-6 text-white" />
                </div>
                <h4 className="text-lg font-semibold mb-2 group-hover:text-gradient transition-all duration-300">
                  {link.title}
                </h4>
                <p className="text-secondary-400 text-sm">
                  {link.description}
                </p>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <motion.div
        animate={{ y: [-10, 10, -10] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 right-20 text-primary-300/20"
      >
        <Shield className="h-6 w-6" />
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

export default Home
