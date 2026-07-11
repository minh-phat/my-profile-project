export interface Project {
  title: string;
  description: string;
  role: string;
  tech: string[];
  link?: string;
  github?: string;
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: string; // 'frontend' | 'backend' | 'tools'
}

export interface Education {
  school: string;
  major: string;
  duration: string;
  description: string;
}

export interface Profile {
  name: string;
  title: string;
  bio: string;
  email: string;
  phone: string;
  location: string;
  github: string;
  linkedin: string;
  education: Education[];
  skills: Skill[];
  projects: Project[];
}

export const profileData: Profile = {
  name: "Nguyễn Lê Minh Phát",
  title: "Full Stack Developer & Tech Enthusiast",
  bio: "Đam mê kiến tạo những sản phẩm công nghệ đột phá, hiệu năng vượt trội và trải nghiệm người dùng sống động. Tôi thích thử thách bản thân với các dự án web phức tạp, xây dựng hiệu ứng tương tác cao và nghiên cứu các giải pháp tối ưu hệ thống.",
  email: "leminhphat.it@gmail.com",
  phone: "(+84) 939 123 456",
  location: "TP. Hồ Chí Minh, Việt Nam",
  github: "https://github.com/nguyenleminhphat",
  linkedin: "https://linkedin.com/in/nguyenleminhphat",
  education: [
    {
      school: "Đại học Công nghệ Thông tin - ĐHQG TP.HCM (UIT)",
      major: "Ngành Khoa học Máy tính / Công nghệ Phần mềm",
      duration: "2022 - 2026",
      description: "Tập trung học tập về cấu trúc dữ liệu và giải thuật, phát triển phần mềm hướng đối tượng, kiến trúc hệ thống thông tin và trí tuệ nhân tạo. Đạt học bổng khuyến khích học tập và tích cực tham gia các kỳ thi lập trình, nghiên cứu khoa học cấp khoa."
    }
  ],
  skills: [
    // Frontend
    { name: "React.js", level: 90, category: "frontend" },
    { name: "Next.js", level: 85, category: "frontend" },
    { name: "TypeScript", level: 85, category: "frontend" },
    { name: "HTML5 & Vanilla CSS", level: 95, category: "frontend" },
    { name: "JavaScript (ES6+)", level: 90, category: "frontend" },
    
    // Backend
    { name: "Node.js", level: 80, category: "backend" },
    { name: "Express.js", level: 85, category: "backend" },
    { name: "PostgreSQL", level: 75, category: "backend" },
    { name: "MongoDB", level: 80, category: "backend" },
    { name: "RESTful API / GraphQL", level: 85, category: "backend" },
    
    // Tools
    { name: "Git & GitHub", level: 90, category: "tools" },
    { name: "Docker", level: 70, category: "tools" },
    { name: "Figma", level: 75, category: "tools" },
    { name: "Linux / Bash", level: 80, category: "tools" }
  ],
  projects: [
    {
      title: "Hệ thống POS Quản lý Cửa hàng",
      role: "Full Stack Developer (Chính)",
      description: "Xây dựng hệ thống quản lý bán hàng thời gian thực cho chuỗi cửa hàng. Hỗ trợ theo dõi doanh thu, quản lý kho hàng, tạo hóa đơn tự động và tích hợp hệ thống thanh toán quét mã QR động bảo mật cao.",
      tech: ["Next.js", "Node.js", "Express", "MongoDB", "Socket.io", "Vanilla CSS"],
      github: "https://github.com/nguyenleminhphat/pos-system"
    },
    {
      title: "Cổng thanh toán tự động MinIO Upload",
      role: "Backend & DevOps Engineer",
      description: "Thiết kế kiến trúc upload và lưu trữ tài liệu hóa đơn, QR thanh toán sử dụng MinIO Object Storage. Tối ưu hóa hiệu năng tải tệp tin và cơ chế phân quyền bảo mật truy cập tệp thông qua Signed URLs.",
      tech: ["Node.js", "MinIO", "TypeScript", "PostgreSQL", "Docker"],
      github: "https://github.com/nguyenleminhphat/minio-upload-api"
    },
    {
      title: "Cổng thông tin Điện tử & Sấm sét Động",
      role: "Frontend Creative Developer",
      description: "Thiết kế và phát triển trang profile cá nhân tương tác cao sử dụng Next.js. Điểm nhấn là bộ khung Canvas kết xuất đồ họa tia sét fractal ngẫu nhiên tương tác theo tọa độ chuột của người dùng, mang lại trải nghiệm độc đáo.",
      tech: ["Next.js", "HTML Canvas", "TypeScript", "Vanilla CSS", "Web Audio API"],
      github: "https://github.com/nguyenleminhphat/lightning-portfolio",
      link: "https://minhphat-lightning-portfolio.vercel.app"
    }
  ]
};
