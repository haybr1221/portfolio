// Basic UI interactions for the portfolio template
document.addEventListener('DOMContentLoaded', function(){
  // set year
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(href.length>1 && document.querySelector(href)){
        e.preventDefault();
        document.querySelector(href).scrollIntoView({behavior:'smooth',block:'start'});
      }
    })
  })

  // contact form handling (demo) — prevents real submit and shows a message
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const data = new FormData(form);
      const name = data.get('name') || 'Friend';
      // Simple fake send — replace with real API or mailto if desired
      status.textContent = `Thanks, ${name}! Message received.`;
      form.reset();
      setTimeout(()=> status.textContent = '', 5000);
    })
  }
});
