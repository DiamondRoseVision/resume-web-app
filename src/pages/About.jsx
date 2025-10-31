import { motion } from 'framer-motion'
import {
  User,
  GraduationCap,
  MapPin,
  Mail,
  Phone,
  Globe,
  Award,
  Target,
  Heart,
  Sparkles,
  Star,
  Shield,
  Code,
  Cloud
} from 'lucide-react'

const About = () => {
  const personalInfo = [
    { icon: Mail, label: 'Email', value: 'drewchristianxs@gmail.com' },
    { icon: Globe, label: 'LinkedIn', value: 'linkedin.com/in/andrew-smith-aa3a4a165' },
    { icon: Award, label: 'Credly', value: 'credly.com/users/andrewsmith.032997c4' },
    { icon: Code, label: 'GitHub', value: 'github.com/DiamondRoseVision/Labs-Coding' }
  ]

  const education = [
    {
      degree: 'Master of Science Software Engineering, DevOps',
      institution: 'Western Governor\'s University',
      year: 'Currently Enrolled',
      description: 'Focus on DevOps practices and software engineering principles'
    },
    {
      degree: 'Master of Science Cybersecurity & Information Assurance',
      institution: 'Western Governor\'s University',
      year: 'Competency Based',
      description: 'Advanced cybersecurity and information assurance studies'
    },
    {
      degree: 'Bachelor of Science Computer Science',
      institution: 'University of Phoenix',
      year: '3.75 GPA',
      description: 'Comprehensive computer science education with strong academic performance'
    },
    {
      degree: 'Cloud Computing Undergraduate Certificate',
      institution: 'University of Phoenix',
      year: '3.84 GPA',
      description: 'Specialized cloud computing and infrastructure knowledge'
    }
  ]

  const values = [
    {
      icon: Shield,
      title: 'Security-First',
      description: 'Committed to implementing robust security measures and best practices in all projects'
    },
    {
      icon: Target,
      title: 'Goal-Oriented',
      description: 'Focused on delivering high-quality solutions that meet business objectives and exceed expectations'
    },
    {
      icon: Heart,
      title: 'Passionate',
      description: 'Deeply passionate about technology, cybersecurity, and continuous learning'
    },
    {
      icon: Cloud,
      title: 'Innovation-Driven',
      description: 'Always exploring new technologies and methodologies to create better solutions'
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
            About Me
          </motion.div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h1>
          <p className="text-xl text-secondary-300 max-w-3xl mx-auto">
            A dedicated Solutions Architect and Information Security Analyst with a strong background in
            cybersecurity, cloud engineering, and full-stack development. Former TS/SCI cleared military professional.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Personal Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="card">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-primary-400 to-accent-600 rounded-2xl p-3 mr-4">
                  <User className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-2xl font-semibold text-gradient">Contact Information</h2>
              </div>

              <div className="space-y-4">
                {personalInfo.map((info, index) => (
                  <motion.div
                    key={info.label}
                    className="flex items-center"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  >
                    <div className="bg-secondary-800/50 rounded-xl p-2 mr-3">
                      <info.icon className="h-5 w-5 text-primary-300" />
                    </div>
                    <div>
                      <div className="text-sm text-secondary-400">{info.label}</div>
                      <div className="font-medium text-secondary-200">{info.value}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Professional Summary */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="card">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-primary-400 to-accent-600 rounded-2xl p-3 mr-4">
                  <Award className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-2xl font-semibold text-gradient">Professional Summary</h2>
              </div>

              <div className="space-y-4 text-secondary-300 leading-relaxed">
                <p>
                  I am a Solutions Architect and Information Security Analyst with over 5 years of experience
                  in cybersecurity, cloud engineering, and full-stack development. My expertise spans across
                  web application penetration testing, cloud security engineering, and enterprise solutions architecture.
                </p>
                <p>
                  With a strong foundation in both offensive and defensive security practices, I have successfully
                  delivered numerous projects ranging from secure web applications to enterprise-level cloud
                  infrastructure. My background includes ethical hacking, bug bounty programs, and comprehensive
                  security assessments.
                </p>
                <p>
                  I am a former TS/SCI cleared Geospatial Intelligence Analyst for the US Army, which has
                  instilled in me a strong sense of discipline, attention to detail, and the ability to work
                  under pressure. This military experience, combined with my technical expertise, enables me
                  to approach security challenges with a unique perspective.
                </p>
                <p>
                  I maintain an extensive home lab environment with enterprise-grade equipment, allowing me
                  to stay current with the latest technologies and security practices. My approach combines
                  technical excellence with strategic thinking, ensuring that every solution I build not only
                  meets security requirements but also drives meaningful business value.
                </p>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-primary-400 to-accent-600 rounded-2xl p-3 mr-4">
                  <GraduationCap className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-2xl font-semibold text-gradient">Education</h2>
              </div>

              <div className="space-y-6">
                {education.map((edu, index) => (
                  <motion.div
                    key={edu.degree}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                    className="border-l-4 border-primary-400 pl-6"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-semibold text-secondary-200">{edu.degree}</h3>
                      <span className="text-sm text-primary-300 font-medium">{edu.year}</span>
                    </div>
                    <p className="text-primary-400 font-medium mb-2">{edu.institution}</p>
                    <p className="text-secondary-300 text-sm">{edu.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              My <span className="text-gradient">Values</span>
            </h2>
            <p className="text-xl text-secondary-300 max-w-3xl mx-auto">
              The principles that guide my work and professional relationships
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                className="card-hover text-center group"
                whileHover={{ y: -10 }}
              >
                <div className="bg-gradient-to-br from-primary-400 to-accent-600 rounded-2xl w-16 h-16 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 group-hover:text-gradient transition-all duration-300">
                  {value.title}
                </h3>
                <p className="text-secondary-300 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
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
        <Star className="h-6 w-6" />
      </motion.div>
      <motion.div
        animate={{ y: [10, -10, 10] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/3 left-20 text-accent-500/20"
      >
        <Shield className="h-8 w-8" />
      </motion.div>
    </div>
  )
}

export default About
