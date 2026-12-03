import React, { useState } from 'react';
import { Database, Code2, Award, GraduationCap, ExternalLink, X, CheckCircle2, Layers } from 'lucide-react';
import { profileData, responsibilitiesData, projectsData, studyPlanData } from './data/portfolioData';

function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div>
      {/* Navbar */}
      <nav style={{ backgroundColor: 'var(--white)', borderBottom: '1px solid var(--border)', position: 'sticky', top: 0, zIndex: 100 }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '64px' }}>
          <strong style={{ color: 'var(--primary)', fontSize: '1.1rem' }}>PORTFOLIO 2027</strong>
          <div style={{ display: 'flex', gap: '24px', fontSize: '0.95rem' }}>
            <a href="#about" style={{ textDecoration: 'none', color: 'var(--text-dark)' }}>ภาพรวม</a>
            <a href="#responsibilities" style={{ textDecoration: 'none', color: 'var(--text-dark)' }}>ภาระงาน</a>
            <a href="#projects" style={{ textDecoration: 'none', color: 'var(--text-dark)' }}>ผลงานเด่น</a>
            <a href="#study-plan" style={{ textDecoration: 'none', color: 'var(--accent)', fontWeight: 600 }}>แผนการศึกษาต่อ</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header id="about" style={{ backgroundColor: 'var(--primary)', color: 'var(--white)', padding: '80px 0' }}>
        <div className="container">
          <span style={{ backgroundColor: 'var(--accent)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 600 }}>
            เอกสารประกอบการสอบสัมภาษณ์ทุนศึกษาต่อระดับปริญญาโท
          </span>
          <h1 style={{ fontSize: '2.5rem', marginTop: '16px', marginBottom: '8px' }}>{profileData.name}</h1>
          <p style={{ fontSize: '1.2rem', opacity: 0.9, marginBottom: '4px' }}>{profileData.role}</p>
          <p style={{ fontSize: '1rem', opacity: 0.8, marginBottom: '24px' }}>{profileData.department} • {profileData.organization}</p>
          <p style={{ maxWidth: '750px', fontSize: '1.05rem', lineHeight: 1.7, opacity: 0.95 }}>
            {profileData.tagline}
          </p>
        </div>
      </header>

      {/* Metrics */}
      <div className="container" style={{ marginTop: '-36px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
          {profileData.metrics.map((item, index) => (
            <div key={index} style={{ backgroundColor: 'var(--white)', padding: '24px', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', border: '1px solid var(--border)' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)' }}>{item.value}</div>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '4px' }}>{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Responsibilities */}
      <section id="responsibilities">
        <div className="container">
          <h2 className="section-title">ภาระงานและความรับผิดชอบหลัก</h2>
          <p className="section-subtitle">ขอบเขตงานประจำและบทบาทหน้าที่ในปัจจุบัน</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
            {responsibilitiesData.map((resp, idx) => (
              <div key={idx} style={{ backgroundColor: 'var(--white)', padding: '24px', borderRadius: '12px', border: '1px solid var(--border)' }}>
                <h3 style={{ fontSize: '1.1rem', color: 'var(--primary)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Layers size={20} color="var(--accent)" />
                  {resp.title}
                </h3>
                <ul style={{ paddingLeft: '20px', color: 'var(--text-dark)', fontSize: '0.95rem' }}>
                  {resp.items.map((point, i) => (
                    <li key={i} style={{ marginBottom: '8px' }}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" style={{ backgroundColor: 'var(--white)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <h2 className="section-title">ผลงานและระบบงานที่พัฒนา</h2>
          <p className="section-subtitle">คลิกที่การ์ดผลงานเพื่อดูรายละเอียดปัญหา แนวทางแก้ไข และผลลัพธ์</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {projectsData.map((project) => (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                style={{
                  backgroundColor: 'var(--bg-main)',
                  padding: '24px',
                  borderRadius: '12px',
                  border: '1px solid var(--border)',
                  cursor: 'pointer',
                  transition: 'transform 0.2s, box-shadow 0.2s'
                }}
              >
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--accent)', textTransform: 'uppercase' }}>
                  {project.category}
                </span>
                <h3 style={{ fontSize: '1.2rem', color: 'var(--primary)', margin: '8px 0' }}>{project.title}</h3>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', marginBottom: '16px' }}>{project.summary}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
                  {project.tools.map((tool, i) => (
                    <span key={i} style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)', padding: '2px 10px', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 500 }}>
                      {tool}
                    </span>
                  ))}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.9rem', fontWeight: 600, color: 'var(--primary)' }}>
                  ดูรายละเอียด <ExternalLink size={16} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Study Plan */}
      <section id="study-plan">
        <div className="container">
          <h2 className="section-title">เป้าหมายการศึกษาต่อและการนำกลับมาต่อยอด</h2>
          <p className="section-subtitle">{studyPlanData.targetDegree}</p>
          <div style={{ backgroundColor: 'var(--white)', padding: '32px', borderRadius: '12px', border: '1px solid var(--border)' }}>
            {studyPlanData.objectives.map((obj, idx) => (
              <div key={idx} style={{ display: 'flex', gap: '12px', marginBottom: idx === studyPlanData.objectives.length - 1 ? 0 : '16px' }}>
                <CheckCircle2 size={22} color="var(--accent)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <p style={{ fontSize: '1rem' }}>{obj}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: 'var(--primary)', color: 'var(--white)', padding: '24px 0', textAlign: 'center', fontSize: '0.9rem' }}>
        <div className="container">
          © 2026 {profileData.name} • จัดทำเพื่อประกอบการพิจารณาทุนศึกษาต่อระดับปริญญาโท
        </div>
      </footer>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', zIndex: 200 }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ backgroundColor: 'var(--white)', maxWidth: '650px', width: '100%', borderRadius: '16px', padding: '32px', position: 'relative', maxHeight: '90vh', overflowY: 'auto' }}
          >
            <button
              onClick={() => setSelectedProject(null)}
              style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
            >
              <X size={24} />
            </button>
            <span style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '0.85rem' }}>{selectedProject.category}</span>
            <h3 style={{ fontSize: '1.5rem', color: 'var(--primary)', marginTop: '4px', marginBottom: '16px' }}>{selectedProject.title}</h3>
            
            <div style={{ marginBottom: '16px' }}>
              <strong style={{ color: 'var(--primary)' }}>โจทย์และปัญหา (Problem):</strong>
              <p style={{ marginTop: '4px' }}>{selectedProject.problem}</p>
            </div>
            <div style={{ marginBottom: '16px' }}>
              <strong style={{ color: 'var(--primary)' }}>แนวทางการพัฒนา (Solution):</strong>
              <p style={{ marginTop: '4px' }}>{selectedProject.solution}</p>
            </div>
            <div style={{ marginBottom: '20px' }}>
              <strong style={{ color: 'var(--primary)' }}>ผลลัพธ์และประโยชน์ที่ได้รับ (Impact):</strong>
              <p style={{ marginTop: '4px' }}>{selectedProject.impact}</p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {selectedProject.tools.map((tool, i) => (
                <span key={i} style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)', padding: '4px 12px', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 600 }}>
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;