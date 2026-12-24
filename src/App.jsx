import React, { useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowUpRight, Award, Briefcase, CheckCircle2, GraduationCap } from 'lucide-react';
import ProjectDetailPage from './components/ProjectDetailPage';
import { calculateExperienceSummary } from './utils/tenure';
import {
  profileData,
  backgroundData,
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

function readProjectFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get('project');
}

function App() {
  const [selectedProjectId, setSelectedProjectId] = useState(() => readProjectFromUrl());
  const [activeSection, setActiveSection] = useState('home');

  const selectedProject = useMemo(
    () => projectsData.find((p) => String(p.id) === String(selectedProjectId)) || null,
    [selectedProjectId]
  );

  const tenureSummary = useMemo(
    () => calculateExperienceSummary(backgroundData?.experience || [], new Date()),
    [selectedProjectId]
  );

  useEffect(() => {
    const onPopState = () => setSelectedProjectId(readProjectFromUrl());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const openProjectPage = (project) => {
    const nextId = String(project.id);
    const url = new URL(window.location.href);
    url.searchParams.set('project', nextId);
    window.history.pushState({ projectId: nextId }, '', url.toString());
    setSelectedProjectId(nextId);
  };

  const handleBackToWork = () => {
    const url = new URL(window.location.href);
    url.searchParams.delete('project');
    window.history.pushState({}, '', url.toString());
    setSelectedProjectId(null);
    requestAnimationFrame(() => {
      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
    });
  };

  useEffect(() => {
    if (selectedProject) return;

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
  }, [selectedProject]);

  const challengeCards = useMemo(() => {
    if (Array.isArray(studyPlanData.challengeItems) && studyPlanData.challengeItems.length > 0) {
      return studyPlanData.challengeItems;
    }
    return (studyPlanData.currentChallenges || []).map((text, idx) => ({
      label: `ประเด็นที่ ${idx + 1}`,
      text
    }));
  }, []);

  const partSummary = studyPlanData.partSummary || {
    eyebrow: 'EXECUTIVE SUMMARY',
    title: 'บทสรุปความจำเป็นในการศึกษาต่อและทิศทางการขับเคลื่อนองค์กร',
    statement:
      'การพัฒนาจากประสบการณ์หน้างานและเครื่องมือเฉพาะหน้าช่วยให้เกิดต้นแบบที่ใช้งานได้จริง แต่การยกระดับสู่ฐานข้อมูลกลางที่ตรวจสอบย้อนกลับได้ รองรับ 11 ตัวชี้วัด และสร้างวัฒนธรรมข้อมูลให้บุคลากร จำเป็นต้องอาศัยองค์ความรู้เชิงโครงสร้างและคำแนะนำจากผู้เชี่ยวชาญในระดับปริญญาโท',
    pillars: [
      'แก้คอขวด 4 ด้านของระบบและรอบรายงาน',
      'ต่อยอดระบบเดิม-ใหม่ + KM บุคลากร 5 แนวทาง',
      'พร้อมส่งมอบมาตรฐานระยะยาวให้ราชวิทยาลัยจุฬาภรณ์'
    ]
  };

  return (
    <div style={{ width: '100%', minHeight: '100vh' }}>
      {/* Top Header */}
      <nav style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(248, 249, 255, 0.72)', backdropFilter: 'blur(10px)' }}>
        <div style={{ width: '100%', padding: '0 28px', height: '72px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <a
            href="#home"
            onClick={(e) => {
              if (selectedProject) {
                e.preventDefault();
                handleBackToWork();
              }
            }}
            style={{ textDecoration: 'none', fontWeight: 700, fontSize: '1.25rem', letterSpacing: '0.04em' }}
            className="grad-text"
          >
            {profileData.brand}
          </a>

          {/* Status Pill มุมขวาบน */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255, 255, 255, 0.9)', border: '1px solid var(--line-soft)', padding: '6px 14px', borderRadius: '999px', fontSize: '0.8rem', fontWeight: 600, color: 'var(--ink-secondary)', boxShadow: '0 4px 12px rgba(59, 91, 253, 0.06)' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '999px', backgroundColor: '#10b981', boxShadow: '0 0 0 3px rgba(16, 185, 129, 0.2)' }} />
            <span>PORTFOLIO PRESENTATION • 2027</span>
          </div>
        </div>
      </nav>

      {selectedProject ? (
        <ProjectDetailPage project={selectedProject} onBack={handleBackToWork} />
      ) : (
        <>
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
          <header id="home" className="slide-section" style={{ minHeight: 'auto', paddingTop: '48px', paddingBottom: '88px', textAlign: 'center' }}>
            <div className="slide-wrap">
              <div className="reveal-item is-visible">
                <span className="section-tag">{profileData.badge}</span>

                <h1
                  className="grad-text"
                  style={{
                    fontSize: 'clamp(2.2rem, 4.8vw, 3.8rem)',
                    fontWeight: 700,
                    lineHeight: 1.38,
                    paddingBottom: '6px',
                    letterSpacing: '-0.015em',
                    margin: '10px auto 12px',
                    maxWidth: '980px'
                  }}
                >
                  {profileData.name}
                </h1>

                <p style={{ fontSize: '1.22rem', fontWeight: 600, color: 'var(--ink-primary)', marginBottom: '4px', lineHeight: 1.5 }}>
                  {profileData.role}
                </p>
                <p style={{ fontSize: '0.95rem', color: 'var(--ink-secondary)', marginBottom: '28px', lineHeight: 1.6 }}>
                  {profileData.department} • {profileData.organization}
                </p>

                {/* 1. ข้อมูลส่วนตัว ประวัติการศึกษา และประวัติการทำงาน */}
                {backgroundData && (
                  <div
                    className="two-col-grid"
                    style={{ width: '100%', marginBottom: '24px', gap: '24px', textAlign: 'left' }}
                  >
                    {/* การ์ดข้อมูลทั่วไป & ประวัติการศึกษา */}
                    <div className="motion-card" style={{ padding: '26px' }}>
                      <div style={{ fontSize: '0.82rem', fontWeight: 700, letterSpacing: '0', color: '#3b5bfd', marginBottom: '14px' }}>
                        ข้อมูลทั่วไป &amp; ประวัติการศึกษา
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '10px 14px', fontSize: '0.92rem', marginBottom: '16px' }}>
                        {backgroundData.general?.map((g, i) => (
                          <div key={i} style={{ background: 'var(--bg-page)', padding: '10px 14px', borderRadius: '10px', border: '1px solid var(--line-soft)' }}>
                            <div style={{ fontSize: '0.76rem', color: 'var(--ink-secondary)' }}>{g.label}</div>
                            <strong style={{ color: 'var(--ink-primary)' }}>{g.value}</strong>
                          </div>
                        ))}
                      </div>

                      <div style={{ display: 'grid', gap: '12px', borderTop: '1px solid var(--line-soft)', paddingTop: '16px' }}>
                        {backgroundData.education?.map((ed, i) => (
                          <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                            <span
                              style={{
                                flexShrink: 0,
                                fontSize: '0.76rem',
                                fontWeight: 700,
                                color: '#7c4dff',
                                background: 'var(--bg-tint)',
                                padding: '3px 10px',
                                borderRadius: '999px',
                                marginTop: '2px'
                              }}
                            >
                              {ed.period}
                            </span>
                            <div style={{ lineHeight: 1.45 }}>
                              <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--ink-primary)' }}>{ed.level}</div>
                              {ed.program && (
                                <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#3b5bfd' }}>{ed.program}</div>
                              )}
                              <div style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>{ed.institution}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* การ์ดประวัติการทำงาน & อายุงาน ณ ปัจจุบัน */}
                    <div className="motion-card" style={{ padding: '26px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      <div>
                        <div style={{ fontSize: '0.82rem', fontWeight: 700, letterSpacing: '0', color: '#7c4dff', marginBottom: '14px' }}>
                          ประวัติการทำงาน &amp; อายุงาน ณ ปัจจุบัน
                        </div>

                        <div style={{ display: 'grid', gap: '16px' }}>
                          {tenureSummary.items.map((exp, i) => (
                            <div
                              key={i}
                              style={{
                                paddingLeft: '14px',
                                borderLeft: exp.current ? '3px solid #3b5bfd' : '2px solid var(--line-soft)',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'flex-start',
                                gap: '4px'
                              }}
                            >
                              <span
                                style={{
                                  fontSize: '0.76rem',
                                  fontWeight: 700,
                                  color: exp.current ? '#3b5bfd' : '#7c4dff',
                                  background: exp.current ? 'var(--bg-tint)' : 'var(--bg-page)',
                                  border: exp.current ? 'none' : '1px solid var(--line-soft)',
                                  padding: '2px 10px',
                                  borderRadius: '999px'
                                }}
                              >
                                {exp.periodLabel || exp.period}
                                {exp.durationText ? ` (${exp.durationText})` : ''}
                              </span>

                              <strong style={{ fontSize: '0.96rem', color: 'var(--ink-primary)', lineHeight: 1.45 }}>
                                {exp.organization}
                              </strong>

                              {exp.subUnit && (
                                <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', lineHeight: 1.4 }}>
                                  {exp.subUnit}
                                </div>
                              )}

                              <div
                                style={{
                                  fontSize: '0.9rem',
                                  fontWeight: 600,
                                  color: exp.current ? '#3b5bfd' : 'var(--ink-secondary)',
                                  lineHeight: 1.45
                                }}
                              >
                                {exp.role}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {tenureSummary && (
                        <div
                          style={{
                            paddingTop: '14px',
                            marginTop: '16px',
                            borderTop: '1px solid var(--line-soft)',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            flexWrap: 'wrap',
                            gap: '8px',
                            fontSize: '0.86rem'
                          }}
                        >
                          <span style={{ color: 'var(--ink-secondary)' }}>
                            ตำแหน่งปัจจุบัน: <strong style={{ color: '#3b5bfd' }}>{tenureSummary.currentRoleTenure}</strong>
                          </span>
                          <span style={{ color: 'var(--ink-secondary)' }}>
                            รวม: <strong style={{ color: '#7c4dff' }}>{tenureSummary.totalTenure} (ณ {tenureSummary.asOfLabel})</strong>
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                <div style={{ marginTop: '28px', fontSize: '0.82rem', color: 'var(--ink-secondary)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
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
                <p className="section-desc" style={{ marginBottom: '36px' }}>
                  การบริหารจัดการข้อมูลวิจัย ตัวชี้วัดเชิงยุทธศาสตร์ และระบบสารสนเทศตามภาระงานหลักของหน่วยงาน
                </p>
              </div>

              <div className="reveal-item" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '32px' }}>
                {statsData.map((st, idx) => (
                  <div key={idx} className="motion-card" style={{ padding: '24px', textAlign: 'center' }}>
                    <div className="grad-text" style={{ fontSize: '2.3rem', fontWeight: 700, lineHeight: 1.15 }}>{st.value}</div>
                    <div style={{ fontSize: '0.92rem', color: 'var(--ink-secondary)', marginTop: '6px' }}>{st.label}</div>
                  </div>
                ))}
              </div>

              <div className="reveal-item two-col-grid" style={{ gap: '24px' }}>
                {responsibilitiesData.map((item) => (
                  <div key={item.code} className="motion-card" style={{ padding: '28px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                        <Briefcase size={20} color="#3b5bfd" />
                        <span style={{ fontWeight: 700, fontSize: '0.85rem', color: '#7c4dff' }}>ภาระงานที่ {item.code}</span>
                      </div>
                      <h3 style={{ fontSize: '1.15rem', color: 'var(--ink-primary)', marginBottom: '10px', lineHeight: 1.4 }}>{item.title}</h3>
                      <p style={{ fontSize: '0.95rem', color: 'var(--ink-secondary)', lineHeight: 1.65, marginBottom: '18px' }}>{item.summary}</p>
                    </div>

                    <div style={{ paddingTop: '12px', borderTop: '1px solid var(--line-soft)', fontSize: '0.82rem', fontWeight: 600, color: '#3b5bfd' }}>
                      {item.deliverable}
                    </div>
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
                <p className="section-desc" style={{ marginBottom: '36px' }}>
                  พัฒนาระบบ GUI, Web App และจัดระเบียบข้อมูล เพื่อลดงานซ้ำซ้อนและเพิ่มประสิทธิภาพการรายงาน
                </p>
              </div>

              <div className="reveal-item work-bento-grid">
                {projectsData.map((project, idx) => (
                  <article
                    key={project.id}
                    onClick={() => openProjectPage(project)}
                    className="motion-card work-bento-card"
                    style={{ padding: '26px', cursor: 'pointer', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
                  >
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                        <span style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.08em', color: '#3b5bfd' }}>
                          {project.category}
                        </span>
                        <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#7c4dff', flexShrink: 0 }}>
                          0{idx + 1}
                        </span>
                      </div>

                      <h3 style={{ fontSize: '1.22rem', color: 'var(--ink-primary)', marginBottom: '10px', lineHeight: 1.35 }}>
                        {project.title}
                      </h3>

                      <p style={{ fontSize: '0.94rem', color: 'var(--ink-secondary)', marginBottom: '18px', lineHeight: 1.6 }}>
                        {project.summary}
                      </p>
                    </div>

                    <div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '18px' }}>
                        {project.tools.map((tool, i) => (
                          <span key={i} style={{ background: 'var(--bg-tint)', color: '#3b5bfd', padding: '4px 10px', borderRadius: '8px', fontSize: '0.78rem', fontWeight: 600 }}>
                            {tool}
                          </span>
                        ))}
                      </div>

                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem', fontWeight: 700, color: '#3b5bfd' }}>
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
                <p className="section-desc" style={{ marginBottom: '36px' }}>
                  เสริมสร้างทักษะด้าน Data Science, Python และ Full-Stack Web เพื่อยกระดับประสิทธิภาพการดำเนินงานตามภารกิจหลัก
                </p>
              </div>

              <div className="reveal-item" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '44px' }}>
                {trainingsData.map((course, idx) => (
                  <div
                    key={idx}
                    className="motion-card"
                    style={{
                      padding: '26px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                        <Award size={20} color="#7c4dff" />
                        <span style={{ fontSize: '0.78rem', fontWeight: 700, background: 'var(--bg-tint)', color: '#3b5bfd', padding: '3px 10px', borderRadius: '999px' }}>
                          {course.period}
                        </span>
                      </div>
                      <h3 style={{ fontSize: '1.1rem', color: 'var(--ink-primary)', marginBottom: '6px' }}>{course.title}</h3>
                      <p style={{ fontSize: '0.86rem', fontWeight: 600, color: '#7c4dff', marginBottom: '8px' }}>{course.provider}</p>
                      <p style={{ fontSize: '0.92rem', color: 'var(--ink-secondary)', marginBottom: course.hours ? '16px' : 0 }}>{course.detail}</p>
                    </div>

                    {course.hours && (
                      <div
                        style={{
                          paddingTop: '12px',
                          borderTop: '1px solid var(--line-soft)',
                          display: 'flex',
                          justifyContent: 'flex-end',
                          alignItems: 'center',
                          fontSize: '0.82rem',
                          fontWeight: 700,
                          color: '#3b5bfd'
                        }}
                      >
                        {course.hours}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Proficiency Bars */}
              <div className="reveal-item motion-card" style={{ padding: '32px' }}>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--ink-primary)', marginBottom: '20px' }}>
                  สรุประดับความถนัดเชิงทักษะ
                </h3>
                <div style={{ display: 'grid', gap: '18px' }}>
                  {skillsBarData.map((sk, idx) => (
                    <div
                      key={idx}
                      style={{
                        paddingBottom: idx < skillsBarData.length - 1 ? '16px' : 0,
                        borderBottom: idx < skillsBarData.length - 1 ? '1px solid var(--line-soft)' : 'none'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px', fontSize: '0.92rem', fontWeight: 700, marginBottom: '7px' }}>
                        <span style={{ color: 'var(--ink-primary)' }}>{sk.name}</span>
                        <span style={{ color: '#3b5bfd', flexShrink: 0 }}>{sk.level}%</span>
                      </div>
                      <div style={{ width: '100%', height: '8px', borderRadius: '999px', background: 'var(--bg-tint)', overflow: 'hidden', marginBottom: sk.description ? '8px' : 0 }}>
                        <div style={{ width: `${sk.level}%`, height: '100%', borderRadius: '999px', background: 'var(--brand-grad)', transition: 'width 1s var(--ease-smooth)' }} />
                      </div>
                      {sk.description && (
                        <p style={{ margin: 0, fontSize: '0.86rem', lineHeight: 1.55, color: 'var(--ink-secondary)' }}>
                          {sk.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Slide 05: Study Plan & Return Impact */}
          <section id="study" className="slide-section" style={{ borderBottom: 'none', display: 'block' }}>
            <div className="slide-wrap" style={{ display: 'grid', gap: '28px', width: '100%' }}>
              {/* 1. Header แนวนอน + การ์ดรวมหลักสูตรและบทนำ (กว้างเต็มเท่าบล็อกอื่น) */}
              <div className="reveal-item" style={{ width: '100%' }}>
                <span className="section-tag">04 / STUDY PLAN &amp; IMPACT</span>
                <h2 className="section-heading">เป้าหมายการศึกษาต่อและการนำกลับมาต่อยอด</h2>
                <p className="section-desc" style={{ marginBottom: '36px' }}>
                  ยกระดับองค์ความรู้และความเชี่ยวชาญ เพื่อพัฒนาและขับเคลื่อนองค์กรสู่ Data-Driven Organization
                </p>

                <div
                  className="motion-card"
                  style={{
                    width: '100%',
                    maxWidth: 'none',
                    boxSizing: 'border-box',
                    padding: '24px 28px',
                    marginTop: '18px'
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      width: '100%',
                      fontSize: '1.02rem',
                      fontWeight: 700,
                      color: '#223d7e',
                      background: 'rgba(34, 61, 126, 0.06)',
                      borderLeft: '4px solid #f36c21',
                      padding: '12px 18px',
                      borderRadius: '0 10px 10px 0',
                      marginBottom: '16px',
                      lineHeight: 1.55,
                      boxSizing: 'border-box'
                    }}
                  >
                    <GraduationCap size={21} color="#223d7e" style={{ flexShrink: 0 }} />
                    <span>{studyPlanData.targetDegree}</span>
                  </div>

                  <p
                    style={{
                      margin: 0,
                      width: '100%',
                      maxWidth: 'none',
                      fontSize: '0.98rem',
                      color: 'var(--ink-secondary)',
                      lineHeight: 1.78
                    }}
                  >
                    {studyPlanData.leadSummary}
                  </p>
                </div>
              </div>

              {/* 2. แนวนอน (ซ้อนการ์ด 2:2): ปัญหาและข้อจำกัดที่พบจากการทำงาน */}
              <div className="reveal-item challenges-card" style={{ width: '100%', maxWidth: 'none', boxSizing: 'border-box' }}>
                <div className="panel-header-row" style={{ marginBottom: '16px' }}>
                  <h3 style={{ fontSize: '1.16rem', fontWeight: 700, color: '#223d7e' }}>
                    ปัญหาและข้อจำกัดที่พบจากการทำงาน
                  </h3>
                  <span style={{ fontSize: '0.86rem', fontWeight: 700, color: '#f36c21' }}>
                    {challengeCards.length} ด้านหลัก
                  </span>
                </div>

                <div className="challenges-grid-2col" style={{ marginTop: 0, fontSize: '0.96rem', lineHeight: 1.7 }}>
                  {challengeCards.map((item, idx) => (
                    <article
                      key={item.label || idx}
                      className="challenge-tile"
                      style={{ padding: '20px 22px' }}
                    >
                      <div className="challenge-index" style={{ fontSize: '0.82rem' }}>0{idx + 1}</div>
                      <h4 style={{ fontSize: '1.04rem', lineHeight: 1.45, marginBottom: '8px' }}>{item.label}</h4>
                      <p style={{ fontSize: '0.95rem', lineHeight: 1.7, margin: 0 }}>{item.text}</p>
                    </article>
                  ))}
                </div>
              </div>

              {/* 3. แนวนอน (ซ้อนการ์ด 2:2 + ข้อ 5 เต็มแถว): แนวทางการนำความรู้กลับมาพัฒนาราชวิทยาลัยจุฬาภรณ์ */}
              <div className="reveal-item objectives-panel" style={{ width: '100%', maxWidth: 'none', boxSizing: 'border-box' }}>
                <div className="panel-header-row" style={{ marginBottom: '16px' }}>
                  <h3 style={{ fontSize: '1.16rem', fontWeight: 700, color: '#223d7e' }}>
                    แนวทางการนำความรู้กลับมาพัฒนาราชวิทยาลัยจุฬาภรณ์
                  </h3>
                  <span
                    style={{
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      background: 'var(--bg-tint)',
                      color: '#223d7e',
                      padding: '4px 12px',
                      borderRadius: '999px'
                    }}
                  >
                    {studyPlanData.objectives.length} แนวทางหลัก
                  </span>
                </div>

                <div className="objectives-grid" style={{ marginTop: 0 }}>
                  {studyPlanData.objectives.map((obj, idx) => {
                    const isLastOdd =
                      studyPlanData.objectives.length % 2 === 1 &&
                      idx === studyPlanData.objectives.length - 1;

                    return (
                      <article
                        key={idx}
                        className={`objective-card ${isLastOdd ? 'is-full' : ''}`}
                        style={{ padding: '20px 22px' }}
                      >
                        <CheckCircle2
                          size={22}
                          color={isLastOdd ? '#f36c21' : '#223d7e'}
                          style={{ flexShrink: 0, marginTop: '2px' }}
                        />
                        <div>
                          <h4 style={{ fontSize: '1.04rem', fontWeight: 700, color: 'var(--ink-primary)', marginBottom: '6px', lineHeight: 1.48 }}>
                            {obj.title}
                          </h4>
                          <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--ink-secondary)', lineHeight: 1.7 }}>
                            {obj.detail}
                          </p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>

              {/* 4. แนวนอน: กล่องสรุปปิดพาร์ท */}
              <div className="reveal-item part-summary-banner" style={{ width: '100%', maxWidth: 'none', boxSizing: 'border-box' }}>
                <div>
                  <div className="summary-tag" style={{ marginBottom: '6px' }}>
                    {partSummary.eyebrow}
                  </div>
                  <h3 style={{ margin: '0 0 10px', fontSize: '1.22rem', fontWeight: 700, color: '#ffffff', lineHeight: 1.42 }}>
                    {partSummary.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: '0.96rem', lineHeight: 1.72, color: 'rgba(255, 255, 255, 0.94)' }}>
                    {partSummary.statement}
                  </p>
                </div>

                <ul className="summary-pillars" style={{ fontSize: '0.94rem', lineHeight: 1.6 }}>
                  {(partSummary.pillars || []).map((pillar) => (
                    <li key={pillar}>{pillar}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--line-soft)', padding: '28px 0', fontSize: '0.88rem', color: 'var(--ink-secondary)', background: 'rgba(255,255,255,0.75)' }}>
        <div className="slide-wrap" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <span>© {new Date().getFullYear()} Yuttapong Sriprasom • All Rights Reserved.</span>
          <span>Scholarship Portfolio Presentation • Chulabhorn Royal Academy</span>
        </div>
      </footer>
    </div>
  );
}

export default App;