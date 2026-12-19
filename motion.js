(function () {
  document.documentElement.classList.add('js');

  var selectors = [
    'main > section:not(.hero):not(.testimonial-carousel)',
    '.stripbar .row > *',
    '.pcard',
    '.pillar',
    '.framework',
    '.gallery a',
    '.cta-band .wrap'
  ];

  selectors.forEach(function (selector) {
    document.querySelectorAll(selector).forEach(function (element, index) {
      element.classList.add('reveal');
      element.style.setProperty('--reveal-delay', Math.min(index % 4, 3) * 80 + 'ms');
    });
  });

  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (item) { item.classList.add('is-visible'); });
    return;
  }

  var observer = new IntersectionObserver(function (entries, currentObserver) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

  items.forEach(function (item) { observer.observe(item); });

  /* Pointer-only depth: cards respond like physical objects, while touch and
     reduced-motion users receive the same content without the effect. */
  var canTilt = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches;
  if (canTilt) {
    document.querySelectorAll('.pcard').forEach(function (card) {
      var frame;
      card.addEventListener('pointermove', function (event) {
        var rect = card.getBoundingClientRect();
        var x = (event.clientX - rect.left) / rect.width;
        var y = (event.clientY - rect.top) / rect.height;
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(function () {
          card.style.setProperty('--ry', ((x - .5) * 7).toFixed(2) + 'deg');
          card.style.setProperty('--rx', ((.5 - y) * 6).toFixed(2) + 'deg');
          card.style.setProperty('--glow-x', (x * 100).toFixed(1) + '%');
          card.style.setProperty('--glow-y', (y * 100).toFixed(1) + '%');
        });
      });
      card.addEventListener('pointerleave', function () {
        cancelAnimationFrame(frame);
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
        card.style.setProperty('--glow-x', '50%');
        card.style.setProperty('--glow-y', '10%');
      });
    });
  }

  var storyLinks = Array.prototype.slice.call(document.querySelectorAll('.story-dot'));
  var storySections = storyLinks.map(function (link) {
    return document.querySelector(link.getAttribute('href'));
  }).filter(Boolean);
  if (storyLinks.length && storySections.length) {
    var storyObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        storyLinks.forEach(function (link) {
          link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { threshold: 0.15, rootMargin: '-35% 0px -45% 0px' });
    storySections.forEach(function (section) { storyObserver.observe(section); });
  }
}());
