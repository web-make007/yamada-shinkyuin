// 山田鍼灸院 - 共通ヘッダー/フッター/スクロール処理
(function() {
  const clinic = {"officialName":"山田鍼灸院","englishName":"YAMADA SHINKYUIN","clinicTag":"世田谷エリアの鍼灸中心型治療院｜上町駅から徒歩約3分の掲載あり","hoursShort":"営業時間は公開情報をご確認ください","phone":"電話番号確認中","telHref":"#","heroTitle":"西洋医学と東洋医学の両面から、<br>慢性的な不調をていねいに整える。","summary":"鍼灸を中心に、西洋医学と東洋医学の視点をあわせて体調を整えたい方に向いた院です。","hoursDetail":"関連表記や掲載住所が複数確認されたため、最新の案内は来院前に確認するのがおすすめです。","footerAddress":"東京都世田谷区用賀4-12-6 ソアラ日康102 / 東京都世田谷区世田谷1-44-7 グランデュオ世田谷3-101<br>営業時間は公開情報をご確認ください<br>休診: 公開情報から明確確認できず","menuList":["鍼灸治療","体質バランスの確認","接骨関連の相談","継続ケア"],"symptomList":["慢性的な疲れ","冷え・巡りの悩み","首肩や腰のこわばり","体質面の相談"]};
  function buildHeader(active) {
    const navItems = [
      { href: 'index.html', label: 'ホーム', key: 'home' },
      { href: 'about.html', label: '当院の特徴', key: 'about' },
      { href: 'menu.html', label: '施術メニュー', key: 'menu' },
      { href: 'symptoms.html', label: '症状・お悩み', key: 'symptoms' },
      { href: 'access.html', label: '院情報・アクセス', key: 'access' },
      { href: 'blog.html', label: 'ブログ', key: 'blog' }
    ];
    const navHTML = navItems.map((i) => `<li><a href="${i.href}" class="${i.key === active ? 'active' : ''}">${i.label}</a></li>`).join('');
    return `
      <header class="site-header">
        <div class="header-top">
          <div class="container">
            <span class="clinic-tag">${clinic.clinicTag}</span>
            <div class="header-info">
              <span>${clinic.hoursShort}</span>
              <a class="tel-link" href="${clinic.telHref}">${clinic.phone}</a>
            </div>
          </div>
        </div>
        <div class="header-main">
          <a href="index.html" class="logo">
            <span class="logo-mark leaf-sway">
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                <path d="M6 30c0-12 9-21 24-24-3 15-12 24-24 24z" fill="#7ba556"/>
                <path d="M6 30c6-6 12-10 21-18" stroke="#426828" stroke-width="1.2" stroke-linecap="round"/>
              </svg>
            </span>
            <span>${clinic.officialName}<span class="logo-sub">${clinic.englishName}</span></span>
          </a>
          <nav><ul class="nav-main">${navHTML}</ul></nav>
          <a href="#reserve" class="btn-reserve-header">WEB予約</a>
          <button class="menu-toggle" aria-label="メニューを開く" id="menuToggle"><span></span><span></span><span></span></button>
        </div>
      </header>
      <div class="mobile-drawer" id="mobileDrawer">
        <div class="mobile-drawer-panel">
          <button class="mobile-drawer-close" id="drawerClose" aria-label="閉じる">×</button>
          <ul>${navItems.map((i) => `<li><a href="${i.href}">${i.label}</a></li>`).join('')}</ul>
          <div class="mobile-drawer-cta">
            <a href="#reserve" class="btn btn-accent">WEB予約</a>
            <a href="${clinic.telHref}" class="btn btn-outline">${clinic.phone}</a>
          </div>
        </div>
      </div>`;
  }
  function buildFooterCTA() {
    return `<section class="footer-cta" id="reserve"><div class="container footer-cta-grid"><div><h2>${clinic.heroTitle}</h2><p>${clinic.summary}</p></div><div class="footer-cta-buttons"><div class="footer-cta-tel"><div><div class="num">${clinic.phone}</div><div class="hours">${clinic.hoursDetail}</div></div></div><a href="#" class="btn btn-accent btn-block btn-lg">WEBで確認する <span style="font-size:11px;font-weight:400;opacity:0.85;">(最新情報案内)</span></a></div></div></section>`;
  }
  function buildFooter() {
    return `<footer class="site-footer"><div class="container"><div class="footer-grid"><div class="footer-brand"><a href="index.html" class="logo"><span class="logo-mark"><svg width="36" height="36" viewBox="0 0 36 36" fill="none"><path d="M6 30c0-12 9-21 24-24-3 15-12 24-24 24z" fill="#7ba556"/><path d="M6 30c6-6 12-10 21-18" stroke="#426828" stroke-width="1.2" stroke-linecap="round"/></svg></span><span>${clinic.officialName}<span class="logo-sub">${clinic.englishName}</span></span></a><p class="footer-address">${clinic.footerAddress}</p><a href="access.html" class="footer-tour-btn">院情報・アクセスを見る ›</a></div><div class="footer-col"><h5>施術メニュー</h5><ul>${clinic.menuList.map((label) => `<li><a href="menu.html">${label}</a></li>`).join('')}</ul></div><div class="footer-col"><h5>症状・お悩み</h5><ul>${clinic.symptomList.map((label) => `<li><a href="symptoms.html">${label}</a></li>`).join('')}</ul></div><div class="footer-col"><h5>ご利用案内</h5><ul><li><a href="price.html">料金・初めての方</a></li><li><a href="access.html">アクセス</a></li><li><a href="voice.html">ご相談イメージ</a></li><li><a href="blog.html">ブログ</a></li></ul></div></div><div class="footer-clinic-name">${clinic.officialName}</div><div class="footer-copyright">© 2026 ${clinic.englishName}. All Rights Reserved.</div></div></footer><div class="float-reserve" id="floatReserve"><a class="web" href="#">情報確認</a><a class="tel" href="${clinic.telHref}">電話</a></div>`;
  }
  window.IchiharaSite = {
    renderHeader(active) {
      const slot = document.getElementById('site-header');
      if (slot) slot.outerHTML = buildHeader(active);
      this.bindMobileMenu();
    },
    renderFooter() {
      const slot = document.getElementById('site-footer');
      if (slot) slot.outerHTML = buildFooterCTA() + buildFooter();
      this.bindFloatReserve();
    },
    bindMobileMenu() {
      const t = document.getElementById('menuToggle');
      const d = document.getElementById('mobileDrawer');
      const c = document.getElementById('drawerClose');
      if (!t || !d) return;
      t.addEventListener('click', () => {
        d.classList.add('is-open');
        t.classList.add('is-open');
      });
      const close = () => {
        d.classList.remove('is-open');
        t.classList.remove('is-open');
      };
      if (c) c.addEventListener('click', close);
      d.addEventListener('click', (e) => {
        if (e.target === d) close();
      });
    },
    bindFloatReserve() {
      const fr = document.getElementById('floatReserve');
      if (!fr) return;
      const onScroll = () => {
        if (window.scrollY > 480) fr.classList.add('is-visible');
        else fr.classList.remove('is-visible');
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    },
    initReveal() {
      const els = document.querySelectorAll('.reveal');
      if (!('IntersectionObserver' in window)) {
        els.forEach((el) => el.classList.add('is-visible'));
        return;
      }
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        });
      }, { rootMargin: '0px 0px -60px 0px' });
      els.forEach((el) => io.observe(el));
    },
    init(activeKey) {
      this.renderHeader(activeKey);
      this.renderFooter();
      this.initReveal();
    }
  };
})();
