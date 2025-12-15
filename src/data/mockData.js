export const testimonials = [
    {
        id: 1,
        name: "Sarah Jenkins",
        role: "Product Designer",
        avatar_url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=128&h=128&q=80",
        comment: "SkillUp Academy transformed my career. The UI/UX course was practical, up-to-date, and easier to follow than any university curriculum.",
        rating: 5,
    },
    {
        id: 2,
        name: "David Chen",
        role: "Frontend Developer",
        avatar_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=128&h=128&q=80",
        comment: "The React mastery track is incredible. I went from knowing basic JS to building complex apps in just 4 weeks.",
        rating: 5,
    },
    {
        id: 3,
        name: "Emily Davis",
        role: "Digital Marketer",
        avatar_url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=128&h=128&q=80",
        comment: "Worth every penny. The community support is great and the instructors are actually industry experts.",
        rating: 4,
    },
];

export const courses = [
    {
        id: 101,
        title: "Complete Web Design: from Figma to Webflow",
        thumbnail: "https://images.unsplash.com/photo-1587440871875-191322ee64b0?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        price: 499000,
        original_price: 899000,
        instructor: "Alessandro D.",
        rating: 4.8,
        total_students: 12500,
        category: "Design",
        bestseller: true,
        description: "Learn to design beautiful interfaces in Figma and build them in Webflow without coding.",
        syllabus: [
            {
                id: "c1",
                title: "Introduction to UI Design",
                lessons: [
                    { id: "l1", title: "Design Principles", duration: "10:00" },
                    { id: "l2", title: "Typography & Color", duration: "15:00" },
                ]
            },
            {
                id: "c2",
                title: "Mastering Figma",
                lessons: [
                    { id: "l3", title: "Figma Interface", duration: "12:00" },
                    { id: "l4", title: "Auto Layout", duration: "20:00" },
                ]
            },
        ]
    },
    {
        id: 102,
        title: "Modern React with Redux & GraphQL",
        thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        price: 699000,
        original_price: 1200000,
        instructor: "Maximilian S.",
        rating: 4.9,
        total_students: 8300,
        category: "Development",
        bestseller: false,
        description: "Build modern, scalable web applications with React 18, Redux Toolkit, and GraphQL.",
        syllabus: [
            {
                id: "c1",
                title: "React Basics",
                lessons: [
                    { id: "l1", title: "Components & Props", duration: "10:00" },
                    { id: "l2", title: "State & Events", duration: "15:00" },
                ]
            },
            {
                id: "c2",
                title: "Advanced Hooks",
                lessons: [
                    { id: "l3", title: "useEffect & useLayoutEffect", duration: "18:00" },
                    { id: "l4", title: "Custom Hooks", duration: "25:00" },
                ]
            },
        ]
    },
    {
        id: 103,
        title: "Python for Data Science and Machine Learning",
        thumbnail: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        price: 550000,
        original_price: 750000,
        instructor: "Jose P.",
        rating: 4.7,
        total_students: 15400,
        category: "Data Science",
        bestseller: true,
        description: "Master Python and learn how to use libraries like Pandas, NumPy, and Scikit-Learn.",
        syllabus: [
            {
                id: "c1",
                title: "Python Crash Course",
                lessons: [
                    { id: "l1", title: "Data Types", duration: "10:00" },
                    { id: "l2", title: "Functions", duration: "15:00" },
                ]
            },
        ]
    },
    {
        id: 104,
        title: "Digital Marketing Masterclass 2024",
        thumbnail: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        price: 350000,
        original_price: 500000,
        instructor: "Phil E.",
        rating: 4.6,
        total_students: 9200,
        category: "Marketing",
        description: "Complete guide to SEO, Google Ads, Facebook Ads, and Email Marketing.",
        syllabus: []
    }
];

export const userCourses = [
    {
        ...courses[0],
        progress: 40,
        last_watched: "c1",
    },
    {
        ...courses[1],
        progress: 10,
        last_watched: "c1",
    }
];
