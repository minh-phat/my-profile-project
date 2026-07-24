export interface Project {
  title: string;
  description: string;
  role: string;
  tech: string[];
  link?: string;
  github?: string;
  roles?: string[]; // e.g. ['fullstack', 'teacher']
}

export interface Skill {
  name: string;
  level?: number; // 0-100
  category: string; // 'frontend' | 'backend' | 'tools'
  roles?: string[]; // e.g. ['fullstack', 'teacher']
}

export interface Education {
  school?: string;
  major?: string;
  duration?: string;
  description?: string;
}

export interface Profile {
  name: string;
  // title: string;
  jobPosition?:
  {
    role?: string;
    title?: string;
  }[];
  bio: {
    role?: string;
    bio?: string;
  }[];
  workExperience?: {
    company?: string;
    position?: string;
    duration?: string;
    roles?: string[];
    projects?: { name?: string, responsibilities?: string[], libraries?: string, technologies?: string }[]

  }[]
  email: string;
  phone: string;
  location: string;
  github: string;
  linkedin?: string;
  education: Education[];
  skills: Skill[];
  projects: Project[];
}

export const ROLE = {
  fullStack: "fullStack",
  frontend: "frontend",
  backend: "backend",
}

export type Role = typeof ROLE[keyof typeof ROLE];



export const profileData: { vi: Profile; en: Profile } = {
  vi: {
    name: "Nguyễn Lê Minh Phát",
    jobPosition: [
      { role: ROLE.fullStack, title: "Full Stack Developer" },
      { role: ROLE.backend, title: "Backend developer" },
      { role: ROLE.frontend, title: "Frontend developer" }
    ],
    bio: [{
      role: ROLE.fullStack, bio: "Lập trình viên Full Stack với hơn 2 năm kinh nghiệm xây dựng các ứng dụng web có khả năng mở rộng, chuyên về phát triển giao diện người dùng (frontend) với React và Next.js. Có kinh nghiệm tích hợp các tính năng AI, xây dựng chatbot AI và phát triển hệ thống máy chủ (backend) với Node.js và Nest.js."
    }, {
      role: ROLE.frontend,
      bio: "Lập trình viên Frontend với hơn 2 năm kinh nghiệm xây dựng các ứng dụng web có khả năng mở rộng. Thành thạo React, Next.js và các công nghệ frontend hiện đại, đặc biệt là các tính năng thời gian thực. Khả năng tối ưu hóa hiệu năng và mang lại trải nghiệm người dùng mượt mà. Mong muốn đóng góp vào quá trình phát triển sản phẩm chất lượng cao trong môi trường làm việc năng động."
    }],
    email: "nguyenleminhkhang0608@gmail.com",
    phone: "0384026397",
    location: "TP. Hồ Chí Minh, Việt Nam",
    github: "https://github.com/nguyenleminhphat",
    education: [
      {
        school: "Greenwich University",
        major: "Công nghệ thông tin",
        duration: "2020 - 2024",
      }
    ],
    skills: [
      // Frontend (Dev & Teacher)
      { name: "React.js", category: "frontend", roles: ["fullstack"] },
      { name: "Next.js", category: "frontend", roles: ["fullstack"] },
      { name: "TypeScript", category: "frontend", roles: ["fullstack"] },
      { name: "HTML5", category: "frontend", roles: ["fullstack"] },
      { name: "JavaScript (ES6+)", category: "frontend", roles: ["fullstack",] },

      // Backend (Dev)
      { name: "Node.js", category: "backend", roles: ["fullstack"] },
      { name: "Nest.js", category: "backend", roles: ["fullstack"] },
      { name: "Express.js", category: "backend", roles: ["fullstack"] },
      { name: "PostgreSQL", category: "backend", roles: ["fullstack"] },
      { name: "MongoDB", category: "backend", roles: ["fullstack"] },
      { name: "SQL", category: "backend", roles: ["fullstack"] },

      // Tools (Dev)
      { name: "Git & GitHub", category: "tools", roles: ["fullstack"] },
      { name: "Docker", category: "tools", roles: ["fullstack"] },
      { name: "Figma", category: "tools", roles: ["fullstack"] },
    ],
    workExperience: [
      {
        roles: [ROLE.fullStack, ROLE.frontend, ROLE.backend],
        company: "Live1",
        duration: "12/2024 - 05/2026",
        position: "Frontend Developer - Backend Developer",
        projects: [
          {
            name: "ATS (CRM)",
            responsibilities: [
              "Tích hợp tính năng gọi điện và lịch sử cuộc gọi thông qua các API bên thứ ba (Omical, Mắt Bão), giúp giảm khoảng 40% thời gian xử lý cuộc gọi",
              "Xây dựng các tính năng thời gian thực (chat, thông báo) sử dụng WebSocket, giúp cập nhật tức thời và cải thiện trải nghiệm người dùng",
              "Tối ưu hiệu năng khi xử lý tập dữ liệu lớn bằng infinite scroll, giúp giảm khoảng 40% thời gian tải ban đầu",
              "Triển khai tính năng import/export Excel, giúp giảm khoảng 50% công việc xử lý dữ liệu thủ công",
              "Xây dựng hệ thống bảng dữ liệu linh hoạt (sắp xếp lại cột, phân trang, chỉnh sửa trực tiếp, cột động) sử dụng Ant Design",
            ],
            technologies: "ReactJS, Node.js, MongoDB, TypeScript, HTML, CSS, ESLint, Prettier, Turbo, Vite, Yarn",
            libraries: "Ant Design, Redux Toolkit, Tailwind CSS",
          },
          {
            name: "Easyfox",
            responsibilities: [
              "Xây dựng hệ thống đăng bài đa nền tảng (Facebook, Instagram, TikTok, YouTube,...) sử dụng OAuth 2.0, giúp giảm công việc đăng bài thủ công và cải thiện quy trình quản lý nội dung",
              "Phát triển các tính năng ứng dụng AI (giao diện chat, tạo nội dung, hệ thống báo lỗi), giúp giảm thao tác thủ công và tăng tốc quá trình báo cáo, xử lý vấn đề",
              "Thiết kế giao diện responsive, hiệu năng cao sử dụng React, Next.js và Tailwind, giúp cải thiện tốc độ tải trang khoảng 30% và đảm bảo trải nghiệm nhất quán trên nhiều thiết bị",
              "Triển khai tính năng hướng dẫn người dùng (onboarding) và tour giới thiệu sử dụng Driver.js, giúp tăng khả năng tiếp cận tính năng và giảm thời gian làm quen hệ thống",
            ],
            libraries: "MUI , Radix UI , Zustand, Tailwind",
            technologies: "N8N , ASP.Net, ReactJS, NextJS, Typescript, HTML, CSS, Infinite Scroll, ESLint, Prettier, Pnpm, Jenkins, Swagger, Minio, Docker",
          }
        ]
      },
      {
        roles: [ROLE.fullStack, ROLE.frontend, ROLE.backend],
        company: "Gira",
        duration: "01/2024 - 09/2024",
        position: "Frontend Developer - Backend Developer",
        projects: [
          {
            name: "Bất động sản",
            responsibilities: [
              "Phát triển và duy trì website bất động sản sử dụng WordPress và PHP, giúp cải thiện hiệu năng tổng thể và trải nghiệm người dùng",
              "Tùy chỉnh giao diện (theme) và plugin của WordPress để xây dựng hệ thống quản lý danh sách bất động sản (tùy chỉnh khoảng 60% từ theme/plugin có sẵn)",
              "Triển khai các tính năng động như quản lý danh sách bất động sản và form liên hệ bằng PHP, giúp giảm khoảng 40% thời gian xử lý thủ công",
              "Chuyển đổi thiết kế từ Figma thành giao diện chuẩn pixel, sẵn sàng đưa vào môi trường thực tế",
              "Quản lý quá trình triển khai (deployment) và hosting bằng cPanel trên môi trường shared hosting"
            ],
            libraries: "Javascript, PHP, WordPress, HTML5 / CSS3",
          }
        ]
      }
    ],

    projects: [
      {
        title: "Hệ thống POS Quản lý Cửa hàng",
        role: "Full Stack Developer (Chính)",
        description: "Xây dựng hệ thống quản lý bán hàng thời gian thực cho chuỗi cửa hàng. Hỗ trợ theo dõi doanh thu, quản lý kho hàng, tạo hóa đơn tự động và tích hợp hệ thống thanh toán quét mã QR động bảo mật cao.",
        tech: ["Next.js", "Node.js", "Express", "MongoDB", "Socket.io", "Vanilla CSS"],
        github: "https://github.com/nguyenleminhphat/pos-system",
        roles: ["fullstack"]
      },
      {
        title: "Cổng thanh toán tự động MinIO Upload",
        role: "Backend & DevOps Engineer",
        description: "Thiết kế kiến trúc upload và lưu trữ tài liệu hóa đơn, QR thanh toán sử dụng MinIO Object Storage. Tối ưu hóa hiệu năng tải tệp tin và cơ chế phân quyền bảo mật truy cập tệp thông qua Signed URLs.",
        tech: ["Node.js", "MinIO", "TypeScript", "PostgreSQL", "Docker"],
        github: "https://github.com/nguyenleminhphat/minio-upload-api",
        roles: ["fullstack"]
      },
      {
        title: "Cổng thông tin Điện tử & Sấm sét Động",
        role: "Frontend Creative Developer",
        description: "Thiết kế và phát triển trang profile cá nhân tương tác cao sử dụng Next.js. Điểm nhấn là bộ khung Canvas kết xuất đồ họa tia sét fractal ngẫu nhiên tương tác theo tọa độ chuột của người dùng, mang lại trải nghiệm độc đáo.",
        tech: ["Next.js", "HTML Canvas", "TypeScript", "Vanilla CSS", "Web Audio API"],
        github: "https://github.com/nguyenleminhphat/lightning-portfolio",
        link: "https://minhphat-lightning-portfolio.vercel.app",
        roles: ["fullstack"]
      },
      {
        title: "Giáo trình Phát triển Web cơ bản",
        role: "Giảng viên chính & Biên soạn",
        description: "Xây dựng giáo án bài giảng thực hành miễn phí và tổ chức các buổi học về HTML, CSS, JavaScript cho sinh viên mới bắt đầu học lập trình, giúp các bạn nhanh chóng xây dựng được giao diện web cơ bản.",
        tech: ["HTML5", "CSS3", "JavaScript", "Markdown", "Git & GitHub"],
        roles: ["teacher"]
      },
      {
        title: "Chương trình Mentor Greenwich IT",
        role: "Academic Mentor",
        description: "Tổ chức các nhóm học tập hỗ trợ sinh viên khóa dưới tại Đại học Greenwich ôn tập lý thuyết, hướng dẫn debug mã nguồn cho các bài tập lớn và chia sẻ phương pháp học lập trình hiệu quả.",
        tech: ["Java", "Python", "SQL", "C#", "Algorithm Thinking"],
        roles: ["teacher"]
      },
      {
        title: "Lightning Dev Blog - Kênh Hướng dẫn Lập trình",
        role: "Người sáng lập & Viết bài",
        description: "Xây dựng trang blog chia sẻ kiến thức, mẹo lập trình hữu ích và viết các bài hướng dẫn chi tiết về JavaScript/TypeScript, Next.js, và Canvas Animation cho cộng đồng lập trình viên tự học.",
        tech: ["Next.js", "MDX", "Vanilla CSS", "Vercel Hosting"],
        roles: ["teacher"]
      }
    ]
  },
  en: {
    name: "Nguyen Le Minh Phat",
    jobPosition: [
      { role: ROLE.fullStack, title: "Full Stack Developer" },
      { role: ROLE.backend, title: "Backend developer" },
      { role: ROLE.frontend, title: "Frontend developer" }
    ],
    bio: [{
      role: ROLE.fullStack, bio: "Full Stack Developer with 2+ years of experience building scalable web applications, specializing in frontend development with React and Next.js. Experienced in integrating AI features, building AI chatbots, and developing backend systems with Node.js and Nest.js."
    }, {
      role: ROLE.frontend,
      bio: "Frontend Developer with 2+ years of experience building scalable web applications. Skilled in React, Next.js, and modern frontend technologies, with real-time features. Strong ability to optimize performance and deliver smooth user experiences. Seeking to contribute to high-quality product development in a dynamic team environment."
    }],
    email: "nguyenleminhkhang0608@gmail.com",
    phone: "0384026397",
    location: "Ho Chi Minh City, Vietnam",
    github: "https://github.com/nguyenleminhphat",
    linkedin: "https://linkedin.com/in/nguyenleminhphat",
    education: [
      {
        school: "Greenwich University",
        major: "Information Technology",
        duration: "2020 - 2024",
      }
    ],
    skills: [
      // Frontend (Dev & Teacher)
      { name: "React.js", category: "frontend", roles: ["fullstack"] },
      { name: "Next.js", category: "frontend", roles: ["fullstack"] },
      { name: "TypeScript", category: "frontend", roles: ["fullstack"] },
      { name: "HTML5", category: "frontend", roles: ["fullstack"] },
      { name: "JavaScript (ES6+)", category: "frontend", roles: ["fullstack"] },

      // Backend (Dev)
      { name: "Node.js", category: "backend", roles: ["fullstack"] },
      { name: "Nest.js", category: "backend", roles: ["fullstack"] },
      { name: "Express.js", category: "backend", roles: ["fullstack"] },
      { name: "PostgreSQL", category: "backend", roles: ["fullstack"] },
      { name: "MongoDB", category: "backend", roles: ["fullstack"] },
      { name: "SQL", category: "backend", roles: ["fullstack"] },

      // Tools (Dev)
      { name: "Git & GitHub", category: "tools", roles: ["fullstack"] },
      { name: "Docker", category: "tools", roles: ["fullstack"] },
      { name: "Figma", category: "tools", roles: ["fullstack"] },

    ],

    workExperience: [
      {
        roles: [ROLE.fullStack, ROLE.frontend, ROLE.backend],
        company: "Live1",
        duration: "12/2024 - 05/2026",
        position: "Frontend Developer - Backend Developer",
        projects: [
          {
            name: "ATS (CRM)",
            responsibilities: [
              "Integrated calling features and call history using third-party APIs (Omical, Mat Bao), reducing call handling time by ~40%",
              "Built real-time features (chat, notifications) with WebSocket for instant updates and smoother user interaction",
              "Improved performance for large datasets using infinite scroll, reducing initial load time by ~40%",
              "Implemented Excel import/export to reduce manual data processing by ~50%",
              "Built a flexible data table system (column reordering, pagination, inline editing, dynamic columns) using Ant Design",
            ],
            technologies: "ReactJS, Node.js, MongoDB, TypeScript, HTML, CSS, ESLint, Prettier, Turbo, Vite, Yarn",
            libraries: "Ant Design, Redux Toolkit, Tailwind CSS",
          },
          {
            name: "Easyfox",
            responsibilities: [
              "Built a unified multi-platform publishing system (Facebook, Instagram, TikTok, YouTube,...) using OAuth 2.0, reducing manual posting effort and improving content management workflow",
              "Developed AI-powered features (chat interface, content generation, bug reporting system), helping reduce manual operations and speed up issue reporting",
              "Designed responsive, high-performance UI with React, Next.js, and Tailwind, improving page load speed by ~30% and ensuring consistent cross-device experience",
              "Implemented onboarding and guided tours using Driver.js, improving user adoption and reducing the learning curve",
            ],
            libraries: "MUI , Radix UI , Zustand, Tailwind",
            technologies: "N8N , ASP.Net, ReactJS, NextJS, Typescript, HTML, CSS, Infinite Scroll, ESLint, Prettier, Pnpm, Jenkins, Swagger, Minio, Docker",
          }
        ]
      },
      {
        roles: [ROLE.fullStack, ROLE.frontend, ROLE.backend],
        company: "Gira",
        duration: "01/2024 - 09/2024",
        position: "Frontend Developer - Backend Developer",
        projects: [
          {
            name: "Bất động sản",
            responsibilities: [
              "Developed and maintained a real estate website using WordPress and PHP, improving overall performance and user experience",
              "Customized WordPress themes and plugins to build a property listing system (~60% customization of existing themes/plugins)",
              "Implemented dynamic features such as listing management and contact forms using PHP (reduced manual processing time by ~40%)",
              "Translated Figma designs into pixel-perfect, production-ready UI",
              "Managed deployment and hosting using cPanel and shared hosting environments"
            ],
            libraries: "Javascript, PHP, WordPress, HTML5 / CSS3",
          }
        ]
      }
    ],

    projects: [
      {
        title: "POS Store Management System",
        role: "Lead Full Stack Developer",
        description: "Built a real-time sales management system for store chains. Supports sales tracking, inventory management, automatic invoice generation, and integration of high-security dynamic QR payment scanning.",
        tech: ["Next.js", "Node.js", "Express", "MongoDB", "Socket.io", "Vanilla CSS"],
        github: "https://github.com/nguyenleminhphat/pos-system",
        roles: ["fullstack"]
      },
      {
        title: "Automated Payment Gateway with MinIO Upload",
        role: "Backend & DevOps Engineer",
        description: "Designed upload and storage architecture for invoice documents and payment QR codes using MinIO Object Storage. Optimized file loading performance and access control authorization via Signed URLs.",
        tech: ["Node.js", "MinIO", "TypeScript", "PostgreSQL", "Docker"],
        github: "https://github.com/nguyenleminhphat/minio-upload-api",
        roles: ["fullstack"]
      },
      {
        title: "Interactive Lightning Profile Portal",
        role: "Frontend Creative Developer",
        description: "Designed and developed a highly interactive personal profile site using Next.js. Highlighted by a canvas-based fractal lightning renderer that dynamically interacts with the user's cursor.",
        tech: ["Next.js", "HTML Canvas", "TypeScript", "Vanilla CSS", "Web Audio API"],
        github: "https://github.com/nguyenleminhphat/lightning-portfolio",
        link: "https://minhphat-lightning-portfolio.vercel.app",
        roles: ["fullstack"]
      },
      {
        title: "Foundations of Web Development Course",
        role: "Lead Instructor & Creator",
        description: "Created a practice-oriented web development syllabus and conducted hands-on coding sessions on HTML, CSS, and JavaScript for absolute beginners.",
        tech: ["HTML5", "CSS3", "JavaScript", "Markdown", "Git & GitHub"],
        roles: ["teacher"]
      },
      {
        title: "Greenwich IT Mentorship Program",
        role: "Academic Mentor",
        description: "Organized study groups to help junior students review programming fundamentals, debug assignments, and foster practical problem-solving logic.",
        tech: ["Java", "Python", "SQL", "C#", "Algorithm Thinking"],
        roles: ["teacher"]
      },
      {
        title: "Lightning Dev Blog - Learning Dev Portal",
        role: "Creator & Technical Writer",
        description: "Founded a dev blog sharing practical coding tips, writing in-depth tutorials on JS/TS, Next.js, and interactive canvas coding for self-taught developers.",
        tech: ["Next.js", "MDX", "Vanilla CSS", "Vercel Hosting"],
        roles: ["teacher"]
      }
    ]
  }
};

export const uiTranslations = {
  vi: {
    nav: {
      home: "Trang chủ",
      about: "Giới thiệu",
      experience: "Kinh nghiệm",
      skills: "Kỹ năng",
      projects: "Dự án",
      contact: "Liên hệ",
    },
    hero: {
      welcome: "XIN CHÀO, TÔI LÀ",
      viewProjects: "Xem Dự Án",
      contactNow: "Liên Hệ Ngay",
      readMore: "Đọc thêm",
      showLess: "Thu gọn",
    },
    education: {
      translation: "Học vấn"
    },
    about: {
      bioSummary: "Tóm tắt lý lịch",
      bioText1: "Tôi là một sinh viên chuyên ngành Khoa học Máy tính với niềm đam mê sâu sắc dành cho lập trình web và phát triển sản phẩm. Tôi tập trung phát triển các ứng dụng bằng JavaScript/TypeScript với các framework như React và Next.js.",
      bioText2: "Bên cạnh kỹ năng chuyên môn, tôi luôn ưu tiên học hỏi nhanh các công nghệ mới, rèn luyện tư duy logic tốt và xây dựng tinh thần trách nhiệm cao trong từng dòng code của mình.",
      location: "Vị trí",
      email: "Email",
      phone: "Điện thoại",
      education: "Học vấn & Đào tạo",
    },
    experience: {
      title: "Kinh nghiệm làm việc",
      technologies: "Công nghệ:",
      libraries: "Thư viện & Framework:",
    },
    skills: {
      title: "Kỹ năng chuyên môn",
      categories: {
        frontend: "Phát triển Frontend",
        backend: "Backend & Cơ sở dữ liệu",
        tools: "Công cụ & DevOps",
      }
    },
    project: {
      translation: "Dự án"
    },
    position: {
      translation: "Vị trí"
    },
    company: {
      translation: "Công ty"
    },
    projects: {
      title: "Dự án",
      sourceCode: "Mã nguồn",
      liveDemo: "Live Demo",
    },
    contact: {
      title: "Kết nối với tôi",
      infoTitle: "Thông tin liên lạc",
      intro: "Bạn có ý tưởng dự án hoặc muốn hợp tác? Hãy gửi tin nhắn cho tôi hoặc kết nối qua các kênh mạng xã hội bên dưới. Tôi sẽ phản hồi sớm nhất có thể!",
      messageTitle: "Gửi lời nhắn",
      fullName: "Họ và tên",
      contactEmail: "Email liên hệ",
      messageContent: "Nội dung tin nhắn",
      sendButton: "gửi tin nhắn",
      successTitle: "Tin nhắn đã được gửi!",
      successDesc: "Cảm ơn bạn. Tôi sẽ liên hệ lại sớm nhất có thể.",
      placeholderName: "Nguyễn Văn A",
      placeholderEmail: "nguyenvana@example.com",
      placeholderMsg: "Tôi muốn thảo luận với bạn về...",
    },
    footer: {
      text: "Phát triển bằng",
    }
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      experience: "Experience",
      skills: "Skills",
      projects: "Projects",
      contact: "Contact",
    },
    hero: {
      welcome: "HELLO, I AM",
      viewProjects: "View Projects",
      contactNow: "Contact Me",
      readMore: "Read more",
      showLess: "Show less",
    },
    about: {
      title: "About Me",
      bioSummary: "Biography Summary",
      bioText1: "I am a Computer Science major student with a deep passion for web development and product design. I focus on developing applications using JavaScript/TypeScript with frameworks like React and Next.js.",
      bioText2: "Besides technical skills, I prioritize fast learning of new technologies, honing logical thinking, and building high responsibility in every line of code.",
      location: "Location",
      email: "Email",
      phone: "Phone",
      education: "Education & Credentials",
    },
    experience: {
      title: "Work Experience",
      technologies: "Technologies:",
      libraries: "Libraries & Frameworks:",
    },
    skills: {
      title: "Professional Skills",
      categories: {
        frontend: "Frontend Development",
        backend: "Backend & Database",
        tools: "Tools & DevOps",
      }
    },
    project: {
      translation: "Project"
    },
    position: {
      translation: "Position"
    },
    company: {
      translation: "Company"
    },
    projects: {
      title: "Projects",
      sourceCode: "Source Code",
      liveDemo: "Live Demo",
    },
    contact: {
      title: "Connect with Me",
      infoTitle: "Contact Info",
      intro: "Have an idea or want to collaborate? Feel free to send a message or connect through my social links below. I will respond as soon as possible!",
      messageTitle: "Send a Message",
      fullName: "Full Name",
      contactEmail: "Contact Email",
      messageContent: "Message Content",
      sendButton: "Send Message",
      successTitle: "Message Sent!",
      successDesc: "Thank you. I will get back to you as soon as possible.",
      placeholderName: "John Doe",
      placeholderEmail: "johndoe@example.com",
      placeholderMsg: "I would like to discuss with you about...",
    },
    footer: {
      text: "Built with",
    }
  }
};
