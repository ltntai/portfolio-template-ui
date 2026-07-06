import { useEffect } from 'react';
import profileImg from './assets/profile.png';
import './App.css';

// ---- Icons (ultra-light, precise lines) ----
const GithubIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);
const ChatIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);
const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-10 5L2 7" />
  </svg>
);
const PhoneIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);
const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);
const FacebookIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);
const SendIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
);
const TikTokIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 3v11.2a4.2 4.2 0 1 1-4.2-4.2" />
    <path d="M14 5.8c1.2 2.4 3.2 3.8 6 4" />
  </svg>
);

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('reveal--visible', entry.isIntersecting);
        });
      },
      { threshold: 0.16, rootMargin: '0px 0px -60px 0px' }
    );

    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach((el) => observer.observe(el));

    const blockDefault = (event: Event) => event.preventDefault();
    const blockKeys = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      const blocked =
        event.key === 'F12' ||
        (event.ctrlKey && event.shiftKey && ['i', 'j', 'c'].includes(key)) ||
        (event.ctrlKey && ['u', 's', 'p'].includes(key));

      if (blocked) {
        event.preventDefault();
        event.stopPropagation();
      }
    };

    document.addEventListener('contextmenu', blockDefault);
    document.addEventListener('copy', blockDefault);
    document.addEventListener('cut', blockDefault);
    document.addEventListener('keydown', blockKeys);

    return () => {
      observer.disconnect();
      document.removeEventListener('contextmenu', blockDefault);
      document.removeEventListener('copy', blockDefault);
      document.removeEventListener('cut', blockDefault);
      document.removeEventListener('keydown', blockKeys);
    };
  }, []);

  return (
    <>
      <div className="shell">
        <section className="hero">
          <div>
            <div className="hero-avatar-ring">
              <img className="hero-avatar" src={profileImg} alt="Lê Tấn Tài" />
            </div>
            <h1 className="hero-name">
              Lê <span className="accent-yellow">Tấn</span> <span className="accent-red">Tài</span>
            </h1>


            <div className="hero-cta">
              <a className="btn btn-yellow" href="mailto:letantai.220807@gmail.com">
                <MailIcon /> Email Me
              </a>
              <a className="btn btn-red" href="tel:0787867993">
                <PhoneIcon /> 0787867993
              </a>
            </div>
          </div>
        </section>

        <section className="section reveal">
          <div className="section-header">
            <h2 className="section-title">Sản phẩm đã deploy</h2>
            <p className="section-subtitle">Các dự án thực tế đang phục vụ người dùng</p>
          </div>

          <div className="products-grid">
            {/* Veryna Card */}
            <a className="product-card veryna reveal reveal-delay-1" href="https://veryna.xyz/" target="_blank" rel="noopener noreferrer">
              <div className="product-content">
                <h3 className="product-name">Veryna</h3>
                <p className="product-tagline">Thuê số điện thoại ảo & Mail tạm thời</p>
                <p className="product-desc">
                  Dịch vụ nhận OTP nhanh chóng, bảo vệ quyền riêng tư. 
                  Hỗ trợ 40+ nền tảng, nạp tiền tự động qua VietQR.
                </p>
                <div className="product-features">
                  <span className="feature">40+ Dịch vụ</span>
                  <span className="feature">Nạp VietQR</span>
                  <span className="feature">OTP Tự động</span>
                </div>
              </div>
              <div className="product-footer">
                <span className="product-url">veryna.xyz</span>
                <span className="product-cta">Truy cập <ArrowIcon /></span>
              </div>
            </a>

            {/* Vestalk Card */}
            <a className="product-card vestalk reveal reveal-delay-2" href="https://vestalk.me/" target="_blank" rel="noopener noreferrer">
              <div className="product-content">
                <h3 className="product-name">Vestalk</h3>
                <p className="product-tagline">Trò chuyện ẩn danh ngẫu nhiên</p>
                <p className="product-desc">
                  Kết nối với người lạ qua tin nhắn & video call. 
                  Lọc theo quốc gia, giới tính — hoàn toàn miễn phí.
                </p>
                <div className="product-features">
                  <span className="feature">Video Call</span>
                  <span className="feature">Lọc Quốc gia</span>
                  <span className="feature">Miễn phí</span>
                </div>
              </div>
              <div className="product-footer">
                <span className="product-url">vestalk.me</span>
                <span className="product-cta">Truy cập <ArrowIcon /></span>
              </div>
            </a>
          </div>

          {/* GitHub Link */}
          <a className="github-link reveal reveal-delay-3" href="https://github.com/ltntai" target="_blank" rel="noopener noreferrer">
            <div className="github-content">
              <div className="github-icon"><GithubIcon /></div>
              <div>
                <div className="github-title">Xem thêm trên GitHub</div>
                <div className="github-desc">Toàn bộ source code & experiments</div>
              </div>
            </div>
            <ArrowIcon />
          </a>
        </section>

        <div className="divider" />

        <section className="connect reveal">
          <div className="connect-links">
            <a className="btn btn-ghost" href="https://www.facebook.com/tantai.220807" target="_blank" rel="noopener noreferrer">
              <FacebookIcon /> Facebook
            </a>
            <a className="btn btn-ghost" href="https://www.tiktok.com/@_le.tantai" target="_blank" rel="noopener noreferrer">
              <TikTokIcon /> TikTok
            </a>
            <a className="btn btn-ghost" href="https://zalo.me/0787867993" target="_blank" rel="noopener noreferrer">
              <ChatIcon /> Zalo
            </a>
            <a className="btn btn-ghost" href="https://t.me/0787867993" target="_blank" rel="noopener noreferrer">
              <SendIcon /> Telegram
            </a>
          </div>
        </section>


      </div>
    </>
  );
}

export default App;
