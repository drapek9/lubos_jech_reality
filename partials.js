/**
 * Shared header & footer for all pages
 */
(function (global) {
  'use strict';

  var NAV = [
    { id: 'home', href: 'index.html', label: 'Domů' },
    { id: 'nabidka', href: 'nabidka.html', label: 'Nabídka' },
    { id: 'o-mne', href: 'o-mne.html', label: 'O mně' },
    { id: 'sluzby', href: 'sluzby.html', label: 'Služby' },
    { id: 'reference', href: 'reference.html', label: 'Reference' },
    { id: 'kontakt', href: 'kontakt.html', label: 'Kontakt' }
  ];

  function navLinks(activePage) {
    return NAV.map(function (item) {
      var active = item.id === activePage ? ' active' : '';
      return '<li><a href="' + item.href + '" class="nav__link' + active + '"' +
        (active ? ' aria-current="page"' : '') + '>' + item.label + '</a></li>';
    }).join('');
  }

  function header(activePage) {
    return '<header class="header" id="header">' +
      '<div class="container header__inner">' +
        '<a href="index.html" class="header__logo" aria-label="Luboš Jech - domovská stránka">' +
          '<img src="images/logo_lj.png" alt="" class="header__logo-img" width="67" height="67">' +
          '<span class="header__logo-text">' +
            '<span class="header__logo-line"><span class="header__logo-accent">Makléř</span>, který</span>' +
            '<span class="header__logo-line">pomáhá prodat.</span>' +
          '</span>' +
        '</a>' +
        '<nav class="nav" id="nav" aria-label="Hlavní navigace">' +
          '<ul class="nav__list">' + navLinks(activePage) + '</ul>' +
        '</nav>' +
        '<div class="header__actions">' +
          '<a href="tel:+420774041005" class="header__phone" aria-label="Zavolat na +420 774 041 005">' +
            '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>' +
            '<span>774 041 005</span>' +
          '</a>' +
          '<a href="odhad.html" class="btn btn--accent btn--sm">Odhad zdarma</a>' +
          '<button class="header__burger" id="burger" aria-label="Otevřít menu" aria-expanded="false" aria-controls="nav">' +
            '<span></span><span></span><span></span>' +
          '</button>' +
        '</div>' +
      '</div>' +
    '</header>';
  }

  function footer() {
    return '<footer class="footer" id="footer">' +
      '<div class="container">' +
        '<div class="footer__grid">' +
          '<div class="footer__brand">' +
            '<a href="index.html" class="footer__logo">' +
              '<span class="footer__logo-name">Luboš Jech</span>' +
              '<span class="footer__logo-sub">Realitní makléř · H&amp;V Reality</span>' +
            '</a>' +
            '<p class="footer__desc">Certifikovaný realitní makléř specializující se na prodej a pronájem nemovitostí na Vysočině a okolí.</p>' +
            '<div class="footer__social">' +
              '<a href="https://www.facebook.com/lubosjech" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></a>' +
              '<a href="https://www.instagram.com/lubosjech" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg></a>' +
              '<a href="https://www.youtube.com/@lubosjech" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg></a>' +
              '<a href="https://www.linkedin.com/in/lubosjech" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.062 2.062 0 0 1 2.063-2.063 2.062 2.062 0 0 1 2.063 2.063 2.062 2.062 0 0 1-2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg></a>' +
            '</div>' +
          '</div>' +
          '<div class="footer__col">' +
            '<h3 class="footer__heading">Kontakt</h3>' +
            '<ul class="footer__links">' +
              '<li><a href="tel:+420774041005">+420 774 041 005</a></li>' +
              '<li><a href="mailto:jech@hvreality.cz">jech@hvreality.cz</a></li>' +
              '<li>17. listopadu 5904/1<br>586 01 Jihlava</li>' +
            '</ul>' +
          '</div>' +
          '<div class="footer__col">' +
            '<h3 class="footer__heading">Stránky</h3>' +
            '<ul class="footer__links">' +
              '<li><a href="nabidka.html">Nabídka nemovitostí</a></li>' +
              '<li><a href="o-mne.html">O mně</a></li>' +
              '<li><a href="sluzby.html">Služby</a></li>' +
              '<li><a href="reference.html">Reference</a></li>' +
              '<li><a href="kontakt.html">Kontakt</a></li>' +
            '</ul>' +
          '</div>' +
          '<div class="footer__col">' +
            '<h3 class="footer__heading">Partner</h3>' +
            '<a href="https://hvreality.cz/" target="_blank" rel="noopener noreferrer" class="footer__partner">' +
              '<img src="images/logo_kancelar.png" alt="H&amp;V Reality" class="footer__partner-img" width="180" height="50" loading="lazy">' +
            '</a>' +
          '</div>' +
        '</div>' +
        '<div class="footer__bottom">' +
          '<p>&copy; 2026 Luboš Jech - Realitní makléř H&amp;V Reality. Všechna práva vyhrazena.</p>' +
          '<p class="footer__credit">Web vytvořil <a href="https://simondrapal.cz/" target="_blank" rel="noopener noreferrer" class="footer__credit-link">Šimon Drápal</a></p>' +
        '</div>' +
      '</div>' +
    '</footer>';
  }

  function inject(activePage) {
    var headerSlot = document.getElementById('site-header');
    var footerSlot = document.getElementById('site-footer');
    if (headerSlot) headerSlot.innerHTML = header(activePage);
    if (footerSlot) footerSlot.innerHTML = footer();
  }

  global.SitePartials = { inject: inject };
})(window);
