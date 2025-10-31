import { motion } from 'framer-motion'
import {
  Briefcase,
  Calendar,
  MapPin,
  Award,
  Shield,
  Code,
  Cloud,
  Database,
  Network,
  Bug,
  Sparkles,
  Star,
  GraduationCap,
  Users
} from 'lucide-react'

const Experience = () => {
  const experience = [
    {
      title: 'Solutions Architect',
      company: 'APEXNEXUSTECH',
      period: 'May 2023 - Current',
      location: 'Remote',
      description: 'Leading cloud infrastructure and web development initiatives for multiple clients.',
      achievements: [
        'Developed and managed multiple websites and cloud computing resources for various customers using React, NodeJS, HTML, CSS, JavaScript',
        'Implemented on-prem server network security engineering with FortiGate and ModSecurity WAF',
        'Configured AWS Cloud Engineering for production and development environments with CI/CD GitHub repositories',
        'Performed web application penetration testing using Burp to detect vulnerabilities (XSS, IDOR, directory traversal)',
        'Managed Certificate management, system and network security, bug remediation & troubleshooting',
        'Configured Cloudflare DNS and managed decentralized Node Servers',
        'Spearheaded consulting services through LLC providing end-to-end IT & engineering services'
      ],
      technologies: ['React', 'NodeJS', 'AWS', 'FortiGate', 'Burp Suite', 'Cloudflare', 'Nginx', 'Apache', 'Ubuntu']
    },
    {
      title: 'Information Security Analyst',
      company: 'INFODEFENSE',
      period: 'July 2024 - March 2025',
      location: 'Remote',
      description: 'Comprehensive security analysis and monitoring for enterprise environments.',
      achievements: [
        'Responsible for network security, identity & access management, SIEM technologies, and endpoint threat protection',
        'Led cyber incident response planning, training, and execution',
        'Managed governance, risk and compliance, security awareness, and vulnerability management',
        'Built system monitoring solutions via Grafana – Prometheus integration on Ubuntu Linux servers hosted on VMware hypervisor',
        'Performed Python and bash scripting for security automation',
        'Started as Intern and converted to full-time employment',
        'Implemented Wazuh SIEM security engineering'
      ],
      technologies: ['Grafana', 'Prometheus', 'Python', 'Bash', 'Wazuh SIEM', 'VMware', 'Ubuntu', 'Linux']
    },
    {
      title: 'Security Researcher (Freelance)',
      company: 'HACKERONE, BUGCROWD & MORE',
      period: 'Ongoing',
      location: 'Remote',
      description: 'Independent security research and vulnerability assessment.',
      achievements: [
        'Independently identify and analyze security vulnerabilities in web applications',
        'Perform web application testing with bug bounties',
        'Identify security gaps using methods such as directory traversals, remote code execution, vulnerability scanning',
        'Work on open bug bounty contracts across multiple platforms'
      ],
      technologies: ['Penetration Testing', 'Web Application Security', 'Vulnerability Assessment', 'Bug Bounty Programs']
    },
    {
      title: 'Assistant Retail Store Manager',
      company: 'PET SUPPLIES PLUS',
      period: 'February 2021 - November 2021',
      location: 'Retail',
      description: 'Retail management and customer service leadership.',
      achievements: [
        'Maintained customer service excellence and employee schedules',
        'Managed day-to-day retail operations',
        'Left position to focus on career transition and professional development'
      ],
      technologies: ['Retail Management', 'Customer Service', 'Team Leadership']
    },
    {
      title: 'Department Manager (ASM)',
      company: 'DILLARD\'S',
      period: 'March 2020 - August 2020',
      location: 'Retail',
      description: 'Department management and store operations.',
      achievements: [
        'Maintained customer service and employee schedules for NorthPark Dillard\'s store operations',
        'Trained for 4 weeks before COVID-19 Pandemic began',
        'Demonstrated strong leadership and operational skills'
      ],
      technologies: ['Retail Operations', 'Team Management', 'Customer Service']
    },
    {
      title: 'District Manager',
      company: 'RGIS - ZONE 369-DALLAS/MESQUITE',
      period: 'January 2019 - March 2020',
      location: 'Dallas/Mesquite',
      description: 'District management and performance optimization.',
      achievements: [
        'Managed day-to-day tasks of keeping the district ahead of targets',
        'Took over the worst district in the region and improved weighted budget percentage from 38.9% to 44.6%',
        'Increased "perfect event" percentage from 11.2% to 19.4%, competing with the best-performing district',
        'Oversaw significant big box inventories and processed new hire training',
        'Managed timesheets, invoices, customer satisfaction, and employee morale'
      ],
      technologies: ['District Management', 'Performance Optimization', 'Team Training', 'Inventory Management']
    },
    {
      title: 'Geospatial Intelligence Analyst',
      company: 'UNITED STATES ARMY',
      period: 'January 2015 - December 2016',
      location: 'Military Service',
      description: 'Military intelligence and leadership experience.',
      achievements: [
        'Analyzed aerial and ground permanent record imagery developed by photographic and electronic means',
        'Planned and recommended use of imaging sensors for reconnaissance and surveillance missions',
        'Served as platoon leader of 63 soldiers during training, developing leadership skills',
        'Achieved expert marksman status',
        'Honorable Medical Discharge - healthy and able to accomplish any physical task',
        'Operated as team unit under stressful conditions to accomplish designated tasks'
      ],
      technologies: ['Geospatial Analysis', 'Military Intelligence', 'Leadership', 'Team Management']
    }
  ]

  const certifications = [
    {
      title: 'Certified Cisco Networking Associate - CCNA',
      issuer: 'Cisco',
      year: 'Current'
    },
    {
      title: 'Blue Team Level 1 (BTL1)',
      issuer: 'Security Blue Team',
      year: 'Current'
    },
    {
      title: 'Certified Ethical Hacker (C|EH)',
      issuer: 'EC-Council',
      year: 'Current'
    },
    {
      title: 'CompTIA Systems Support Specialist',
      issuer: 'CompTIA',
      year: 'Current'
    },
    {
      title: 'CompTIA IT Operations Specialist – CIOS Stackable',
      issuer: 'CompTIA',
      year: 'Current'
    },
    {
      title: 'CompTIA Linux Network Professional',
      issuer: 'CompTIA',
      year: 'Current'
    },
    {
      title: 'CompTIA Cloud Admin Professional - CCAP Stackable',
      issuer: 'CompTIA',
      year: 'Current'
    },
    {
      title: 'CompTIA Secure Cloud Professional – CSCP Stackable',
      issuer: 'CompTIA',
      year: 'Current'
    },
    {
      title: 'CompTIA Secure Infrastructure Specialist – CSIS Stackable',
      issuer: 'CompTIA',
      year: 'Current'
    },
    {
      title: 'CompTIA Security Analytics Professional - CSAP Stackable',
      issuer: 'CompTIA',
      year: 'Current'
    },
    {
      title: 'CompTIA Vulnerability Assessment Professional - CNVP Stackable',
      issuer: 'CompTIA',
      year: 'Current'
    },
    {
      title: 'CompTIA Network Security Professional - CNSP Stackable',
      issuer: 'CompTIA',
      year: 'Current'
    },
    {
      title: 'Microsoft Certified: Azure Data Fundamentals',
      issuer: 'Microsoft',
      year: 'Current'
    },
    {
      title: 'Fortinet Certified Associate Cybersecurity',
      issuer: 'Fortinet',
      year: 'Current'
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
            Professional Journey
          </motion.div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Work <span className="text-gradient">Experience</span>
          </h1>
          <p className="text-xl text-secondary-300 max-w-3xl mx-auto">
            My professional journey from military service to cybersecurity and cloud architecture
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <div className="space-y-12 mb-20">
          {experience.map((exp, index) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="card"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center">
                  <div className="bg-gradient-to-br from-primary-400 to-accent-600 rounded-2xl p-3 mr-4">
                    <Briefcase className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-secondary-200 mb-1">{exp.title}</h3>
                    <p className="text-primary-400 font-semibold">{exp.company}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-primary-300 font-medium">{exp.period}</div>
                  <div className="text-sm text-secondary-400">{exp.location}</div>
                </div>
              </div>

              <p className="text-secondary-300 mb-6 leading-relaxed">
                {exp.description}
              </p>

              <div className="mb-6">
                <h4 className="text-lg font-semibold text-secondary-200 mb-3">Key Achievements:</h4>
                <ul className="space-y-2">
                  {exp.achievements.map((achievement, idx) => (
                    <li key={idx} className="flex items-start">
                      <div className="w-2 h-2 bg-primary-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-secondary-300 text-sm">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-secondary-200 mb-3">Technologies:</h4>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-secondary-800/50 text-primary-300 text-sm rounded-full border border-secondary-700 hover:border-primary-400 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Professional <span className="text-gradient">Certifications</span>
            </h2>
            <p className="text-xl text-secondary-300 max-w-3xl mx-auto">
              Industry-recognized certifications demonstrating expertise in cybersecurity and cloud technologies
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 + index * 0.05 }}
                className="card-hover group"
                whileHover={{ y: -5 }}
              >
                <div className="bg-gradient-to-br from-primary-400 to-accent-600 rounded-2xl w-12 h-12 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Award className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-2 group-hover:text-gradient transition-all duration-300">
                  {cert.title}
                </h3>
                <p className="text-primary-400 font-medium mb-1">{cert.issuer}</p>
                <p className="text-secondary-400 text-sm">{cert.year}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8">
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

export default Experience
