---
layout: null
---
(function () {
  var month = document.getElementById('calendar-month');
  if (!month) return;
  var table = document.querySelector('.calendar-grid');
  var body = document.getElementById('calendar-days');
  var nav = document.querySelector('.calendar-nav');
  var empty = document.getElementById('calendar-empty');
  var events = Array.from(document.querySelectorAll('[data-event-date]'));
  var weekly = {{ site.data.calendar.regular_hours | jsonify }};
  var agenda = document.getElementById('calendar-agenda');
  function regularHours(date, day) {
    var rule = weekly.find(function (r) { return r.days.includes(day.getDay()); });
    if (!rule) return null;
    var item = document.createElement('article');
    item.className = 'agenda-item';
    item.id = 'hours-' + date;
    item.dataset.eventDate = date;
    item.dataset.eventType = 'hours';
    item.dataset.eventTitle = rule.hours === 'Closed' ? 'Closed' : 'Open';
    item.dataset.eventTime = rule.hours === 'Closed' ? 'All day' : rule.hours;
    item.innerHTML = '<div class="agenda-date"><time></time></div>' +
      '<div class="agenda-copy"><p class="agenda-meta"></p><h3></h3></div>';
    var label = item.querySelector('time');
    label.dateTime = date;
    label.textContent = day.toLocaleDateString('en-US', {weekday:'short', month:'short', day:'numeric'});
    item.querySelector('p').textContent = item.dataset.eventTime;
    item.querySelector('h3').textContent = item.dataset.eventTitle;
    return item;
  }
  var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
  var part = function (type) { return Number(parts.find(function(p) { return p.type === type; }).value); };
  var today = new Date(part('year'), part('month') - 1, part('day'));
  var current = new Date(today.getFullYear(), today.getMonth(), 1);
  function iso(y,m,d) { return y + '-' + String(m+1).padStart(2,'0') + '-' + String(d).padStart(2,'0'); }
  function render() {
    var y = current.getFullYear(), m = current.getMonth();
    agenda.replaceChildren(empty);
    var visible = 0;
    month.textContent = current.toLocaleString('en-US', {month:'long',year:'numeric'});
    body.replaceChildren();
    var first = current.getDay(), count = new Date(y,m+1,0).getDate();
    for (var row = 0; row < Math.ceil((first+count)/7); row++) {
      var tr = document.createElement('tr');
      for (var col = 0; col < 7; col++) {
        var d = row*7+col-first+1, td = document.createElement('td');
        if (d<1 || d>count) { td.className='calendar-outside'; tr.appendChild(td); continue; }
        var date = iso(y,m,d);
        var number=document.createElement('span'); number.className='calendar-date'; number.textContent=d;
        if(date===iso(today.getFullYear(),today.getMonth(),today.getDate())) {td.classList.add('calendar-today'); number.setAttribute('aria-current','date');}
        td.appendChild(number);
        var entries = events.filter(function(e){return e.dataset.eventDate===date;});
        if (date >= '2027-01-01' && !entries.some(function(e){return e.dataset.eventType === 'hours';})) {
          var hours = regularHours(date, new Date(y,m,d));
          if (hours) entries.unshift(hours);
        }
        entries.forEach(function(e){
          agenda.insertBefore(e, empty);
          visible++;
          var link=document.createElement('a'); link.className='calendar-event';
          if (e.dataset.eventType==='special') link.classList.add('calendar-event-special');
          link.href='#'+e.id;
          var time=document.createElement('small'); time.textContent=e.dataset.eventTime;
          var title=document.createElement('strong'); title.textContent=e.dataset.eventTitle;
          link.append(time,title); td.appendChild(link);
        });
        tr.appendChild(td);
      }
      body.appendChild(tr);
    }
    empty.hidden=visible!==0;
  }
  document.getElementById('calendar-prev').addEventListener('click',function(){ current.setMonth(current.getMonth()-1); render(); });
  document.getElementById('calendar-next').addEventListener('click',function(){ current.setMonth(current.getMonth()+1); render(); });
  document.getElementById('calendar-today').addEventListener('click',function(){ current=new Date(today.getFullYear(),today.getMonth(),1); render(); });
  table.hidden=false; nav.hidden=false; render();
})();
