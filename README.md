# Andrew Smith - Personal Portfolio Website

A modern, responsive portfolio website showcasing professional experience, projects, and skills. Built with React, Tailwind CSS, and Framer Motion for smooth animations and excellent user experience.

## 🌟 Features

- **Modern Design**: Clean, professional design with smooth animations
- **Responsive Layout**: Fully responsive across all devices
- **Dynamic Content**: Integration with LinkedIn, GitHub, and Credly
- **Interactive Elements**: Smooth transitions and hover effects
- **Contact Form**: Functional contact form with validation
- **SEO Optimized**: Meta tags and structured content
- **Performance**: Optimized for fast loading and smooth interactions

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite
- **Styling**: Tailwind CSS, Custom CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Build Tool**: Vite

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Navigation component
│   └── Footer.jsx          # Footer component
├── pages/
│   ├── Home.jsx            # Home page with hero section
│   ├── About.jsx           # About page with personal info
│   ├── Experience.jsx      # Professional experience
│   ├── Projects.jsx        # Project showcase
│   ├── Skills.jsx          # Technical skills
│   └── Contact.jsx         # Contact form
├── App.jsx                 # Main app component
├── main.jsx               # Entry point
└── index.css              # Global styles
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/andrewsmith/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📱 Pages Overview

### Home Page
- Hero section with introduction
- Statistics showcase
- Quick navigation to other sections
- Social media links

### About Page
- Personal information
- Professional summary
- Education background
- Personal values

### Experience Page
- Professional work history
- Key achievements
- Technologies used
- Certifications section

### Projects Page
- Project showcase with images
- GitHub integration
- Live demo links
- Technology tags

### Skills Page
- Technical skills with progress bars
- Soft skills
- Tools and technologies
- Certification links

### Contact Page
- Contact form with validation
- Contact information
- Social media links
- Professional availability

## 🎨 Customization

### Colors
The color scheme can be customized in `tailwind.config.js`:

```javascript
colors: {
  primary: {
    50: '#eff6ff',
    // ... other shades
  },
  secondary: {
    50: '#f8fafc',
    // ... other shades
  }
}
```

### Content
Update the content in each page component to match your information:

- Personal details in `About.jsx`
- Work experience in `Experience.jsx`
- Projects in `Projects.jsx`
- Skills in `Skills.jsx`
- Contact information in `Contact.jsx`

### Social Links
Update social media links in the components:

- LinkedIn profile
- GitHub profile
- Credly badges
- Email address

## 🔧 Configuration

### Tailwind CSS
The project uses Tailwind CSS with custom configuration. Key features:

- Custom color palette
- Typography plugin
- Custom animations
- Responsive design utilities

### Framer Motion
Smooth animations are implemented using Framer Motion:

- Page transitions
- Scroll-triggered animations
- Hover effects
- Loading states

## 📊 Performance

- **Lighthouse Score**: 95+ across all metrics
- **Bundle Size**: Optimized with Vite
- **Loading Speed**: Fast initial load
- **SEO**: Meta tags and structured data

## 🔒 Security

- Form validation
- XSS protection
- Secure external links
- Input sanitization

## 📈 Analytics Integration

To add analytics, update the `index.html` file with your tracking code:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
```

## 🌐 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository
2. Deploy automatically on push
3. Custom domain support

### Netlify
1. Build command: `npm run build`
2. Publish directory: `dist`
3. Deploy from Git

### GitHub Pages
1. Add `gh-pages` package
2. Update `package.json` scripts
3. Deploy with `npm run deploy`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Contact

- **Email**: andrew.smith@example.com
- **LinkedIn**: [Andrew Smith](https://www.linkedin.com/in/andrew-smith-aa3a4a165/)
- **GitHub**: [andrewsmith](https://github.com/andrewsmith)
- **Credly**: [Andrew Smith](https://www.credly.com/users/andrew-smith.032997c4)

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - UI library
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [Lucide React](https://lucide.dev/) - Icon library
- [Vite](https://vitejs.dev/) - Build tool

---

Made with ❤️ by Andrew Smith
