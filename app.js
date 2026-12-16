/* ==========================================================================
   ROASTCRAFT CO. — Cross-Page Theme, Crema Veil, Lot Tabs & Brew Calculator
   ========================================================================== */
(function () {
  'use strict';

  var THEME_KEY = 'rc_theme_v1';
  var BAG_KEY = 'rc_bag_v1';
  var THEMES = ['oat-parchment', 'roasted-kraft', 'espresso-roast'];
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Cross-Page 3-Theme Switcher */
  function setTheme(theme) {
    if (THEMES.indexOf(theme) === -1) theme = 'oat-parchment';
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    var btns = document.querySelectorAll('[data-theme-pick]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute('aria-pressed', btns[i].getAttribute('data-theme-pick') === theme ? 'true' : 'false');
    }
  }

  setTheme(document.documentElement.getAttribute('data-theme') || 'oat-parchment');
  var tBtns = document.querySelectorAll('[data-theme-pick]');
  for (var i = 0; i < tBtns.length; i++) {
    tBtns[i].addEventListener('click', function () {
      setTheme(this.getAttribute('data-theme-pick'));
    });
  }

  /* 2. Mobile Navigation Drawer */
  var menuBtn = document.getElementById('rcMenuBtn');
  var drawer = document.getElementById('rcMobileDrawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', function () {
      var open = !drawer.classList.contains('is-open');
      drawer.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  /* 3. Warm Crema Veil Cross-Page Transition */
  var veil = document.getElementById('rcVeil');
  if (veil) {
    window.addEventListener('pageshow', function () {
      veil.classList.remove('is-active');
    });
    if (!prefersReduced) {
      var links = document.querySelectorAll('a[data-rc-link]');
      for (var n = 0; n < links.length; n++) {
        links[n].addEventListener('click', function (ev) {
          var href = this.getAttribute('href');
          if (!href || href.charAt(0) === '#' || ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
          if (this.getAttribute('aria-current') === 'page') return;
          ev.preventDefault();
          veil.classList.add('is-active');
          window.setTimeout(function () {
            window.location.href = href;
          }, 190);
        });
      }
    }
  }

  /* 4. Homepage Interactive Roast Profile Dial */
  var profiles = {
    light: {
      title: 'Light Filter · Drop 201°C · 14.5% Development',
      detail: 'Jasmine blossom, white peach, and sparkling bergamot acidity tuned for V60 and Kalita pour-over.'
    },
    medium: {
      title: 'Medium Omni · Drop 208°C · 17.8% Development',
      detail: 'Toasted hazelnut, golden caramel, and ripe stone fruit balanced for drip, AeroPress, and modern espresso.'
    },
    espresso: {
      title: 'Rich Espresso · Drop 214°C · 21.0% Development',
      detail: 'Velvety dark cacao, brown butter, and syrupy crema engineered to shine cleanly through oat or whole milk.'
    }
  };

  var dialBtns = document.querySelectorAll('[data-roast-pick]');
  var dialTitle = document.getElementById('rcDialTitle');
  var dialDetail = document.getElementById('rcDialDetail');
  for (var d = 0; d < dialBtns.length; d++) {
    dialBtns[d].addEventListener('click', function () {
      var key = this.getAttribute('data-roast-pick');
      for (var j = 0; j < dialBtns.length; j++) {
        dialBtns[j].setAttribute('aria-pressed', dialBtns[j] === this ? 'true' : 'false');
      }
      if (profiles[key] && dialTitle && dialDetail) {
        dialTitle.textContent = profiles[key].title;
        dialDetail.textContent = profiles[key].detail;
      }
    });
  }

  /* 5. Subtle Roaster Drum Parallax */
  var frame = document.querySelector('[data-rc-parallax]');
  if (frame && !prefersReduced) {
    var pTick = false;
    var updateParallax = function () {
      pTick = false;
      var r = frame.getBoundingClientRect();
      var vh = window.innerHeight || 800;
      var ratio = Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height)));
      frame.style.setProperty('--rc-parallax', ((ratio - 0.5) * 12).toFixed(2) + 'px');
    };
    window.addEventListener('scroll', function () {
      if (!pTick) { pTick = true; window.requestAnimationFrame(updateParallax); }
    }, { passive: true });
    updateParallax();
  }

  /* 6. First-Crack Roast Curve Steps Scroll Reveal */
  var steps = document.querySelectorAll('[data-rc-step]');
  if (steps.length) {
    if (prefersReduced) {
      for (var s = 0; s < steps.length; s++) steps[s].classList.add('is-cracked');
    } else {
      var sTick = false;
      var updateSteps = function () {
        sTick = false;
        var vh = window.innerHeight || 800;
        for (var k = 0; k < steps.length; k++) {
          if (steps[k].getBoundingClientRect().top < vh * 0.9) {
            steps[k].classList.add('is-cracked');
          }
        }
      };
      window.addEventListener('scroll', function () {
        if (!sTick) { sTick = true; window.requestAnimationFrame(updateSteps); }
      }, { passive: true });
      updateSteps();
    }
  }

  /* 7. Beans Page: Animated Lot Tabs, Process Filter & Tasting Bag Counter */
  var lotTabs = document.querySelectorAll('[data-lot-tab]');
  var lotPanels = document.querySelectorAll('[data-lot-panel]');
  var procBtns = document.querySelectorAll('[data-proc-filter]');
  var activeProc = 'all';

  function applyProcFilter() {
    var rows = document.querySelectorAll('[data-lot-proc]');
    for (var r = 0; r < rows.length; r++) {
      var pr = rows[r].getAttribute('data-lot-proc');
      rows[r].hidden = (activeProc !== 'all' && pr !== activeProc);
    }
  }

  for (var lt = 0; lt < lotTabs.length; lt++) {
    lotTabs[lt].addEventListener('click', function () {
      var target = this.getAttribute('data-lot-tab');
      for (var j = 0; j < lotTabs.length; j++) {
        lotTabs[j].setAttribute('aria-selected', lotTabs[j] === this ? 'true' : 'false');
      }
      for (var p = 0; p < lotPanels.length; p++) {
        lotPanels[p].hidden = (lotPanels[p].getAttribute('data-lot-panel') !== target);
      }
    });
  }

  for (var pb = 0; pb < procBtns.length; pb++) {
    pb[pb]; // no-op safe
    procBtns[pb].addEventListener('click', function () {
      activeProc = this.getAttribute('data-proc-filter');
      for (var j = 0; j < procBtns.length; j++) {
        procBtns[j].setAttribute('aria-pressed', procBtns[j] === this ? 'true' : 'false');
      }
      applyProcFilter();
    });
  }

  var bagCountEl = document.getElementById('rcBagCount');
  var addBtns = document.querySelectorAll('[data-add-lot]');
  if (addBtns.length) {
    var bag = [];
    try { bag = JSON.parse(localStorage.getItem(BAG_KEY) || '[]'); } catch (e) { bag = []; }
    if (!Array.isArray(bag)) bag = [];

    function renderBag() {
      for (var b = 0; b < addBtns.length; b++) {
        var id = addBtns[b].getAttribute('data-add-lot');
        var inBag = bag.indexOf(id) !== -1;
        addBtns[b].setAttribute('aria-pressed', inBag ? 'true' : 'false');
        addBtns[b].textContent = inBag ? 'In Bag (250g)' : 'Add 250g Bag';
      }
      if (bagCountEl) {
        bagCountEl.textContent = bag.length + (bag.length === 1 ? ' bag in tasting box' : ' bags in tasting box');
      }
    }

    for (var b = 0; b < addBtns.length; b++) {
      addBtns[b].addEventListener('click', function () {
        var id = this.getAttribute('data-add-lot');
        var idx = bag.indexOf(id);
        if (idx === -1) bag.push(id); else bag.splice(idx, 1);
        try { localStorage.setItem(BAG_KEY, JSON.stringify(bag)); } catch (e) {}
        renderBag();
      });
    }
    renderBag();
  }

  /* 8. Subscribe Page: Subscription & Brew-Ratio Calculator */
  var cupsRange = document.getElementById('rcCupsRange');
  var cupsVal = document.getElementById('rcCupsVal');
  var methodBtns = document.querySelectorAll('[data-brew-ratio]');
  var cadenceBtns = document.querySelectorAll('[data-cadence-days]');

  var priceOut = document.getElementById('rcPriceOut');
  var bagsOut = document.getElementById('rcBagsOut');
  var recipeOut = document.getElementById('rcRecipeOut');
  var barSweet = document.getElementById('rcBarSweet');
  var barAcid = document.getElementById('rcBarAcid');
  var barBody = document.getElementById('rcBarBody');

  var dosePerCup = 16; // grams
  var brewRatio = 16;  // 1:16 pour-over
  var cadenceDays = 14; // Bi-Weekly

  function updateSubCalc() {
    if (!cupsRange) return;
    var cups = parseInt(cupsRange.value, 10);
    var gramsNeeded = cups * dosePerCup * cadenceDays;
    var bags = Math.max(1, Math.ceil(gramsNeeded / 250));
    var deliveryPrice = Math.round(bags * 19.5 * 0.88);
    var waterMl = dosePerCup * brewRatio;

    if (cupsVal) cupsVal.textContent = cups + (cups === 1 ? ' cup / day' : ' cups / day');
    if (priceOut) priceOut.textContent = '$' + deliveryPrice + ' / delivery';
    if (bagsOut) bagsOut.textContent = bags + (bags === 1 ? ' × 250g bag' : ' × 250g bags');
    if (recipeOut) recipeOut.textContent = dosePerCup + 'g coffee : ' + waterMl + 'ml water';

    if (barSweet) barSweet.style.setProperty('--bar-w', brewRatio <= 4 ? '88%' : brewRatio === 15 ? '80%' : '74%');
    if (barAcid) barAcid.style.setProperty('--bar-w', brewRatio >= 16 ? '86%' : brewRatio === 15 ? '64%' : '52%');
    if (barBody) barBody.style.setProperty('--bar-w', brewRatio <= 4 ? '94%' : brewRatio === 15 ? '78%' : '58%');
  }

  if (cupsRange) {
    cupsRange.addEventListener('input', updateSubCalc);
    for (var mb = 0; mb < methodBtns.length; mb++) {
      methodBtns[mb].addEventListener('click', function () {
        brewRatio = parseInt(this.getAttribute('data-brew-ratio'), 10);
        dosePerCup = parseInt(this.getAttribute('data-brew-dose'), 10);
        for (var j = 0; j < methodBtns.length; j++) methodBtns[j].setAttribute('aria-pressed', methodBtns[j] === this ? 'true' : 'false');
        updateSubCalc();
      });
    }
    for (var cb = 0; cb < cadenceBtns.length; cb++) {
      cadenceBtns[cb].addEventListener('click', function () {
        cadenceDays = parseInt(this.getAttribute('data-cadence-days'), 10);
        for (var j = 0; j < cadenceBtns.length; j++) cadenceBtns[j].setAttribute('aria-pressed', cadenceBtns[j] === this ? 'true' : 'false');
        updateSubCalc();
      });
    }
    updateSubCalc();
  }

  /* 9. Subscribe Page: Standing Order Form */
  var orderForm = document.getElementById('rcOrderForm');
  var orderStatus = document.getElementById('rcOrderStatus');
  if (orderForm && orderStatus) {
    orderForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var name = (document.getElementById('rcSubName').value || '').trim();
      var email = (document.getElementById('rcSubEmail').value || '').trim();
      var grind = document.getElementById('rcGrindSelect').value;
      if (!name || email.indexOf('@') === -1) {
        orderStatus.hidden = false;
        orderStatus.textContent = 'Please enter your name and email address so our roasters can schedule your first Tuesday batch.';
        return;
      }
      var code = 'RC-' + (4100 + ((name.length * 143 + email.length * 73) % 5600));
      orderStatus.hidden = false;
      orderStatus.textContent =
        'Standing order ' + code + ' queued for ' + name + ' (' + grind + '). First roast ships next Tuesday within 24 hours of cooling.';
    });
  }
})();
