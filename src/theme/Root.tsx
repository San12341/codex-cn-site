import {useState, useEffect, useCallback} from 'react';

// 全局返回顶部按钮 - 在所有页面生效
function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, []);

  return (
    <button
      className={`back-to-top ${visible ? 'back-to-top--visible' : ''}`}
      onClick={scrollToTop}
      aria-label="返回顶部"
      title="返回顶部"
      type="button"
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M12 19V5M5 12l7-7 7 7"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

// 导航栏滚动控制器：hero 区域内 navbar 透明，滚出 hero 后过渡为不透明
function NavbarScrollSpy() {
  useEffect(() => {
    const update = () => {
      const navbar = document.querySelector('.navbar');
      if (!navbar) return;
      const hero = document.querySelector('.aurora-hero');
      // 无 hero 的页面（文档页等）始终不透明
      if (!hero) {
        navbar.classList.add('navbar--solid');
        return;
      }
      // hero 底边相对视口的位置；当 hero 底边滚到 navbar 下方时切换
      const heroRect = hero.getBoundingClientRect();
      const navbarHeight = navbar.offsetHeight || 60;
      const scrolledPastHero = heroRect.bottom <= navbarHeight;
      navbar.classList.toggle('navbar--solid', scrolledPastHero);
    };
    update();
    window.addEventListener('scroll', update, {passive: true});
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return null;
}

export default function Root({children}) {
  return (
    <>
      {children}
      <BackToTop />
      <NavbarScrollSpy />
    </>
  );
}
