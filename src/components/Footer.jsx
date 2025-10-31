import { motion } from 'framer-motion'
import { 
  Code, 
  Linkedin, 
  Github, 
  Award, 
  Mail,
  Heart,
  Sparkles
} from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/andrew-smith-aa3a4a165/',
      icon: Linkedin,
      color: 'text-blue-400 hover:text-blue-300',
      bgColor: 'bg-blue-500/20 hover:bg-blue-500/30'
    },
    {
      name: 'GitHub',
      url: 'https://github.com/andrewsmith',
      icon: Github,
      color: 'text-gray-300 hover:text-white',
      bgColor: 'bg-gray-600/20 hover:bg-gray-600/30'
    },
    {
      name: 'Credly',
      url: 'https://www.credly.com/users/andrew-smith.032997c4',
      icon: Award,
      color: 'text-orange-400 hover:text-orange-300',
      bgColor: 'bg-orange-500/20 hover:bg-orange-500/30'
    },
    {
      name: 'Email',
      url: 'mailto:andrew.smith@example.com',
      icon: Mail,
      color: 'text-red-400 hover:text-red-300',
      bgColor: 'bg-red-500/20 hover:bg-red-500/30'
    }
  ]

  const quickLinks = [
    { name: 'About', path: '/about' },
    { name: 'Experience', path: '/experience' },
    { name: 'Projects', path: '/projects' },
    { name: 'Skills', path: '/skills' },
    { name: 'Contact', path: '/contact' }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <footer className="bg-black/80 backdrop-blur-xl border-t border-secondary-800/50 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-400/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-600/5 rounded-full blur-3xl"></div>
      
      <div className="container-custom py-16 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-4 gap-12"
        >
          {/* Brand Section */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-2"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-accent-600 rounded-xl blur-lg opacity-75"></div>
                <Code className="relative h-10 w-10 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-gradient">Andrew Smith</span>
                <span className="text-sm text-secondary-400 font-mono">Full-Stack Developer</span>
              </div>
            </div>
            <p className="text-secondary-300 mb-8 max-w-md leading-relaxed">
              Full-Stack Developer & DevOps Engineer passionate about creating innovative solutions 
              and building scalable applications that make a difference.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-xl ${social.bgColor} ${social.color} transition-all duration-300 hover:scale-110 hover:shadow-glow`}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h3 className="text-xl font-bold mb-6 text-gradient">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.li 
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  viewport={{ once: true }}
                >
                  <a
                    href={link.path}
                    className="text-secondary-300 hover:text-primary-300 transition-colors duration-300 font-medium"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants}>
            <h3 className="text-xl font-bold mb-6 text-gradient">Contact</h3>
            <div className="space-y-3 text-secondary-300">
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                viewport={{ once: true }}
                className="font-medium"
              >
                andrew.smith@example.com
              </motion.p>
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
                className="font-medium"
              >
                +1 (555) 123-4567
              </motion.p>
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
                className="font-medium"
              >
                United States
              </motion.p>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="border-t border-secondary-800/50 mt-12 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-secondary-400 text-sm font-medium">
              © {currentYear} Andrew Smith. All rights reserved.
            </p>
            <motion.p 
              className="text-secondary-400 text-sm flex items-center gap-2 mt-4 md:mt-0 font-medium"
              whileHover={{ scale: 1.05 }}
            >
              Made with <Heart className="h-4 w-4 text-red-500 animate-pulse" /> using React & Tailwind CSS
            </motion.p>
          </div>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <motion.div
        animate={{ y: [-5, 5, -5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-10 right-20 text-primary-300/20"
      >
        <Sparkles className="h-6 w-6" />
      </motion.div>
      <motion.div
        animate={{ y: [5, -5, 5] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-20 text-accent-500/20"
      >
        <Code className="h-8 w-8" />
      </motion.div>
    </footer>
  )
}

export default Footer
