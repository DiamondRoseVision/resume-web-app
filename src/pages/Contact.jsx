import { motion } from 'framer-motion'
import { useState } from 'react'
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Award,
  Send,
  Sparkles,
  Star,
  Shield,
  Globe,
  MessageSquare
} from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setFormData({ name: '', email: '', subject: '', message: '' })
      alert('Thank you for your message! I will get back to you soon.')
    }, 2000)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'drewchristianxs@gmail.com',
      link: 'mailto:drewchristianxs@gmail.com'
    },
    {
      icon: Globe,
      label: 'LinkedIn',
      value: 'linkedin.com/in/andrew-smith-aa3a4a165',
      link: 'https://www.linkedin.com/in/andrew-smith-aa3a4a165/'
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/DiamondRoseVision/Labs-Coding',
      link: 'https://github.com/DiamondRoseVision/Labs-Coding'
    },
    {
      icon: Award,
      label: 'Credly',
      value: 'credly.com/users/andrewsmith.032997c4',
      link: 'https://www.credly.com/users/andrewsmith.032997c4'
    }
  ]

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
            Let's Connect
          </motion.div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Get In <span className="text-gradient">Touch</span>
          </h1>
          <p className="text-xl text-secondary-300 max-w-3xl mx-auto">
            I'm always interested in new opportunities and exciting projects. Let's discuss how we can work together 
            to bring your ideas to life with secure, scalable solutions.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="card">
              <div className="flex items-center mb-8">
                <div className="bg-gradient-to-br from-primary-400 to-accent-600 rounded-2xl p-3 mr-4">
                  <MessageSquare className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-2xl font-semibold text-gradient">Contact Information</h2>
              </div>

              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <motion.a
                    key={info.label}
                    href={info.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center group"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                    whileHover={{ x: 10 }}
                  >
                    <div className="bg-secondary-800/50 rounded-xl p-3 mr-4 group-hover:bg-primary-400/20 transition-colors">
                      <info.icon className="h-5 w-5 text-primary-300" />
                    </div>
                    <div>
                      <div className="text-sm text-secondary-400">{info.label}</div>
                      <div className="font-medium text-secondary-200 group-hover:text-primary-300 transition-colors">
                        {info.value}
                      </div>
                    </div>
                  </motion.a>
                ))}
              </div>

              <div className="mt-8 p-6 bg-secondary-800/30 rounded-xl border border-secondary-700/50">
                <h3 className="text-lg font-semibold text-secondary-200 mb-3">Professional Focus</h3>
                <ul className="space-y-2 text-sm text-secondary-300">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-primary-400 rounded-full mr-3"></div>
                    Cybersecurity & Information Security
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-primary-400 rounded-full mr-3"></div>
                    Cloud Engineering & DevOps
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-primary-400 rounded-full mr-3"></div>
                    Web Application Development
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-primary-400 rounded-full mr-3"></div>
                    Penetration Testing & Security Research
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="card">
              <div className="flex items-center mb-8">
                <div className="bg-gradient-to-br from-primary-400 to-accent-600 rounded-2xl p-3 mr-4">
                  <Send className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-2xl font-semibold text-gradient">Send Message</h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-secondary-200 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-secondary-800/50 border border-secondary-700 rounded-xl text-white placeholder-secondary-400 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all duration-300"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-secondary-200 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-secondary-800/50 border border-secondary-700 rounded-xl text-white placeholder-secondary-400 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all duration-300"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-secondary-200 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-secondary-800/50 border border-secondary-700 rounded-xl text-white placeholder-secondary-400 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all duration-300"
                    placeholder="Project inquiry, collaboration, etc."
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-secondary-200 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-secondary-800/50 border border-secondary-700 rounded-xl text-white placeholder-secondary-400 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all duration-300 resize-none"
                    placeholder="Tell me about your project or how I can help..."
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isSubmitting ? (
                    <>
                      <div className="loading-dots">
                        <div></div>
                        <div></div>
                        <div></div>
                      </div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5" />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16"
        >
          <div className="card text-center">
            <div className="flex items-center justify-center mb-6">
              <div className="bg-gradient-to-br from-primary-400 to-accent-600 rounded-2xl p-3 mr-4">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-2xl font-semibold text-gradient">Why Work With Me?</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-gradient-to-br from-primary-400 to-accent-600 rounded-2xl w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-secondary-200 mb-2">Security-First Approach</h3>
                <p className="text-secondary-300 text-sm">
                  Every solution is built with security best practices and comprehensive testing
                </p>
              </div>

              <div className="text-center">
                <div className="bg-gradient-to-br from-primary-400 to-accent-600 rounded-2xl w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Globe className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-secondary-200 mb-2">Full-Stack Expertise</h3>
                <p className="text-secondary-300 text-sm">
                  End-to-end development from frontend to backend and cloud infrastructure
                </p>
              </div>

              <div className="text-center">
                <div className="bg-gradient-to-br from-primary-400 to-accent-600 rounded-2xl w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-secondary-200 mb-2">Certified Professional</h3>
                <p className="text-secondary-300 text-sm">
                  Industry-recognized certifications in cybersecurity, networking, and cloud technologies
                </p>
              </div>
            </div>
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
        <MessageSquare className="h-8 w-8" />
      </motion.div>
    </div>
  )
}

export default Contact
