// Portfolio Data
const portfolioData = [
    {
        "id": "portfolio-1",
        "title": "Barber Shop Poster",
        "description": "Professional barber shop branding and poster design",
        "image": "assets/images/optimized/portfolio-design-11.webp",
        "fallback": "assets/images/portfolio images/portfolio-design-11.png",
        "category": "branding"
    },
    {
        "id": "portfolio-2",
        "title": "Album Cover Design",
        "description": "Music album artwork for \"Game Over\"",
        "image": "assets/images/optimized/portfolio-album-cover.webp",
        "fallback": "assets/images/portfolio images/portfolio-album-cover.png",
        "category": "branding"
    },
    {
        "id": "portfolio-3",
        "title": "Birthday Design 1",
        "description": "Custom birthday celebration graphics",
        "image": "assets/images/optimized/portfolio-birthday-design-1.webp",
        "fallback": "assets/images/portfolio images/portfolio-birthday-design-1.png",
        "category": "branding"
    },
    {
        "id": "portfolio-4",
        "title": "Birthday Design 2",
        "description": "Creative birthday celebration layout",
        "image": "assets/images/optimized/portfolio-birthday-design-2.webp",
        "fallback": "assets/images/portfolio images/portfolio-birthday-design-2.png",
        "category": "branding"
    },
    {
        "id": "portfolio-5",
        "title": "Makeup Poster",
        "description": "Beauty and makeup brand poster design",
        "image": "assets/images/optimized/portfolio-makeup.webp",
        "fallback": "assets/images/portfolio images/portfolio-makeup.png",
        "category": "branding"
    },
    {
        "id": "portfolio-6",
        "title": "Marketing Poster",
        "description": "Professional marketing campaign poster",
        "image": "assets/images/optimized/portfolio-marketing.webp",
        "fallback": "assets/images/portfolio images/portfolio-marketing.png",
        "category": "branding"
    },
    {
        "id": "portfolio-7",
        "title": "Creative Design 7",
        "description": "Innovative graphic design project",
        "image": "assets/images/optimized/portfolio-design-7.webp",
        "fallback": "assets/images/portfolio images/portfolio-design-7.png",
        "category": "branding"
    },
    {
        "id": "portfolio-8",
        "title": "Creative Design 8",
        "description": "Modern design and branding work",
        "image": "assets/images/optimized/portfolio-design-8.webp",
        "fallback": "assets/images/portfolio images/portfolio-design-8.png",
        "category": "branding"
    },
    {
        "id": "portfolio-9",
        "title": "Creative Design 9",
        "description": "Professional graphic design project",
        "image": "assets/images/optimized/portfolio-design-9.webp",
        "fallback": "assets/images/portfolio images/portfolio-design-9.png",
        "category": "branding"
    },
    {
        "id": "portfolio-10",
        "title": "Creative Design 10",
        "description": "Brand identity and visual design",
        "image": "assets/images/optimized/portfolio-design-10.webp",
        "fallback": "assets/images/portfolio images/portfolio-design-10.png",
        "category": "branding"
    },
    {
        "id": "portfolio-11",
        "title": "Creative Design 11",
        "description": "Digital design and branding work",
        "image": "assets/images/optimized/portfolio-design-11.webp",
        "fallback": "assets/images/portfolio images/portfolio-design-11.png",
        "category": "branding"
    },
    {
        "id": "portfolio-12",
        "title": "Creative Design 12",
        "description": "Modern graphic design project",
        "image": "assets/images/optimized/portfolio-design-12.webp",
        "fallback": "assets/images/portfolio images/portfolio-design-12.png",
        "category": "branding"
    },
    {
        "id": "portfolio-13",
        "title": "Creative Design 13",
        "description": "Professional branding and design",
        "image": "assets/images/optimized/portfolio-design-13.webp",
        "fallback": "assets/images/portfolio images/portfolio-design-13.png",
        "category": "branding"
    },
    {
        "id": "portfolio-14",
        "title": "Creative Design 14",
        "description": "Innovative visual design project",
        "image": "assets/images/optimized/portfolio-design-14.webp",
        "fallback": "assets/images/portfolio images/portfolio-design-14.png",
        "category": "branding"
    },
    {
        "id": "portfolio-15",
        "title": "Creative Design 15",
        "description": "Modern design and creative work",
        "image": "assets/images/portfolio images/portfolio-design-15.jpg",
        "fallback": "assets/images/portfolio images/portfolio-design-15.jpg",
        "category": "branding"
    }
];

// Web Projects Data
const projectsData = [
    {
        "title": "Online Bookstore",
        "category": "ecommerce",
        "image": "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "description": "A comprehensive e-commerce platform for book lovers with advanced search and recommendation features.",
        "tools": ["React", "Django", "Stripe"],
        "feedback": "\"The search functionality is incredibly intuitive and fast.\"",
        "link": "projects/bookstore/index.html"
    },
    {
        "title": "Event Registration Platform",
        "category": "ui-ux",
        "image": "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "description": "Streamlined event management system with real-time registration and payment processing.",
        "tools": ["Vue.js", "Firebase", "Tailwind"],
        "feedback": "\"The registration process is so smooth, our attendees love it.\"",
        "link": "projects/event-platform/index.html"
    },
    {
        "title": "Analytics Dashboard",
        "category": "dashboard",
        "image": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "description": "Real-time data visualization dashboard with interactive charts and comprehensive reporting.",
        "tools": ["React", "D3.js", "Node.js"],
        "feedback": "\"The insights we get from this dashboard are game-changing.\"",
        "link": "projects/dashboard/index.html"
    },
    {
        "title": "Personal Portfolio Site",
        "category": "landing",
        "image": "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "description": "Modern, responsive portfolio website with smooth animations and contact integration.",
        "tools": ["HTML", "Tailwind", "Netlify"],
        "feedback": "\"The animations are so smooth and professional.\"",
        "link": "projects/portfolio/index.html"
    },
    {
        "title": "Fashion E-commerce",
        "category": "ecommerce",
        "image": "https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "description": "High-end fashion retail platform with virtual try-on and personalized recommendations.",
        "tools": ["Next.js", "Stripe", "AI/ML"],
        "feedback": "\"The virtual try-on feature increased our sales by 40%.\"",
        "link": "projects/fashion/index.html"
    },
    {
        "title": "Mobile Banking App",
        "category": "ui-ux",
        "image": "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "description": "Secure mobile banking application with biometric authentication and real-time transactions.",
        "tools": ["React Native", "Node.js", "MongoDB"],
        "feedback": "\"The security features give our customers complete peace of mind.\"",
        "link": "projects/banking/index.html"
    }
];

// Testimonials Data
const testimonialsData = [
    {
        "text": "\"I was impressed by how fast and polished their delivery was. VAS World gave my brand life.\"",
        "name": "Dela A.",
        "position": "Restaurant Owner"
    },
    {
        "text": "\"They took my vague ideas and turned them into something beautiful and functional.\"",
        "name": "Fatima T.",
        "position": "Digital Creator"
    },
    {
        "text": "\"I trust them every time I have a new project.\"",
        "name": "Rodrigue K.",
        "position": "Startup Founder"
    }
];
