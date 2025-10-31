import { motion } from 'framer-motion'
import {
  Code,
  Shield,
  Cloud,
  Database,
  Network,
  Bug,
  Award,
  Sparkles,
  Star,
  Zap,
  Server,
  Lock,
  Globe,
  Terminal,
  Users
} from 'lucide-react'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: Code,
      skills: [
        { name: 'Python', level: 90 },
        { name: 'JavaScript', level: 85 },
        { name: 'Java', level: 80 },
        { name: 'HTML/CSS', level: 90 },
        { name: 'XML/JSON', level: 85 },
        { name: 'PromQL', level: 75 }
      ]
    },
    {
      title: 'Security & Penetration Testing',
      icon: Shield,
      skills: [
        { name: 'Web Application Security', level: 95 },
        { name: 'Ethical Hacking', level: 90 },
        { name: 'Vulnerability Assessment', level: 90 },
        { name: 'Penetration Testing', level: 85 },
        { name: 'Bug Bounty Programs', level: 85 },
        { name: 'Security Auditing', level: 80 }
      ]
    },
    {
      title: 'Cloud & DevOps',
      icon: Cloud,
      skills: [
        { name: 'AWS Cloud Engineering', level: 90 },
        { name: 'Azure', level: 85 },
        { name: 'CI/CD Pipelines', level: 85 },
        { name: 'Docker', level: 80 },
        { name: 'Kubernetes', level: 75 },
        { name: 'Infrastructure as Code', level: 80 }
      ]
    },
    {
      title: 'Web Development',
      icon: Globe,
      skills: [
        { name: 'React', level: 90 },
        { name: 'Node.js', level: 85 },
        { name: 'Full-Stack Development', level: 90 },
        { name: 'RESTful APIs', level: 85 },
        { name: 'Frontend Development', level: 85 },
        { name: 'Backend Development', level: 80 }
      ]
    },
    {
      title: 'System Administration',
      icon: Server,
      skills: [
        { name: 'Linux Administration', level: 90 },
        { name: 'Ubuntu Server', level: 90 },
        { name: 'Nginx/Apache', level: 85 },
        { name: 'System Monitoring', level: 85 },
        { name: 'Server Security', level: 90 },
        { name: 'Network Configuration', level: 80 }
      ]
    },
    {
      title: 'Security Tools & Technologies',
      icon: Lock,
      skills: [
        { name: 'Burp Suite', level: 90 },
        { name: 'Wazuh SIEM', level: 85 },
        { name: 'Grafana', level: 85 },
        { name: 'Prometheus', level: 80 },
        { name: 'FortiGate', level: 85 },
        { name: 'ModSecurity WAF', level: 80 }
      ]
    }
  ]

  const softSkills = [
    'Leadership & Team Management',
    'Problem Solving & Critical Thinking',
    'Attention to Detail',
    'Time Management',
    'Communication Skills',
    'Adaptability & Learning',
    'Strategic Planning',
    'Risk Assessment',
    'Project Management',
    'Customer Service'
  ]

  const tools = [
    'Git & GitHub',
    'VMware',
    'Cloudflare',
    'Microsoft Office 365',
    'Bash Scripting',
    'Python Scripting',
    'Network Security Tools',
    'Monitoring & Logging Tools',
    'Virtualization Technologies',
    'Database Management'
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
            Technical Expertise
          </motion.div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Skills & <span className="text-gradient">Technologies</span>
          </h1>
          <p className="text-xl text-secondary-300 max-w-3xl mx-auto">
            Comprehensive technical skills spanning cybersecurity, cloud engineering, web development, and system administration
          </p>
        </motion.div>

        {/* Skill Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card"
            >
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-primary-400 to-accent-600 rounded-2xl p-3 mr-4">
                  <category.icon className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-xl font-semibold text-gradient">{category.title}</h2>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 + skillIndex * 0.05 }}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-secondary-200 font-medium">{skill.name}</span>
                      <span className="text-primary-300 text-sm font-medium">{skill.level}%</span>
                    </div>
                    <div className="skill-progress h-2">
                      <div
                        className="h-full rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Soft Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-16"
        >
          <div className="card">
            <div className="flex items-center mb-6">
              <div className="bg-gradient-to-br from-primary-400 to-accent-600 rounded-2xl p-3 mr-4">
                <Users className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-2xl font-semibold text-gradient">Soft Skills</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {softSkills.map((skill, index) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.7 + index * 0.05 }}
                  className="flex items-center"
                >
                  <div className="w-2 h-2 bg-primary-400 rounded-full mr-3"></div>
                  <span className="text-secondary-300">{skill}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Tools & Technologies */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mb-16"
        >
          <div className="card">
            <div className="flex items-center mb-6">
              <div className="bg-gradient-to-br from-primary-400 to-accent-600 rounded-2xl p-3 mr-4">
                <Terminal className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-2xl font-semibold text-gradient">Tools & Technologies</h2>
            </div>

            <div className="flex flex-wrap gap-3">
              {tools.map((tool, index) => (
                <motion.span
                  key={tool}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.9 + index * 0.05 }}
                  className="px-4 py-2 bg-secondary-800/50 text-primary-300 rounded-full border border-secondary-700 hover:border-primary-400 hover:bg-secondary-700/50 transition-all duration-300 cursor-pointer"
                >
                  {tool}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Certifications Link */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="text-center"
        >
          <div className="card">
            <div className="flex items-center justify-center mb-6">
              <div className="bg-gradient-to-br from-primary-400 to-accent-600 rounded-2xl p-3 mr-4">
                <Award className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-2xl font-semibold text-gradient">Professional Certifications</h2>
            </div>

            <p className="text-secondary-300 mb-6 max-w-2xl mx-auto">
              I hold numerous industry-recognized certifications in cybersecurity, networking, and cloud technologies.
              These certifications validate my expertise and commitment to continuous learning.
            </p>

            <motion.a
              href="https://www.credly.com/users/andrewsmith.032997c4"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
            >
              <Award className="h-5 w-5" />
              View All Certifications on Credly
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
        <Shield className="h-8 w-8" />
      </motion.div>
    </div>
  )
}

export default Skills
