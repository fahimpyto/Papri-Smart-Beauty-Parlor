// Papri Smart Beauty Parlor — subtle interactions only. No petals, marquee or counters.
(function(){
  var WA = '8801746803436';

  // Dhaka time helper (used to highlight today's row in the hours table).
  function dhakaNow(){
    var parts = new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Dhaka',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false,weekday:'short'}).formatToParts(new Date());
    var o = {};
    parts.forEach(function(p){ o[p.type]=p.value; });
    var days = {Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6};
    return { mins:(parseInt(o.hour,10)%24)*60 + parseInt(o.minute,10), day:days[o.weekday],
             label:o.hour+':'+o.minute+':'+o.second };
  }
  // Highlight today in hours table (Dhaka day)
  try{
    var dhakaDay = dhakaNow().day;
    document.querySelectorAll('#hoursTable tr').forEach(function(tr){
      if(parseInt(tr.getAttribute('data-day'),10) === dhakaDay) tr.classList.add('today');
    });
  }catch(e){}

  // Reveal on scroll — once, 400ms
  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function(entries){
    entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('visible'); io.unobserve(en.target); } });
  },{threshold:.12}) : null;
  document.querySelectorAll('.reveal').forEach(function(el){ if(io) io.observe(el); else el.classList.add('visible'); });

  // Gallery filters
  document.querySelectorAll('.filter').forEach(function(btn){
    btn.addEventListener('click', function(){
      document.querySelectorAll('.filter').forEach(function(b){ b.classList.remove('active'); });
      btn.classList.add('active');
      var f = btn.getAttribute('data-filter');
      document.querySelectorAll('.gallery figure').forEach(function(fig){
        fig.classList.toggle('hidden', !(f==='all' || fig.getAttribute('data-cat')===f));
      });
    });
  });

  // Gallery lightbox — tap any photo to view it large
  var lb = document.getElementById('lightbox'), lbImg = document.getElementById('lightboxImg'),
      lbCap = document.getElementById('lightboxCaption'), lbClose = document.getElementById('lightboxClose');
  if(lb){
    document.querySelectorAll('.gallery figure').forEach(function(fig){
      fig.addEventListener('click', function(){
        var img = fig.querySelector('img'), cap = fig.querySelector('figcaption');
        lbImg.src = img.src; lbImg.alt = img.alt;
        lbCap.textContent = cap ? cap.textContent : img.alt;
        lb.classList.add('open');
      });
    });
    var closeLb = function(){ lb.classList.remove('open'); lbImg.src=''; };
    lbClose.addEventListener('click', closeLb);
    lb.addEventListener('click', function(e){ if(e.target === lb) closeLb(); });
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape') closeLb(); });
  }

  // Booking — builds a REAL WhatsApp link + live preview + copy fallback. No popup.
  var nameEl=document.getElementById('bkName'), svcEl=document.getElementById('bkService'),
      dateEl=document.getElementById('bkDate'), timeEl=document.getElementById('bkTime'),
      prevEl=document.getElementById('bkPreview'), waEl=document.getElementById('bkWhatsApp'),
      copyBtn=document.getElementById('bkCopy'), copyOk=document.getElementById('copyOk');
  function buildMessage(){
    var parts = ['Hello Papri Smart Beauty Parlor, I would like to book an appointment.'];
    if(nameEl.value.trim()) parts.push('Name: ' + nameEl.value.trim());
    parts.push('Service: ' + svcEl.value);
    if(dateEl.value) parts.push('Preferred date: ' + dateEl.value);
    if(timeEl.value) parts.push('Preferred time: ' + timeEl.value);
    return parts.join('\n');
  }
  function syncBooking(){
    var msg = buildMessage();
    prevEl.value = msg;
    waEl.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg);
  }
  [nameEl,svcEl,dateEl,timeEl].forEach(function(el){ el.addEventListener('input', syncBooking); el.addEventListener('change', syncBooking); });
  syncBooking();
  copyBtn.addEventListener('click', function(){
    var done = function(){ copyOk.textContent = 'Copied ✓ Paste it in WhatsApp if the button does not open.'; };
    if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(prevEl.value).then(done).catch(function(){ prevEl.select(); document.execCommand('copy'); done(); }); }
    else { prevEl.select(); document.execCommand('copy'); done(); }
  });
})();
