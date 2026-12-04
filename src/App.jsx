import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Award, Briefcase, CheckCircle2, GraduationCap, X } from 'lucide-react';
import {
  profileData,
  statsData,
  skillsBarData,
  responsibilitiesData,
  trainingsData,
  projectsData,
  studyPlanData
} from './data/portfolioData';

const sectionsList = [
  { id: 'home', label: 'Intro' },
  { id: 'about', label: 'Role & Stats' },
  { id: 'work', label: 'Work' },
  { id: 'training', label: 'Training' },
  { id: 'study', label: 'Study Plan' }
];

function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal-item');
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    const sectionEls = document.querySelectorAll('header[id], section[id]');
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px' }
    );
    sectionEls.forEach((sec) => sectionObserver.observe(sec));

    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  return (
    <div style={{ width: '100%', minHeight: '100vh' }}>
      {/* Top Header */}
      <nav style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(248, 249, 255, 0.85)', backdropFilter: 'blur(12px)', borderBottom: '1px solid var(--line-soft)' }}>
        <div className="slide-wrap" style={{ height: '72px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <a href="#home" style={{ textDecoration: 'none', fontWeight: 700, fontSize: '1.25rem', letterSpacing: '0.04em' }} className="grad-text">
            {profileData.brand}
          </a>
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px', fontSize: '0.92rem', flexWrap: 'wrap' }}>
            <a href="#about" style={{ textDecoration: 'none', color: 'var(--ink-secondary)', fontWeight: 500 }}>ภาระงาน</a>
            <a href="#work" style={{ textDecoration: 'none', color: 'var(--ink-secondary)', fontWeight: 500 }}>ผลงาน</a>
            <a href="#training" style={{ textDecoration: 'none', color: 'var(--ink-secondary)', fontWeight: 500 }}>การอบรม</a>
            <a href="#study" style={{ textDecoration: 'none', color: 'var(--brand-blue)', fontWeight: 700 }}>แผนเรียน ป.โท</a>
          </div>
        </div>
      </nav>

      {/* Right Side Presentation Indicator */}
      <aside className="side-dots" aria-label="Section navigation">
        {sectionsList.map((sec) => (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            className={`side-dot-link ${activeSection === sec.id ? 'active' : ''}`}
          >
            <span>{sec.label}</span>
            <span className="side-dot-circle" />
          </a>
        ))}
      </aside>

      {/* Slide 01: Hero Presentation */}
      <header id="home" className="slide-section" style={{ minHeight: '88vh', textAlign: 'center' }}>
        <div className="slide-wrap">
          <div className="reveal-item is-visible">
            <span className="section-tag">{profileData.badge}</span>
            <h1 className="grad-text" style={{ fontSize: 'clamp(2.4rem, 5.6vw, 4.4rem)', fontWeight: 700, lineHeight: 1.12, letterSpacing: '-0.025em', margin: '12px auto 16px', maxWidth: '960px' }}>
              {profileData.name}
            </h1>
            <p style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--ink-primary)', marginBottom: '6px' }}>
              {profileData.role}
            </p>
            <p style={{ fontSize: '0.96rem', color: 'var(--ink-secondary)', marginBottom: '24px' }}>
              {profileData.department} • {profileData.organization}
            </p>
            <p style={{ maxWidth: '680px', margin: '0 auto 36px', fontSize: '1.05rem', color: 'var(--ink-secondary)' }}>
              {profileData.tagline}
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
              <a href="#work" className="btn-primary-grad">
                ดูผลงานและระบบงาน <ArrowUpRight size={18} />
              </a>
              <a href="#study" className="btn-ghost-soft">
                แผนการศึกษาต่อ ป.โท
              </a>
            </div>
            <div style={{ marginTop: '56px', fontSize: '0.82rem', color: 'var(--ink-secondary)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <span>scroll to explore</span>
              <ArrowDown size={14} />
            </div>
          </div>
        </div>
      </header>

      {/* Slide 02: Role, Responsibilities & Stats */}
      <section id="about" className="slide-section">
        <div className="slide-wrap">
          <div className="reveal-item">
            <span className="section-tag">01 / WORK &amp; RESPONSIBILITIES</span>
            <h2 className="section-heading">รายละเอียดการทำงานและภาระงาน</h2>
            <p className="section-desc" style={{ marginBottom: '40px' }}>
              ภาพรวมบทบาทการบริหารข้อมูลวิจัย ตัวชี้วัดยุทธศาสตร์ การพัฒนาระบบภายใน และการกำกับดูแลตามมาตรฐานคุณภาพ
            </p>
          </div>

          <div className="reveal-item" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '36px' }}>
            {statsData.map((st, idx) => (
              <div key={idx} className="motion-card" style={{ padding: '28px', textAlign: 'center' }}>
                <div className="grad-text" style={{ fontSize: '2.4rem', fontWeight: 700, lineHeight: 1.1 }}>{st.value}</div>
                <div style={{ fontSize: '0.92rem', color: 'var(--ink-secondary)', marginTop: '8px' }}>{st.label}</div>
              </div>
            ))}
          </div>

          <div className="reveal-item" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '22px' }}>
            {responsibilitiesData.map((item) => (
              <div key={item.code} className="motion-card" style={{ padding: '28px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                  <Briefcase size={20} color="#3b5bfd" />
                  <span style={{ fontWeight: 700, fontSize: '0.85rem', color: '#7c4dff' }}>{item.code}</span>
                </div>
                <h3 style={{ fontSize: '1.12rem', color: 'var(--ink-primary)', marginBottom: '10px' }}>{item.title}</h3>
                <p style={{ fontSize: '0.95rem', color: 'var(--ink-secondary)' }}>{item.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Slide 03: Selected Work */}
      <section id="work" className="slide-section">
        <div className="slide-wrap">
          <div className="reveal-item">
            <span className="section-tag">02 / SELECTED WORK</span>
            <h2 className="section-heading">ผลงานและระบบงานที่พัฒนา</h2>
            <p className="section-desc" style={{ marginBottom: '40px' }}>
              คลิกที่การ์ดผลงานเพื่อเปิดดูรายละเอียดเชิงลึก โจทย์การทำงาน แนวทางแก้ไข และผลลัพธ์ที่ได้
            </p>
          </div>

          <div className="reveal-item" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            {projectsData.map((project, idx) => (
              <article
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="motion-card"
                style={{ padding: '30px', cursor: 'pointer', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', color: '#3b5bfd' }}>
                      {project.category}
                    </span>
                    <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--ink-secondary)' }}>0{idx + 1}</span>
                  </div>
                  <h3 style={{ fontSize: '1.3rem', color: 'var(--ink-primary)', marginBottom: '10px' }}>{project.title}</h3>
                  <p style={{ fontSize: '0.95rem', color: 'var(--ink-secondary)', marginBottom: '20px' }}>{project.summary}</p>
                </div>

                <div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
                    {project.tools.map((tool, i) => (
                      <span key={i} style={{ background: 'var(--bg-tint)', color: '#3b5bfd', padding: '4px 10px', borderRadius: '8px', fontSize: '0.8rem', fontWeight: 600 }}>
                        {tool}
                      </span>
                    ))}
                  </div>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.92rem', fontWeight: 700, color: '#3b5bfd' }}>
                    View Case Details <ArrowUpRight size={17} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Slide 04: Training & Core Competency */}
      <section id="training" className="slide-section">
        <div className="slide-wrap">
          <div className="reveal-item">
            <span className="section-tag">03 / TRAINING &amp; COMPETENCIES</span>
            <h2 className="section-heading">การอบรมและการพัฒนาทักษะที่เกี่ยวข้อง</h2>
            <p className="section-desc" style={{ marginBottom: '40px' }}>
              หลักสูตรการเรียนรู้ด้านโปรแกรมมิ่ง วิทยาการข้อมูล การพัฒนาเว็บ และภาษาอังกฤษเพื่อเตรียมความพร้อมสู่ระดับปริญญาโท
            </p>
          </div>

          <div className="reveal-item" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '44px' }}>
            {trainingsData.map((course, idx) => (
              <div key={idx} className="motion-card" style={{ padding: '26px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <Award size={20} color="#7c4dff" />
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, background: 'var(--bg-tint)', color: '#3b5bfd', padding: '3px 10px', borderRadius: '999px' }}>
                    {course.period}
                  </span>
                </div>
                <h3 style={{ fontSize: '1.1rem', color: 'var(--ink-primary)', marginBottom: '6px' }}>{course.title}</h3>
                <p style={{ fontSize: '0.86rem', fontWeight: 600, color: '#7c4dff', marginBottom: '8px' }}>{course.provider}</p>
                <p style={{ fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>{course.detail}</p>
              </div>
            ))}
          </div>

          {/* Proficiency Bars */}
          <div className="reveal-item motion-card" style={{ padding: '32px' }}>
            <h3 style={{ fontSize: '1.05rem', color: 'var(--ink-primary)', marginBottom: '20px' }}>สรุประดับความถนัดเชิงทักษะ</h3>
            <div style={{ display: 'grid', gap: '18px' }}>
              {skillsBarData.map((sk, idx) => (
                <div key={idx}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', fontWeight: 600, marginBottom: '6px' }}>
                    <span>{sk.name}</span>
                    <span style={{ color: '#3b5bfd' }}>{sk.level}%</span>
                  </div>
                  <div style={{ width: '100%', height: '8px', borderRadius: '999px', background: 'var(--bg-tint)', overflow: 'hidden' }}>
                    <div style={{ width: `${sk.level}%`, height: '100%', borderRadius: '999px', background: 'var(--brand-grad)', transition: 'width 1s var(--ease-smooth)' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Slide 05: Study Plan & Return Impact */}
      <section id="study" className="slide-section" style={{ borderBottom: 'none' }}>
        <div className="slide-wrap">
          <div className="reveal-item" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '44px', alignItems: 'start' }}>
            <div>
              <span className="section-tag">04 / STUDY PLAN &amp; IMPACT</span>
              <h2 className="section-heading">เป้าหมายการศึกษาต่อและการนำกลับมาต่อยอด</h2>
              <p style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, color: '#3b5bfd', marginBottom: '12px' }}>
                <GraduationCap size={20} color="#7c4dff" />
                {studyPlanData.targetDegree}
              </p>
              <p className="section-desc">
                มุ่งนำความรู้ด้านข้อมูล เทคโนโลยี และระบบอัตโนมัติกลับมาพัฒนางานวิจัยและระบบบริหารจัดการของหน่วยงานให้ก้าวหน้ายิ่งขึ้น
              </p>
            </div>

            <div className="motion-card" style={{ padding: '32px' }}>
              {studyPlanData.objectives.map((obj, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '12px', marginBottom: idx === studyPlanData.objectives.length - 1 ? 0 : '18px' }}>
                  <CheckCircle2 size={21} color="#3b5bfd" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <p style={{ fontSize: '0.96rem', color: 'var(--ink-primary)' }}>{obj}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--line-soft)', padding: '28px 0', fontSize: '0.88rem', color: 'var(--ink-secondary)', background: 'rgba(255,255,255,0.75)' }}>
        <div className="slide-wrap" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <span>© 2026 {profileData.name}</span>
          <span>Scholarship Portfolio Presentation • Built with React &amp; Vite</span>
        </div>
      </footer>

      {/* Case Detail Modal */}
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.45)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', zIndex: 200 }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ background: '#ffffff', maxWidth: '680px', width: '100%', borderRadius: '20px', padding: '32px', border: '1px solid var(--line-soft)', boxShadow: '0 24px 60px rgba(15,23,42,0.2)', position: 'relative', maxHeight: '90vh', overflowY: 'auto' }}
          >
            <button
              onClick={() => setSelectedProject(null)}
              style={{ position: 'absolute', top: '20px', right: '20px', background: 'var(--bg-tint)', border: 'none', borderRadius: '8px', padding: '6px', cursor: 'pointer', color: 'var(--ink-primary)' }}
            >
              <X size={20} />
            </button>

            <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#3b5bfd', letterSpacing: '0.08em' }}>
              {selectedProject.category} • {selectedProject.year}
            </span>
            <h3 style={{ fontSize: '1.55rem', color: 'var(--ink-primary)', marginTop: '6px', marginBottom: '12px' }}>
              {selectedProject.title}
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '12px', background: 'var(--bg-page)', padding: '14px 16px', borderRadius: '12px', marginBottom: '20px', fontSize: '0.88rem' }}>
              <div>
                <div style={{ color: 'var(--ink-secondary)', fontSize: '0.78rem' }}>ROLE</div>
                <strong style={{ color: 'var(--ink-primary)' }}>{selectedProject.role}</strong>
              </div>
              <div>
                <div style={{ color: 'var(--ink-secondary)', fontSize: '0.78rem' }}>YEAR</div>
                <strong style={{ color: 'var(--ink-primary)' }}>{selectedProject.year}</strong>
              </div>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <strong style={{ color: '#3b5bfd' }}>โจทย์และปัญหา (Problem):</strong>
              <p style={{ marginTop: '4px', color: 'var(--ink-primary)' }}>{selectedProject.problem}</p>
            </div>
            <div style={{ marginBottom: '16px' }}>
              <strong style={{ color: '#3b5bfd' }}>แนวทางการพัฒนา (Solution):</strong>
              <p style={{ marginTop: '4px', color: 'var(--ink-primary)' }}>{selectedProject.solution}</p>
            </div>
            <div style={{ marginBottom: '22px' }}>
              <strong style={{ color: '#3b5bfd' }}>ผลลัพธ์และประโยชน์ที่ได้รับ (Impact):</strong>
              <p style={{ marginTop: '4px', color: 'var(--ink-primary)' }}>{selectedProject.impact}</p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {selectedProject.tools.map((tool, i) => (
                <span key={i} style={{ background: 'var(--bg-tint)', color: '#3b5bfd', padding: '5px 12px', borderRadius: '8px', fontSize: '0.82rem', fontWeight: 600 }}>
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