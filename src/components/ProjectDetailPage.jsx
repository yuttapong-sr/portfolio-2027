import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Expand,
  Layers,
  Sparkles,
  Target,
  X
} from 'lucide-react';

const BTN_FONT = {
  fontFamily: "'Bai Jamjuree', sans-serif",
  fontWeight: 600
};

function ProjectDetailPage({ project, onBack }) {
  const images =
    Array.isArray(project.gallery) && project.gallery.length > 0
      ? project.gallery
      : project.image
        ? [{ src: project.image, caption: project.title }]
        : [];

  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setActiveIndex(0);
    setLightboxIndex(null);
  }, [project.id]);

  const hasImages = images.length > 0;
  const safeActiveIndex = hasImages ? Math.min(activeIndex, images.length - 1) : 0;
  const activeImage = hasImages ? images[safeActiveIndex] : null;

  const goPrevStage = () => {
    if (!hasImages) return;
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const goNextStage = () => {
    if (!hasImages) return;
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  const goPrevLightbox = () => {
    if (!hasImages || lightboxIndex === null) return;
    const nextIdx = (lightboxIndex - 1 + images.length) % images.length;
    setLightboxIndex(nextIdx);
    setActiveIndex(nextIdx);
  };

  const goNextLightbox = () => {
    if (!hasImages || lightboxIndex === null) return;
    const nextIdx = (lightboxIndex + 1) % images.length;
    setLightboxIndex(nextIdx);
    setActiveIndex(nextIdx);
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') goPrevLightbox();
      if (e.key === 'ArrowRight') goNextLightbox();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const lightboxItem = lightboxIndex !== null ? images[lightboxIndex] : null;

  const metaItems =
    Array.isArray(project.metaCards) && project.metaCards.length > 0
      ? project.metaCards
      : [
          { label: 'ROLE', value: project.role },
          { label: 'YEAR', value: project.year },
          { label: 'VISUAL ARTIFACTS', value: `${images.length} ภาพประกอบ (16:9)` }
        ];

  return (
    <main style={{ minHeight: 'calc(100vh - 72px)', padding: '24px 0 56px' }}>
      <div className="slide-wrap">
        {/* Top Action Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            marginBottom: '18px'
          }}
        >
          <button
            type="button"
            onClick={onBack}
            className="btn-ghost-soft"
            style={{
              ...BTN_FONT,
              padding: '9px 16px',
              color: '#3b5bfd',
              borderColor: 'rgba(59, 91, 253, 0.25)',
              fontSize: '0.9rem'
            }}
          >
            <ArrowLeft size={17} />
            ย้อนกลับไปหน้าผลงาน
          </button>

          <span style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)', fontWeight: 600 }}>
            DATA SOLUTION • {project.year}
          </span>
        </div>

        {/* Masthead Block */}
        <section
          className="motion-card"
          style={{
            padding: '26px 32px',
            marginBottom: '20px',
            transform: 'none',
            borderTop: '4px solid #3b5bfd'
          }}
        >
          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#3b5bfd', marginBottom: '6px' }}>
            {project.category}
          </div>

          <h1
            style={{
              fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)',
              fontWeight: 700,
              color: 'var(--ink-primary)',
              lineHeight: 1.22,
              marginBottom: '10px'
            }}
          >
            {project.title}
          </h1>

          {project.summary && (
            <p
              style={{
                fontSize: '1rem',
                color: 'var(--ink-secondary)',
                lineHeight: 1.65,
                maxWidth: '980px',
                marginBottom: '18px'
              }}
            >
              {project.summary}
            </p>
          )}

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '12px',
              paddingTop: '16px',
              borderTop: '1px solid var(--line-soft)',
              fontSize: '0.9rem'
            }}
          >
            {metaItems.map((card, idx) => (
              <div
                key={idx}
                style={{
                  background: 'var(--bg-page)',
                  padding: '10px 14px',
                  borderRadius: '10px',
                  border: '1px solid var(--line-soft)'
                }}
              >
                <div style={{ fontSize: '0.74rem', color: 'var(--ink-secondary)', fontWeight: 600 }}>
                  {card.label}
                </div>
                <strong style={{ color: idx === metaItems.length - 1 ? '#7c4dff' : 'var(--ink-primary)' }}>
                  {card.value}
                </strong>
              </div>
            ))}
          </div>
        </section>

        {/* Balanced 2-Column Editorial Layout */}
        <div className="two-col-grid" style={{ gap: '20px', alignItems: 'stretch' }}>
          {/* Left: Narrative Blocks + Tools */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <article className="motion-card" style={{ padding: '22px 24px', transform: 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#3b5bfd', fontWeight: 700, fontSize: '0.88rem', marginBottom: '8px' }}>
                <Target size={17} />
                <span>โจทย์และปัญหา (Problem)</span>
              </div>
              <p style={{ color: 'var(--ink-primary)', lineHeight: 1.7, fontSize: '0.95rem' }}>
                {project.problem}
              </p>
            </article>

            <article className="motion-card" style={{ padding: '22px 24px', transform: 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#7c4dff', fontWeight: 700, fontSize: '0.88rem', marginBottom: '8px' }}>
                <Layers size={17} />
                <span>แนวทางการพัฒนา (Solution)</span>
              </div>
              <p style={{ color: 'var(--ink-primary)', lineHeight: 1.7, fontSize: '0.95rem' }}>
                {project.solution}
              </p>
            </article>

            <article className="motion-card" style={{ padding: '22px 24px', transform: 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#0284c7', fontWeight: 700, fontSize: '0.88rem', marginBottom: '8px' }}>
                <Sparkles size={17} />
                <span>ผลลัพธ์และประโยชน์ที่ได้รับ (Impact)</span>
              </div>
              <p style={{ color: 'var(--ink-primary)', lineHeight: 1.7, fontSize: '0.95rem' }}>
                {project.impact}
              </p>
            </article>

            <section className="motion-card" style={{ padding: '18px 24px', transform: 'none', marginTop: 'auto' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--ink-secondary)', marginBottom: '10px' }}>
                TECHNOLOGY &amp; TOOLS
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {project.tools.map((tool, i) => (
                  <span
                    key={i}
                    style={{
                      background: 'var(--bg-tint)',
                      color: '#3b5bfd',
                      padding: '5px 12px',
                      borderRadius: '8px',
                      fontSize: '0.83rem',
                      fontWeight: 600
                    }}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </section>
          </div>

          {/* Right: 16:9 Showcase Stage + Thumbnail Strip */}
          <section
            className="motion-card"
            style={{
              padding: '22px 24px',
              transform: 'none',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '14px'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#7c4dff' }}>
                ภาพประกอบระบบงาน ({images.length} รูป)
              </div>
              {hasImages && (
                <span
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: '#3b5bfd',
                    background: 'var(--bg-tint)',
                    padding: '3px 10px',
                    borderRadius: '999px'
                  }}
                >
                  {String(safeActiveIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
                </span>
              )}
            </div>

            {activeImage ? (
              <>
                <div
                  style={{
                    position: 'relative',
                    borderRadius: '14px',
                    overflow: 'hidden',
                    border: '1px solid var(--line-soft)',
                    background: '#0f172a',
                    aspectRatio: '16 / 9'
                  }}
                >
                  <img
                    src={activeImage.src}
                    alt={activeImage.caption || `${project.title} ${safeActiveIndex + 1}`}
                    onClick={() => setLightboxIndex(safeActiveIndex)}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      display: 'block',
                      cursor: 'zoom-in'
                    }}
                  />

                  {images.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={goPrevStage}
                        aria-label="ภาพก่อนหน้า"
                        style={{
                          position: 'absolute',
                          left: '10px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          width: '38px',
                          height: '38px',
                          borderRadius: '999px',
                          border: '1px solid rgba(255,255,255,0.25)',
                          background: 'rgba(15, 23, 42, 0.72)',
                          color: '#fff',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer'
                        }}
                      >
                        <ChevronLeft size={20} />
                      </button>

                      <button
                        type="button"
                        onClick={goNextStage}
                        aria-label="ภาพถัดไป"
                        style={{
                          position: 'absolute',
                          right: '10px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          width: '38px',
                          height: '38px',
                          borderRadius: '999px',
                          border: '1px solid rgba(255,255,255,0.25)',
                          background: 'rgba(15, 23, 42, 0.72)',
                          color: '#fff',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer'
                        }}
                      >
                        <ChevronRight size={20} />
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => setLightboxIndex(safeActiveIndex)}
                    style={{
                      ...BTN_FONT,
                      position: 'absolute',
                      right: '10px',
                      bottom: '10px',
                      background: 'rgba(15, 23, 42, 0.78)',
                      color: '#fff',
                      border: '1px solid rgba(255,255,255,0.2)',
                      borderRadius: '8px',
                      padding: '5px 10px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      fontSize: '0.76rem',
                      cursor: 'pointer'
                    }}
                  >
                    <Expand size={13} /> ขยายเต็มจอ
                  </button>
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '10px 14px',
                    borderRadius: '10px',
                    background: 'var(--bg-page)',
                    border: '1px solid var(--line-soft)',
                    fontSize: '0.88rem'
                  }}
                >
                  <span style={{ color: 'var(--ink-primary)', fontWeight: 600 }}>
                    {activeImage.caption || `ภาพประกอบที่ ${safeActiveIndex + 1}`}
                  </span>
                  <span style={{ color: 'var(--ink-secondary)', fontSize: '0.78rem', flexShrink: 0 }}>
                    1920×1080
                  </span>
                </div>

                {/* Thumbnail Strip (รองรับ 3–5+ ภาพ) */}
                {images.length > 1 && (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: `repeat(${Math.min(images.length, 5)}, minmax(0, 1fr))`,
                      gap: '10px'
                    }}
                  >
                    {images.map((item, idx) => {
                      const isActive = idx === safeActiveIndex;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          style={{
                            padding: 0,
                            borderRadius: '10px',
                            overflow: 'hidden',
                            border: isActive ? '2px solid #3b5bfd' : '1px solid var(--line-soft)',
                            background: '#0f172a',
                            aspectRatio: '16 / 9',
                            cursor: 'pointer',
                            opacity: isActive ? 1 : 0.68,
                            boxShadow: isActive ? '0 0 0 3px rgba(59, 91, 253, 0.16)' : 'none',
                            transition: 'opacity 0.2s ease, border-color 0.2s ease'
                          }}
                        >
                          <img
                            src={item.src}
                            alt={item.caption || `Thumbnail ${idx + 1}`}
                            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                          />
                        </button>
                      );
                    })}
                  </div>
                )}
              </>
            ) : (
              <div
                style={{
                  padding: '48px 20px',
                  borderRadius: '12px',
                  border: '1px dashed var(--line-soft)',
                  textAlign: 'center',
                  color: 'var(--ink-secondary)',
                  fontSize: '0.9rem'
                }}
              >
                ยังไม่ได้เพิ่มรูปภาพใน <code>gallery</code> ของผลงานนี้
              </div>
            )}
          </section>
        </div>

        {/* Bottom Back Bar */}
        <div style={{ marginTop: '22px', display: 'flex', justifyContent: 'flex-end' }}>
          <button
            type="button"
            onClick={onBack}
            className="btn-primary-grad"
            style={BTN_FONT}
          >
            <ArrowLeft size={17} />
            ย้อนกลับไปหน้าผลงาน
          </button>
        </div>
      </div>

      {/* Continuous Lightbox with Prev / Next */}
      {lightboxItem && (
        <div
          onClick={() => setLightboxIndex(null)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.88)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            zIndex: 300
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: '1220px', width: '100%', position: 'relative' }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '12px',
                color: '#e2e8f0',
                fontSize: '0.9rem'
              }}
            >
              <span>
                <strong>{String(lightboxIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}</strong>
                {lightboxItem.caption ? ` — ${lightboxItem.caption}` : ''}
              </span>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="ปิดหน้าต่างขยายภาพ"
                style={{
                  background: '#ffffff',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '6px',
                  cursor: 'pointer',
                  color: 'var(--ink-primary)',
                  display: 'inline-flex',
                  alignItems: 'center'
                }}
              >
                <X size={20} />
              </button>
            </div>

            <div style={{ position: 'relative' }}>
              <img
                src={lightboxItem.src}
                alt={lightboxItem.caption || project.title}
                style={{
                  width: '100%',
                  maxHeight: '78vh',
                  objectFit: 'contain',
                  borderRadius: '12px',
                  display: 'block',
                  background: '#020617'
                }}
              />

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrevLightbox}
                    aria-label="เลื่อนไปภาพก่อนหน้า"
                    style={{
                      position: 'absolute',
                      left: '14px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: '44px',
                      height: '44px',
                      borderRadius: '999px',
                      border: '1px solid rgba(255,255,255,0.28)',
                      background: 'rgba(15, 23, 42, 0.78)',
                      color: '#fff',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer'
                    }}
                  >
                    <ChevronLeft size={22} />
                  </button>

                  <button
                    type="button"
                    onClick={goNextLightbox}
                    aria-label="เลื่อนไปภาพถัดไป"
                    style={{
                      position: 'absolute',
                      right: '14px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: '44px',
                      height: '44px',
                      borderRadius: '999px',
                      border: '1px solid rgba(255,255,255,0.28)',
                      background: 'rgba(15, 23, 42, 0.78)',
                      color: '#fff',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer'
                    }}
                  >
                    <ChevronRight size={22} />
                  </button>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  gap: '8px',
                  marginTop: '14px',
                  flexWrap: 'wrap'
                }}
              >
                {images.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setLightboxIndex(idx);
                      setActiveIndex(idx);
                    }}
                    style={{
                      width: '76px',
                      aspectRatio: '16 / 9',
                      padding: 0,
                      borderRadius: '8px',
                      overflow: 'hidden',
                      border: idx === lightboxIndex ? '2px solid #38bdf8' : '1px solid rgba(255,255,255,0.25)',
                      opacity: idx === lightboxIndex ? 1 : 0.6,
                      cursor: 'pointer',
                      background: '#020617'
                    }}
                  >
                    <img
                      src={item.src}
                      alt={item.caption || `Slide ${idx + 1}`}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

export default ProjectDetailPage;