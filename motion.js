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
