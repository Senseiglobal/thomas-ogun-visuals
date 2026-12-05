(() => {
  const page = (location.pathname.split('/').pop() || 'index.html').replace('.html','') || 'index';
  if (!document.body.dataset.page) document.body.dataset.page = page;
  // A compact contents line gives long exhibitions and project pages a reading order.
  const poster = document.querySelector('.film-poster');
  poster?.addEventListener('click', event => {
    const frame = document.querySelector('[data-film-player]')?.content.querySelector('iframe')?.cloneNode(true);
    if (!frame) return;
    event.preventDefault();
    const url = new URL(frame.src); url.searchParams.set('autoplay','1'); frame.src = url;
    poster.replaceWith(frame); frame.focus();
  });
  const chapters = Array.from(document.querySelectorAll('main > section')).slice(1)
    .map(section => ({section, heading:section.querySelector('h2')})).filter(item => item.heading);
  if (page !== 'index' && chapters.length >= 3) {
    const contents = document.createElement('details');
    contents.className = 'edition-contents';
    const title = document.createElement('summary');
    title.textContent = 'On this page';
    const nav = document.createElement('nav');
    nav.setAttribute('aria-label','Project contents');
    chapters.forEach(({section, heading}, index) => {
      const link = document.createElement('a');
      if (!section.id) section.id = 'edition-chapter-' + (index+1);
      link.href = '#' + section.id;
      link.textContent = String(index+1).padStart(2,'0') + ' / ' + (heading.innerText || heading.textContent).replace(/\s+/g,' ').trim();
      nav.append(link);
    });
    contents.append(title, nav);
    chapters[0].section.before(contents);
  }
  document.querySelectorAll('header .brand img.tov-brand-icon, header .brand img.brand-icon, .site-header .brand img.tov-brand-icon, .site-header .brand img.brand-icon').forEach(el => el.remove());
  document.querySelectorAll('img').forEach((img,i)=>{ if(i>1 && !img.hasAttribute('loading')) img.loading='lazy'; if(!img.hasAttribute('decoding')) img.decoding='async'; if(!img.hasAttribute('alt')) img.alt='Thomas Ogun Visuals project image'; });
  document.querySelectorAll('a').forEach(a => { const text=(a.textContent||'').trim().toLowerCase(); const href=a.getAttribute('href')||''; if(text.includes('book a consultation') && /service-inquiry\.html#services/.test(href)) a.setAttribute('href','service-inquiry.html#focused-session'); });
  document.querySelectorAll('h1,h2,h3,p,a,button,span').forEach(el=>{ if((el.textContent||'').trim()==='Ask about the work') el.textContent='Ask me anything'; });
  document.querySelectorAll('form').forEach(form => {
    const text=(form.textContent||'').toLowerCase(); const email=form.querySelector('input[type="email"], input[name="email"]'); if(!email) return;
    if(text.includes('newsletter') || form.closest('.site-footer') || form.className.toLowerCase().includes('newsletter')){
      form.setAttribute('action','https://buttondown.com/api/emails/embed-subscribe/thomasogunvisuals'); form.setAttribute('method','post');
      if(!form.querySelector('input[name="embed"]')){ const h=document.createElement('input'); h.type='hidden'; h.name='embed'; h.value='1'; form.appendChild(h); }
      form.addEventListener('submit',()=>{ const msg=form.querySelector('[data-form-message]')||document.createElement('p'); msg.dataset.formMessage='true'; msg.textContent='Continue in the subscription window to confirm your email.'; msg.style.marginTop='12px'; if(!msg.parentNode) form.appendChild(msg); });
    } else if(!form.getAttribute('action')){
      form.addEventListener('submit', e => { e.preventDefault(); let msg=form.querySelector('[data-form-message]'); if(!msg){msg=document.createElement('p'); msg.dataset.formMessage='true'; form.appendChild(msg);} msg.textContent='This form is not connected. Please email contact@thomasogunvisuals.com.'; });
    }
  });
})();
