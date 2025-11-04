// 네비게이션 햄버거 메뉴
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // 햄버거 애니메이션
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = navMenu.classList.contains('active') 
        ? 'rotate(45deg) translate(5px, 5px)' 
        : 'none';
    spans[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
    spans[2].style.transform = navMenu.classList.contains('active') 
        ? 'rotate(-45deg) translate(7px, -6px)' 
        : 'none';
});

// 네비게이션 링크 클릭 시 메뉴 닫기
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// 스크롤 시 네비게이션 배경 변경 (테마 대응)
const applyNavbarBg = () => {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const scrolled = window.scrollY > 100;
    if (isLight) {
        navbar.style.background = scrolled ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 0.85)';
    } else {
        navbar.style.background = scrolled ? 'rgba(15, 23, 42, 0.95)' : 'rgba(15, 23, 42, 0.8)';
    }
};

window.addEventListener('scroll', applyNavbarBg);

// 스크롤 애니메이션
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// 애니메이션 적용할 요소들
const animateElements = document.querySelectorAll(
    '.skill-category, .project-card, .about-content, .contact-content'
);

animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// 스킬 바 애니메이션
const skillBars = document.querySelectorAll('.skill-progress');
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const width = entry.target.style.width;
            entry.target.style.width = '0';
            setTimeout(() => {
                entry.target.style.width = width;
            }, 100);
            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

skillBars.forEach(bar => {
    bar.style.transition = 'width 1.5s ease';
    skillObserver.observe(bar);
});

// 폼 제출 처리
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // 폼 데이터 수집
        const formData = new FormData(contactForm);
        
        // 여기에 실제 폼 제출 로직을 추가할 수 있습니다
        // 예: fetch API를 사용한 서버 전송
        
        // 성공 메시지 표시
        alert('메시지가 성공적으로 전송되었습니다!');
        contactForm.reset();
    });
}

// 부드러운 스크롤
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// 타이핑 효과 (선택사항)
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
    const text = heroTitle.innerHTML;
    heroTitle.innerHTML = '';
    let i = 0;
    
    function typeWriter() {
        if (i < text.length) {
            heroTitle.innerHTML += text.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    }
    
    // 페이지 로드 후 타이핑 효과 시작
    setTimeout(typeWriter, 500);
}

// 프로젝트 카드에 그라데이션 효과
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach((card, index) => {
    const gradients = [
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        'linear-gradient(135deg, #30cfd0 0%, #330867 100%)'
    ];
    
    const projectImage = card.querySelector('.project-image');
    if (projectImage) {
        projectImage.style.background = gradients[index % gradients.length];
    }
});

// 마우스 따라다니는 효과 (선택사항)
document.addEventListener('mousemove', (e) => {
    const cursor = document.createElement('div');
    cursor.className = 'cursor-effect';
    cursor.style.left = e.pageX + 'px';
    cursor.style.top = e.pageY + 'px';
    document.body.appendChild(cursor);
    
    setTimeout(() => {
        cursor.remove();
    }, 1000);
});

// 현재 섹션 하이라이트
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${current}`) {
            item.classList.add('active');
        }
    });
});

// 페이지 로드 애니메이션
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s';
        document.body.style.opacity = '1';
        applyNavbarBg();
    }, 100);
});

// 스크롤 진행 바 (선택사항)
const createProgressBar = () => {
    const progressBar = document.createElement('div');
    progressBar.style.position = 'fixed';
    progressBar.style.top = '0';
    progressBar.style.left = '0';
    progressBar.style.width = '0%';
    progressBar.style.height = '3px';
    progressBar.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    progressBar.style.zIndex = '10000';
    progressBar.style.transition = 'width 0.1s';
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
};

createProgressBar();

// 테마 토글 및 저장
const THEME_KEY = 'theme';

const updateThemeMeta = (theme) => {
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) return;
    if (theme === 'light') {
        meta.setAttribute('content', '#ffffff');
    } else {
        meta.setAttribute('content', '#0f172a');
    }
};

const updateToggleIcon = (theme) => {
    const btn = document.getElementById('theme-toggle-btn');
    if (!btn) return;
    btn.innerHTML = theme === 'light' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    btn.setAttribute('aria-label', theme === 'light' ? '라이트 모드' : '다크 모드');
};

const setTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    updateThemeMeta(theme);
    applyNavbarBg();
    updateToggleIcon(theme);
};

const getPreferredTheme = () => {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) return 'light';
    return 'dark';
};

const createDarkModeToggle = () => {
    if (document.getElementById('theme-toggle-btn')) return;
    const toggle = document.createElement('button');
    toggle.id = 'theme-toggle-btn';
    toggle.style.position = 'fixed';
    toggle.style.bottom = '30px';
    toggle.style.right = '30px';
    toggle.style.width = '50px';
    toggle.style.height = '50px';
    toggle.style.borderRadius = '50%';
    toggle.style.border = 'none';
    toggle.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    toggle.style.color = 'white';
    toggle.style.cursor = 'pointer';
    toggle.style.fontSize = '1.5rem';
    toggle.style.zIndex = '1000';
    toggle.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.3)';
    toggle.style.transition = 'transform 0.3s';

    toggle.addEventListener('mouseenter', () => {
        toggle.style.transform = 'scale(1.1)';
    });

    toggle.addEventListener('mouseleave', () => {
        toggle.style.transform = 'scale(1)';
    });

    toggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        const next = current === 'dark' ? 'light' : 'dark';
        setTheme(next);
    });

    document.body.appendChild(toggle);
    updateToggleIcon(document.documentElement.getAttribute('data-theme') || 'dark');
};

// 초기 테마 세팅 및 토글 생성
setTheme(getPreferredTheme());
createDarkModeToggle();

console.log('🚀 포트폴리오 사이트가 로드되었습니다!');

