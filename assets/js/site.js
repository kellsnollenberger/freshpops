(function () {
  var newsdayWordEl = document.querySelector("#newsday-word");
  if (newsdayWordEl) {
    var prefersReducedMotion = window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!prefersReducedMotion) {
      var days = ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday", "Monday"];
      var idx = 0;
      window.setInterval(function () {
        idx = (idx + 1) % days.length;
        newsdayWordEl.textContent = days[idx];
      }, 5200);
    }
  }
  var headline = document.querySelector('[data-opening-headline]');
  {
    var now = new Intl.DateTimeFormat('en-CA', {timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit'}).formatToParts(new Date());
    var date = ['year','month','day'].map(function(type){return now.find(function(p){return p.type===type;}).value;}).join('-');
    if (date >= '2026-12-21') {
      if (headline) headline.textContent = 'A music-first Bed-Stuy bar.';
      var banner = document.querySelector('[data-opening-banner]');
      if (banner) banner.hidden = true;
      var opening = document.querySelector('.opening-weekend');
      if (opening) opening.hidden = true;
    }
  }
})();
