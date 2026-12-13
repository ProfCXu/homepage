(function(){
  // Email assembled at runtime to keep it away from scrapers
  var addr = ['c.xu', 'sydney.edu.au'].join('@');
  document.querySelectorAll('.js-mail').forEach(function(a){
    a.href = 'mailto:' + addr;
    if (/\[at\]/.test(a.textContent)) a.textContent = addr;
  });

  // Sticky header: add a hairline once the page scrolls
  var top = document.querySelector('.top');
  var h1 = document.querySelector('.hero h1');
  function onScroll(){
    top.classList.toggle('scrolled', window.scrollY > 8);
    if (h1) top.classList.toggle('past', h1.getBoundingClientRect().bottom < top.offsetHeight);
  }
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();

  // Offset in-page jumps by the sticky header height
  function jump(el){
    var y = el.getBoundingClientRect().top + window.scrollY - top.offsetHeight - 12;
    window.scrollTo({top: y, behavior: 'smooth'});
  }

  // Home: the full biography sits hidden right below the first screen
  var sec = document.getElementById('biography'), jl = document.getElementById('bioJump');
  if (sec && jl) {
    var hero = document.querySelector('.hero');
    var setBio = function(open){
      sec.hidden = !open; hero.classList.toggle('open', open);
      jl.setAttribute('aria-expanded', open);
      jl.textContent = open ? 'Hide biography ↑' : 'Full biography ↓';
    };
    jl.addEventListener('click', function(e){
      e.preventDefault();
      if (sec.hidden) { setBio(true); jump(sec); } else { setBio(false); }
    });
    document.querySelectorAll('a[href="#biography"]').forEach(function(a){
      if (a === jl) return;
      a.addEventListener('click', function(e){ e.preventDefault(); setBio(true); jump(sec); });
    });
    if (location.hash === '#biography') { setBio(true); setTimeout(function(){ jump(sec); }, 50); }
  }

  // Contact link: scroll to footer
  document.querySelectorAll('a[href="#contact"]').forEach(function(a){
    if (a.classList.contains('js-mail')) return;
    a.addEventListener('click', function(e){ e.preventDefault(); jump(document.getElementById('contact')); });
  });

  // Publications page: switch between the lists by year / topic / venue
  var tabs = document.querySelectorAll('.pubnav button');
  tabs.forEach(function(b){
    b.addEventListener('click', function(){
      tabs.forEach(function(x){
        var on = x === b;
        x.setAttribute('aria-selected', on);
        document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
      });
    });
  });
})();
