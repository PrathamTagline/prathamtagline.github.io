/* 바이올리니스트 김미리 — 연구 아카이브 (site.js)
   - 표 가로 스크롤 안내
   - 목차 현재 위치 표시 (scrollspy)
   - 인용 복사 / PDF로 인쇄
   - 모바일 목차를 닫을 때 링크 클릭 시 자동 닫힘
*/
(function () {
  'use strict';

  /* 1. 가로 스크롤이 필요한 표에만 안내 문구와 가장자리 페이드를 보여 준다 */
  function updateTable(el) {
    var block = el.closest('.table-block');
    if (!block) return;
    var scrollable = el.scrollWidth - el.clientWidth > 2;
    block.classList.toggle('is-scrollable', scrollable);
    block.classList.toggle('at-end', el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
    el.setAttribute('tabindex', scrollable ? '0' : '-1');
  }
  function updateTables() {
    document.querySelectorAll('.table-scroll').forEach(updateTable);
  }
  document.querySelectorAll('.table-scroll').forEach(function (el) {
    el.addEventListener('scroll', function () { updateTable(el); }, { passive: true });
  });
  updateTables();
  window.addEventListener('resize', updateTables);
  window.addEventListener('load', updateTables);

  /* 2. 목차 현재 위치 표시 */
  var toc = document.querySelector('.toc-side');
  if (toc) {
    var links = Array.prototype.slice.call(toc.querySelectorAll('a[href^="#"]'));
    var map = {};
    links.forEach(function (a) {
      map[decodeURIComponent(a.getAttribute('href').slice(1))] = a;
    });
    var targets = Object.keys(map)
      .map(function (id) { return document.getElementById(id); })
      .filter(Boolean);

    var ticking = false;
    function spy() {
      ticking = false;
      var current = null;
      for (var i = 0; i < targets.length; i++) {
        if (targets[i].getBoundingClientRect().top <= 150) current = targets[i];
        else break;
      }
      links.forEach(function (a) { a.removeAttribute('aria-current'); });
      if (current && map[current.id]) map[current.id].setAttribute('aria-current', 'location');
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(spy); }
    }, { passive: true });
    spy();
  }

  /* 3. 인용 복사 */
  document.querySelectorAll('[data-copy-citation]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy-citation') || '';
      var done = function () {
        var label = btn.querySelector('.btn-label');
        if (!label) return;
        var original = label.getAttribute('data-original') || label.textContent;
        label.setAttribute('data-original', original);
        label.textContent = '복사되었습니다 ✓';
        btn.classList.add('copied');
        window.clearTimeout(btn._t);
        btn._t = window.setTimeout(function () {
          label.textContent = original;
          btn.classList.remove('copied');
        }, 2200);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text, done); });
      } else {
        fallbackCopy(text, done);
      }
    });
  });

  function fallbackCopy(text, done) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '0';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { window.prompt('아래 인용문을 복사해 주세요.', text); }
    document.body.removeChild(ta);
  }

  /* 4. PDF로 인쇄/저장 */
  document.querySelectorAll('[data-print]').forEach(function (btn) {
    btn.addEventListener('click', function () { window.print(); });
  });

  /* 5. 모바일 목차: 링크를 누르면 접기 */
  document.querySelectorAll('.toc-mobile').forEach(function (d) {
    d.addEventListener('click', function (e) {
      if (e.target.closest('a')) d.removeAttribute('open');
    });
  });
})();
