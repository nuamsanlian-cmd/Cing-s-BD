import { useState, useEffect, useRef, useCallback } from 'react';

// ============================================================
// 📸 PHOTO LIST — THIS IS WHERE YOU ADD PHOTOS & MESSAGES
// ============================================================
// HOW TO ADD PHOTOS:
//   1. Put your photo files in the "public" folder (e.g., public/photo1.jpg)
//   2. Then set src to "/photo1.jpg"
//
// HOW TO ADD MESSAGES:
//   Just change the "caption" text for each photo below.
//
// You can add more photos by copying a block and increasing the id.
// ============================================================

const photos = [
  {
    id: 1,
    src: '',             // ← Put photo path here like "/photo1.jpg"
    caption: 'Photo 1 message goes here 💕',
  },
  {
    id: 2,
    src: '',             // ← Put photo path here like "/photo2.jpg"
    caption: 'Photo 2 message goes here ✨',
  },
  {
    id: 3,
    src: '',             // ← Put photo path here like "/photo3.jpg"
    caption: 'Photo 3 message goes here 🌟',
  },
  {
    id: 4,
    src: '',             // ← Put photo path here like "/photo4.jpg"
    caption: 'Photo 4 message goes here 🫶🏻',
  },
  {
    id: 5,
    src: '',             // ← Put photo path here like "/photo5.jpg"
    caption: 'Photo 5 message goes here ❤️',
  },
  {
    id: 6,
    src: '',             // ← Put photo path here like "/photo6.jpg"
    caption: 'Photo 6 message goes here 💫',
  },
];

const birthdayMessage = `Happy Birthday maw, Cing❤️

Nang tawh tuni tan ciang dong i kikholh khop theih Lungdam mahmah ei maw❤️🫶🏻

Tuni na birthday, nang' adi'n a special day ah na kiangah hong um theilo ka hih manin hong telsiam in aw, boihte🥹

Nang tawh kum tampi kithuahkhawm nuam ka hi maw, Cing🫶🏻

Na birthday ni in na lunggulh, na lunggel, na tup na sawmna khempeuh Pa Pasian in Thupha hong pia-in hong taangtungsak hen o maw🫶🏻

Ngai mahmah ing ei maw, Cing🫶🏻❤️

Once again, Happy Blessed Birthday ❤️🎊

Hong it mahmah na Nau Lian🫶🏻`;

function FloatingHearts() {
  const hearts = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 8}s`,
    duration: `${8 + Math.random() * 12}s`,
    size: `${14 + Math.random() * 20}px`,
  }));

  return (
    <div className="hearts-container">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="floating-heart"
          style={{
            left: heart.left,
            animationDelay: heart.delay,
            animationDuration: heart.duration,
            fontSize: heart.size,
          }}
        >
          {Math.random() > 0.5 ? '❤️' : '💕'}
        </div>
      ))}
    </div>
  );
}

function RosePetals() {
  const petals = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 10}s`,
    duration: `${10 + Math.random() * 15}s`,
    size: `${10 + Math.random() * 15}px`,
  }));

  return (
    <>
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="petal"
          style={{
            left: petal.left,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
            width: petal.size,
            height: petal.size,
          }}
        />
      ))}
    </>
  );
}

function Confetti({ count = 50 }: { count?: number }) {
  const colors = ['#C41E3A', '#E8A0BF', '#D4A574', '#FF6B8A', '#FFB6C1', '#FF1493', '#FFD700'];
  const pieces = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${-10 + Math.random() * 20}%`,
    color: colors[Math.floor(Math.random() * colors.length)],
    delay: `${Math.random() * 2}s`,
    rotation: `${Math.random() * 360}deg`,
    shape: Math.random() > 0.5 ? '50%' : '2px',
  }));

  return (
    <>
      {pieces.map((piece) => (
        <div
          key={piece.id}
          className="confetti-piece"
          style={{
            left: piece.left,
            top: piece.top,
            backgroundColor: piece.color,
            animationDelay: piece.delay,
            borderRadius: piece.shape,
            transform: `rotate(${piece.rotation})`,
          }}
        />
      ))}
    </>
  );
}

function PhotoCard({ photo, index }: { photo: typeof photos[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`photo-card ${isVisible ? 'visible' : ''}`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div className="photo-frame">
        {photo.src ? (
          <img src={photo.src} alt={`Our memory ${photo.id}`} loading="lazy" />
        ) : (
          <div className="photo-placeholder">
            <span className="camera-icon">📷</span>
            <span>Photo {photo.id}</span>
            <span style={{ fontSize: '0.9rem', opacity: 0.6 }}>Upload your photo</span>
          </div>
        )}
      </div>
      <div className="photo-caption">{photo.caption}</div>
    </div>
  );
}

export function App() {
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [letterRising, setLetterRising] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleEnvelopeClick = useCallback(() => {
    if (envelopeOpen) return;

    setEnvelopeOpen(true);

    setTimeout(() => {
      setLetterRising(true);
    }, 600);

    setTimeout(() => {
      setShowMessage(true);
      setShowConfetti(true);
    }, 1200);

    setTimeout(() => {
      setShowConfetti(false);
    }, 4500);
  }, [envelopeOpen]);

  const handleCloseMessage = useCallback(() => {
    setShowMessage(false);
    setTimeout(() => {
      setShowContent(true);
    }, 500);
  }, []);

  // Calculate days together from July 8, 2025
  const startDate = new Date('2025-07-08');
  const today = new Date();
  const diffTime = Math.abs(today.getTime() - startDate.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  const daysCount = diffDays > 0 && today >= startDate ? diffDays : 225;

  return (
    <>
      <FloatingHearts />
      <RosePetals />

      {showConfetti && <Confetti count={60} />}

      {/* ===== ENVELOPE SCENE ===== */}
      {!showContent && (
        <div className="envelope-scene">
          {/* Title above envelope */}
          <div style={{ marginBottom: '40px', textAlign: 'center' }}>
            <h1
              className="envelope-title"
              style={{
                fontSize: 'clamp(1.8rem, 5vw, 3rem)',
                color: '#E8A0BF',
                textShadow: '0 0 40px rgba(196, 30, 58, 0.3)',
                marginBottom: '10px',
                animation: 'fadeInUp 1s ease both',
              }}
            >
              A Special Letter for You
            </h1>
            <p
              className="envelope-subtitle"
              style={{
                fontSize: '0.95rem',
                color: '#D4A574',
                animation: 'fadeInUp 1s ease 0.3s both',
              }}
            >
              ✦ Happy Birthday, Cing ✦
            </p>
          </div>

          {/* Envelope */}
          <div className="envelope-wrapper" onClick={handleEnvelopeClick}>
            <div className="envelope">
              {/* Letter inside */}
              <div className={`letter ${letterRising ? 'rising' : ''}`}>
                <div className="letter-text">
                  Happy Birthday
                  <br />
                  my Baby Girl 💕
                </div>
              </div>

              {/* Envelope body */}
              <div className="envelope-body">
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '50%',
                    clipPath: 'polygon(0 100%, 50% 20%, 100% 100%)',
                    background: 'linear-gradient(to top, rgba(180, 100, 110, 0.4), rgba(196, 136, 144, 0.2))',
                    zIndex: 1,
                  }}
                />
              </div>

              {/* Flap */}
              <div className={`envelope-flap ${envelopeOpen ? 'open' : ''}`} />

              {/* Heart seal */}
              <div className={`envelope-heart-seal ${envelopeOpen ? 'hidden' : ''}`}>
                💌
              </div>
            </div>
          </div>

          {/* Click prompt */}
          {!envelopeOpen && (
            <div className="click-prompt">
              <p>✨ Tap the envelope to open ✨</p>
            </div>
          )}
        </div>
      )}

      {/* ===== MESSAGE OVERLAY ===== */}
      <div className={`message-overlay ${showMessage ? 'visible' : ''}`}>
        <div className="message-card">
          <button className="close-btn" onClick={handleCloseMessage}>
            ✕
          </button>
          <div className="msg-text">{birthdayMessage}</div>
          <div className="scroll-hint">↓ Close to see more ↓</div>
        </div>
      </div>

      {/* ===== MAIN CONTENT (after envelope) ===== */}
      <div className={`content-section ${showContent ? 'visible' : ''}`}>
        {showContent && (
          <>
            {/* Header */}
            <div className="birthday-header">
              <h1>Happy Birthday, Cing 🎂</h1>
              <p className="subtitle">✦ A celebration of love ✦</p>
              <div className="divider" />
            </div>

            {/* Days Counter */}
            <div className="days-counter">
              <div className="number">{daysCount}</div>
              <div className="label">days of loving you 💕</div>
              <div className="date">Since July 8, 2025</div>
            </div>

            <div className="divider" />

            {/* Photo Gallery */}
            <div className="gallery-section">
              <h2 className="gallery-title">Our Beautiful Memories 📸</h2>
              {photos.map((photo, index) => (
                <PhotoCard key={photo.id} photo={photo} index={index} />
              ))}
            </div>

            <div className="divider" />

            {/* Final Section */}
            <div className="final-section">
              <h2>Forever & Always, Boihte 💕</h2>
              <p>You are my greatest blessing</p>
              <div className="final-hearts">❤️ 🫶🏻 ❤️</div>
              <div className="final-sign">
                <p className="with-love">With all my love,</p>
                <p className="name">Na Nau Lian 🫶🏻</p>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}
