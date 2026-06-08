import React, { useState, useEffect } from 'react';
import './App.css'; // นำเข้าไฟล์ CSS

export default function App() {
  // --- การจัดการสถานะ (State) ด้วย React Hooks ---
  const [currentScreen, setCurrentScreen] = useState('login'); // เลือกหน้า
  const [animationDirection, setAnimationDirection] = useState('fadeUp'); // อนิเมชันเปลี่ยนหน้า

  // จัดการการดูรหัสผ่าน
  const [showLoginPass, setShowLoginPass] = useState(false);
  const [showRegPass1, setShowRegPass1] = useState(false);
  const [showRegPass2, setShowRegPass2] = useState(false);

  // จัดการค่ารหัสผ่านหน้า Register เพื่อเอามาเปรียบเทียบ
  const [regPass1, setRegPass1] = useState('');
  const [regPass2, setRegPass2] = useState('');

  // เพิ่ม Tailwind ผ่าน script ชั่วคราวเพื่อให้หน้าตาเหมือนเดิม
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://cdn.tailwindcss.com";
    document.head.appendChild(script);
  }, []);

  // ฟังก์ชันเปลี่ยนหน้า
  const goTo = (screen, direction) => {
    setAnimationDirection(direction === 'right' ? 'slideInRight' : 'slideInLeft');
    setCurrentScreen(screen);
  };

  // เช็คว่ารหัสผ่านหน้า Register ตรงกันไหม
  const getPasswordStatus = () => {
    if (!regPass2) return { msg: '', className: 'pill-input', color: '' };
    if (regPass1 === regPass2) {
      return { msg: '✓ รหัสผ่านตรงกัน', className: 'pill-input success', color: '#16a34a' };
    }
    return { msg: '✗ รหัสผ่านไม่ตรงกัน', className: 'pill-input error', color: '#dc2626' };
  };

  const passStatus = getPasswordStatus();

  // --- ส่วนโครงสร้าง UI (JSX) ---
  return (
    <>
      {/* ══════ LOGIN SCREEN ══════ */}
      {currentScreen === 'login' && (
        <div 
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', animation: `${animationDirection} 0.38s cubic-bezier(0.22,1,0.36,1) both` }}
        >
          <div className="card">
            <div style={{ height: '96px', marginBottom: '28px' }}></div>

            {/* Graffiti title */}
            <div className="flex flex-col items-center mb-6" style={{ lineHeight: 1.05 }}>
              <div className="font-graffiti font-black tracking-tight" style={{ fontSize: '48px' }}>
                <span className="text-blue-600 text-stroke-blue">KOS</span>
                <span className="text-orange-500 text-stroke-orange">EN</span>
              </div>
              <div className="font-graffiti font-black tracking-tight" style={{ fontSize: '40px' }}>
                <span className="text-orange-500 text-stroke-orange">KMI</span>
                <span className="text-blue-600 text-stroke-blue">TL</span>
              </div>
              <div className="font-graffiti font-black text-gray-900 tracking-widest mt-1" style={{ fontSize: '22px' }}>แอพ</div>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mb-6">
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#fb923c' }}></div>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#93c5fd', marginTop: '1px' }}></div>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#fb923c' }}></div>
            </div>

            {/* Gmail */}
            <div className="relative mb-3">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#fb923c' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
              </span>
              <input type="email" placeholder="Gmail" className="pill-input" style={{ paddingLeft: '42px' }} />
            </div>

            {/* Password */}
            <div className="relative mb-1">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#fb923c' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
              </span>
              <input 
                type={showLoginPass ? 'text' : 'password'} 
                placeholder="รหัสผ่าน" 
                className="pill-input" 
                style={{ paddingLeft: '42px', paddingRight: '46px' }} 
              />
              <button type="button" onClick={() => setShowLoginPass(!showLoginPass)} className="icon-btn absolute right-4 top-1/2 -translate-y-1/2">
                {showLoginPass ? (
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                )}
              </button>
            </div>

            <div style={{ textAlign: 'right', marginBottom: '20px', paddingRight: '8px' }}>
              <a href="#" style={{ color: '#2563eb', fontSize: '13px', fontWeight: '600', textDecoration: 'none' }}>ลืมรหัสผ่าน?</a>
            </div>

            <button className="btn-blue" style={{ marginBottom: '12px' }}>LOGIN</button>
            <button className="btn-ghost" onClick={() => goTo('register', 'right')}>REGISTER</button>

            {/* ทะเลคลื่นด้านล่าง */}
            <div className="wave-container">
              <svg viewBox="0 0 360 56" preserveAspectRatio="none" width="100%" height="56" xmlns="http://www.w3.org/2000/svg">
                <path d="M0,30 Q45,10 90,24 Q135,38 180,24 Q225,10 270,24 Q315,38 360,24 L360,56 L0,56 Z" fill="#f97316" opacity="0.85" />
                <path d="M0,38 Q45,18 90,32 Q135,46 180,32 Q225,18 270,32 Q315,46 360,32 L360,56 L0,56 Z" fill="#2563eb" opacity="0.9" />
              </svg>
            </div>
          </div>
        </div>
      )}

      {/* ══════ REGISTER SCREEN ══════ */}
      {currentScreen === 'register' && (
        <div 
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', animation: `${animationDirection} 0.38s cubic-bezier(0.22,1,0.36,1) both` }}
        >
          <div className="card">
            <div style={{ height: '96px', marginBottom: '24px' }}></div>
            <h1 className="font-graffiti font-black text-gray-900 text-center mb-1" style={{ fontSize: '36px' }}>Register</h1>
            <p style={{ color: '#fdba74', fontSize: '13px', textAlign: 'center', marginBottom: '20px' }}>Please register to login</p>

            <div className="flex flex-col gap-3">
              {/* Name */}
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#fb923c' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" /></svg>
                </span>
                <input type="text" placeholder="Name" className="pill-input" style={{ paddingLeft: '42px' }} />
              </div>

              {/* Email */}
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#fb923c' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
                </span>
                <input type="email" placeholder="Email (Gmail)" className="pill-input" style={{ paddingLeft: '42px' }} />
              </div>

              {/* Password 1 */}
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#fb923c' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                </span>
                <input 
                  type={showRegPass1 ? 'text' : 'password'} 
                  placeholder="รหัสผ่าน" 
                  className="pill-input" 
                  style={{ paddingLeft: '42px', paddingRight: '46px' }} 
                  value={regPass1}
                  onChange={(e) => setRegPass1(e.target.value)}
                />
                <button type="button" onClick={() => setShowRegPass1(!showRegPass1)} className="icon-btn absolute right-4 top-1/2 -translate-y-1/2">
                   {showRegPass1 ? (
                    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  )}
                </button>
              </div>

              {/* Password 2 */}
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#fb923c' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                </span>
                <input 
                  type={showRegPass2 ? 'text' : 'password'} 
                  placeholder="ยืนยันรหัสผ่าน" 
                  className={passStatus.className} 
                  style={{ paddingLeft: '42px', paddingRight: '46px' }} 
                  value={regPass2}
                  onChange={(e) => setRegPass2(e.target.value)}
                />
                <button type="button" onClick={() => setShowRegPass2(!showRegPass2)} className="icon-btn absolute right-4 top-1/2 -translate-y-1/2">
                  {showRegPass2 ? (
                    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  )}
                </button>
              </div>
              <p style={{ fontSize: '12px', paddingLeft: '16px', marginTop: '-4px', minHeight: '16px', fontWeight: '600', color: passStatus.color }}>
                {passStatus.msg}
              </p>
            </div>

            <button className="btn-orange" style={{ marginBottom: '12px' }}>CONFIRM</button>
            <button className="btn-ghost-blue" onClick={() => goTo('login', 'left')}>← BACK TO LOGIN</button>

            <div className="wave-container">
              <svg viewBox="0 0 360 56" preserveAspectRatio="none" width="100%" height="56" xmlns="http://www.w3.org/2000/svg">
                <path d="M0,30 Q45,10 90,24 Q135,38 180,24 Q225,10 270,24 Q315,38 360,24 L360,56 L0,56 Z" fill="#f97316" opacity="0.85" />
                <path d="M0,38 Q45,18 90,32 Q135,46 180,32 Q225,18 270,32 Q315,46 360,32 L360,56 L0,56 Z" fill="#2563eb" opacity="0.9" />
              </svg>
            </div>
          </div>
        </div>
      )}
    </>
  );
}