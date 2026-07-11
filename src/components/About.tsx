"use client";

import React from "react";
import { profileData } from "@/config/profile";

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <h2 className="section-title lightning-text">Giới thiệu bản thân</h2>
        
        <div className="about-grid">
          {/* Bio Summary card */}
          <div className="glass-card about-card-bio">
            <h3 className="about-card-title">⚡ Tóm tắt lý lịch</h3>
            <p className="about-text">
              Tôi là một sinh viên chuyên ngành Khoa học Máy tính với niềm đam mê sâu sắc dành cho lập trình web và phát triển sản phẩm. Tôi tập trung phát triển các ứng dụng bằng JavaScript/TypeScript với các framework như React và Next.js.
            </p>
            <p className="about-text" style={{ marginTop: "1rem" }}>
              Bên cạnh kỹ năng chuyên môn, tôi luôn ưu tiên học hỏi nhanh các công nghệ mới, rèn luyện tư duy logic tốt và xây dựng tinh thần trách nhiệm cao trong từng dòng code của mình.
            </p>
            <div className="about-details-list">
              <div className="about-detail-item">
                <span className="detail-label">📍 Vị trí:</span>
                <span className="detail-val">{profileData.location}</span>
              </div>
              <div className="about-detail-item">
                <span className="detail-label">✉ Email:</span>
                <span className="detail-val">{profileData.email}</span>
              </div>
              <div className="about-detail-item">
                <span className="detail-label">📞 Điện thoại:</span>
                <span className="detail-val">{profileData.phone}</span>
              </div>
            </div>
          </div>

          {/* Education timeline card */}
          <div className="glass-card about-card-edu">
            <h3 className="about-card-title">🎓 Học vấn & Đào tạo</h3>
            
            {profileData.education.map((edu, idx) => (
              <div key={idx} className="edu-item">
                <div className="edu-header">
                  <div className="edu-dot"></div>
                  <h4 className="edu-school">{edu.school}</h4>
                  <span className="edu-duration">{edu.duration}</span>
                </div>
                <div className="edu-body">
                  <p className="edu-major">⭐ {edu.major}</p>
                  <p className="edu-desc">{edu.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
