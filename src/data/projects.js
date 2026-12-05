

import image1 from "../assets/items/Image1.jpg";
import image2 from "../assets/items/Image2.jpg";
import image3 from "../assets/items/Image3.jpg";
import image4 from "../assets/items/Image4.jpg";

import item1 from "../assets/items/item-1.png";
import item2 from "../assets/items/item-2.png";
import item3 from "../assets/items/item-3.png";
import item4 from "../assets/items/item-4.png";
import item5 from "../assets/items/item-5.png";
import item6 from "../assets/items/item-6.png";
import item7 from "../assets/items/item-7.png";
import item8 from "../assets/items/item-8.png";

export const projects = [
    {
        id: 1,
        title: "E-Commerce Platform",
        description:
            "A modern full-stack e-commerce platform with product management, shopping cart, secure checkout, and payment integration.",
        image: image1,
        category: "Full Stack",
        technologies: ["React", "Node.js", "MongoDB", "Stripe"],
        metric: "49% increase in conversion",
        demoUrl: "https://www.linkedin.com/in/md-golam-kibria-510809269/",
        githubUrl: "https://github.com/kibria035",
    },
    {
        id: 2,
        title: "Personal Portfolio Website",
        description:
            "A professional developer portfolio showcasing skills, services, projects, testimonials, and contact information.",
        image: image2,
        category: "Frontend",
        technologies: ["React", "Tailwind CSS", "Framer Motion"],
        metric: "100% responsive design",
        demoUrl: "https://www.linkedin.com/in/md-golam-kibria-510809269/",
        githubUrl: "https://github.com/kibria035",
    },
    {
        id: 3,
        title: "Blog Management System",
        description:
            "A dynamic blog management application with admin dashboard, categories, SEO settings, and content publishing.",
        image: image3,
        category: "Full Stack",
        technologies: ["Laravel", "MySQL", "Bootstrap", "JavaScript"],
        metric: "60% faster content management",
        demoUrl: "https://www.linkedin.com/in/md-golam-kibria-510809269/",
        githubUrl: "https://github.com/kibria035",
    },
    {
        id: 4,
        title: "Restaurant Website",
        description:
            "A modern restaurant website featuring menus, online reservations, food galleries, and contact information.",
        image: image4,
        category: "Web Apps",
        technologies: ["React", "CSS3", "JavaScript", "Swiper"],
        metric: "35% more customer engagement",
        demoUrl: "https://www.linkedin.com/in/md-golam-kibria-510809269/",
        githubUrl: "https://github.com/kibria035",
    },
    {
        id: 5,
        title: "Admin Dashboard",
        description:
            "A responsive admin dashboard with analytics, user management, charts, tables, and interactive reports.",
        image: item1,
        category: "Frontend",
        technologies: ["React", "Tailwind CSS", "Recharts"],
        metric: "50% improved workflow efficiency",
        demoUrl: "https://www.linkedin.com/in/md-golam-kibria-510809269/",
        githubUrl: "https://github.com/kibria035",
    },
    {
        id: 6,
        title: "Task Management App",
        description:
            "A productivity application for creating tasks, managing projects, tracking progress, and organizing daily activities.",
        image: item2,
        category: "Full Stack",
        technologies: ["React", "Node.js", "Express", "MongoDB"],
        metric: "40% better task organization",
        demoUrl: "https://www.linkedin.com/in/md-golam-kibria-510809269/",
        githubUrl: "https://github.com/kibria035",
    },
    {
        id: 7,
        title: "Learning Management System",
        description:
            "An online learning platform with course management, student registration, lessons, and progress tracking.",
        image: item3,
        category: "Web Apps",
        technologies: ["Laravel", "MySQL", "React", "Tailwind CSS"],
        metric: "500+ course enrollment capacity",
        demoUrl: "https://www.linkedin.com/in/md-golam-kibria-510809269/",
        githubUrl: "https://github.com/kibria035",
    },
    {
        id: 8,
        title: "Weather Application",
        description:
            "A responsive weather application displaying current weather, temperature, humidity, and forecast information.",
        image: item4,
        category: "Frontend",
        technologies: ["React", "JavaScript", "REST API", "CSS3"],
        metric: "Real-time weather updates",
        demoUrl: "https://www.linkedin.com/in/md-golam-kibria-510809269/",
        githubUrl: "https://github.com/kibria035",
    },
    {
        id: 9,
        title: "Admin Dashboard Pro",
        description:
            "A responsive admin dashboard with analytics, user management, charts, tables, and interactive reports.",
        image: item5,
        category: "Web Apps",
        technologies: ["React", "Tailwind CSS", "Recharts"],
        metric: "50% improved workflow efficiency",
        demoUrl: "https://www.linkedin.com/in/md-golam-kibria-510809269/",
        githubUrl: "https://github.com/kibria035",
    },
    {
        id: 10,
        title: "Project Management System",
        description:
            "A productivity application for creating tasks, managing projects, tracking progress, and organizing daily activities.",
        image: item6,
        category: "Full Stack",
        technologies: ["React", "Node.js", "Express", "MongoDB"],
        metric: "40% better task organization",
        demoUrl: "https://www.linkedin.com/in/md-golam-kibria-510809269/",
        githubUrl: "https://github.com/kibria035",
    },
    {
        id: 11,
        title: "Online Learning Platform",
        description:
            "An online learning platform with course management, student registration, lessons, and progress tracking.",
        image: item7,
        category: "Web Apps",
        technologies: ["Laravel", "MySQL", "React", "Tailwind CSS"],
        metric: "500+ course enrollment capacity",
        demoUrl: "https://www.linkedin.com/in/md-golam-kibria-510809269/",
        githubUrl: "https://github.com/kibria035",
    },
    {
        id: 12,
        title: "Weather Forecast App",
        description:
            "A responsive weather application displaying current weather, temperature, humidity, and forecast information.",
        image: item8,
        category: "Frontend",
        technologies: ["React", "JavaScript", "REST API", "CSS3"],
        metric: "Real-time weather updates",
        demoUrl: "https://www.linkedin.com/in/md-golam-kibria-510809269/",
        githubUrl: "https://github.com/kibria035",
    },
];

// Automatically generate categories
export const categories = [
    "All",
    ...new Set(projects.map((project) => project.category)),
];


