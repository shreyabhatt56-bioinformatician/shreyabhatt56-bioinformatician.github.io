/* Shreya S. Bhat portfolio enhancements — 2026-11-23.
   Load with <script src="portfolio-updates.js" defer></script> just before </body>. */
(() => {
  'use strict';
  const phone = '+916361233293';
  const whatsapp = 'https://wa.me/916361233293';
  const linkedin = 'https://www.linkedin.com/in/shreya-satyanarayan-bhat-b6762931a/';
  const css = `
    html,body{max-width:100%;overflow-x:clip}
    .wrap,.heroGrid>*,.aboutgrid>*,.mentor>*,.contact>*,.stat,.project,.publication>div{min-width:0}
    .brand{white-space:normal!important;overflow-wrap:anywhere;font-size:clamp(1rem,2.5vw,1.55rem)}
    .brand small{letter-spacing:.025em;overflow-wrap:anywhere}
    .stat strong{font-size:clamp(1.15rem,2.7vw,2.25rem);overflow-wrap:anywhere;hyphens:auto;line-height:1.2}
    .aboutText p,.sectionTop p,.mentor p,.service p,.project p{text-wrap:pretty;text-align:left}
    .service .ico{width:54px;height:54px;display:flex;align-items:center;justify-content:center;border-radius:15px;background:#eaf4ed}
    .service .ico svg{width:37px;height:37px;color:#176749}
    .contactLinks{display:flex;flex-wrap:wrap;gap:12px 20px;overflow-wrap:anywhere;margin-top:18px}
    .contactLinks a{text-decoration:underline;text-underline-offset:3px}
    .contactButtons{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
    .contactButtons .btn{white-space:normal;text-align:center}
    .contactButtons .btn.alt{background:transparent;color:white;border-color:#a9d6b9}
    .reviewsSection{background:#f8fbf5}
    .reviewPanel{background:#fff;border:1px solid var(--border,#dce8dd);border-radius:25px;box-shadow:0 18px 55px rgba(28,74,49,.09);padding:32px;display:grid;grid-template-columns:.85fr 1.15fr;gap:40px;align-items:start}
    .reviewPanel h3{margin-bottom:12px}
    .ratingStars{display:flex;flex-wrap:wrap;gap:6px;margin-top:20px}
    .ratingStar{border:0;background:transparent;color:#a4b1a8;font-size:clamp(2.2rem,5vw,3rem);line-height:1;padding:4px;transition:transform .15s,color .15s}
    .ratingStar:hover{transform:scale(1.12)}
    .ratingStar.selected{color:#b78326}
    .ratingStatus,.reviewNote{font-size:.82rem;color:var(--muted,#60786d)}
    .reviewForm{display:grid;gap:9px}
    .reviewForm label{font-weight:700;font-size:.85rem}
    .reviewForm input,.reviewForm select,.reviewForm textarea{width:100%;min-width:0;padding:12px 14px;border:1px solid #cbded0;border-radius:12px;background:white;color:#163b2c}
    .reviewForm textarea{resize:vertical}
    .reviewForm .btn{justify-self:start}
    .reviewNote{margin-top:4px}
    .contact{flex-wrap:wrap}
    @media(max-width:900px){.reviewPanel{grid-template-columns:1fr}.links{max-height:calc(100dvh - 75px);overflow-y:auto}}
    @media(max-width:600px){.brand{font-size:1.02rem}.brand small{font-size:.52rem;letter-spacing:0}.nav{gap:9px}.hero h1{font-size:clamp(2.35rem,11vw,4rem);overflow-wrap:break-word}.stat strong{font-size:clamp(1rem,5.4vw,1.6rem)}.stat{padding:17px 12px}.stats{grid-template-columns:repeat(2,minmax(0,1fr))}.reviewPanel{padding:20px;gap:25px}.contactLinks{display:grid;gap:9px}.contactButtons{display:grid;width:100%}.contactButtons .btn{width:100%}.contact h2{overflow-wrap:break-word}}
    @media(prefers-reduced-motion:reduce){.ratingStar{transition:none}}
  `;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);
  // Update any older LinkedIn links, keeping project and publication records untouched.
  document.querySelectorAll('a[href*="linkedin.com/in/shreya-satyanarayan-bhat"]').forEach(a => a.href = linkedin);
  // Replace generic service emoji/glyphs with a consistent set of SVG line drawings.
  const paths = [
    '<circle cx="14" cy="13" r="4"/><circle cx="34" cy="13" r="4"/><circle cx="14" cy="35" r="4"/><circle cx="34" cy="35" r="4"/><path d="M18 13h12M14 17v14M34 17v14M18 35h12M17 16l14 16M31 16L17 32"/>',
    '<path d="M7 34l10-11 9 6 15-18"/><path d="M33 11h8v8M8 40h33"/>',
    '<path d="M10 9l28 30M38 9L10 39"/><circle cx="24" cy="24" r="5"/><path d="M9 24c5-12 25-12 30 0-5 12-25 12-30 0Z"/>',
    '<rect x="8" y="9" width="32" height="30" rx="4"/><path d="m18 19-5 5 5 5m12-10 5 5-5 5M27 16l-6 16"/>',
    '<circle cx="24" cy="24" r="15"/><path d="M24 9v30M9 24h30M14 14l20 20M34 14 14 34"/>',
    '<path d="M8 39h32M12 35V20l12-9 12 9v15M19 27h10M24 21v12"/>'
  ];
  document.querySelectorAll('.service .ico').forEach((el, i) => {
    el.innerHTML = '<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + paths[i % paths.length] + '</svg>';
  });
  // Remove decorative emoji from header and replace with a monogram.
  const brand = document.querySelector('.brand');
  if (brand) {
    brand.childNodes.forEach(node => { if (node.nodeType === Node.TEXT_NODE && node.textContent.includes('✳')) node.textContent = node.textContent.replace('✳', ''); });
    const mark = document.createElement('span');
    mark.textContent = 'SB';
    mark.setAttribute('aria-hidden', 'true');
    mark.style.cssText = 'display:inline-grid;place-items:center;vertical-align:middle;width:34px;height:34px;margin-right:8px;border-radius:11px;background:#e4f1e6;border:1px solid #91b7a0;color:#12543b;font:700 .8rem DM Sans,sans-serif';
    brand.insertBefore(mark, brand.firstChild);
  }
  // Add reviews to both desktop and mobile navigation.
  const nav = document.querySelector('#links');
  if (nav && !nav.querySelector('a[href="#reviews"]')) {
    const a = document.createElement('a');
    a.href = '#reviews'; a.textContent = 'Reviews';
    const contact = nav.querySelector('a[href="#contact"]');
    nav.insertBefore(a, contact || null);
    a.addEventListener('click', () => { nav.classList.remove('open'); document.querySelector('#menu')?.setAttribute('aria-expanded','false'); });
  }
  // Update contact details and provide direct WhatsApp and LinkedIn links.
  const contact = document.querySelector('#contact .contact');
  if (contact) {
    const info = contact.querySelector('div');
    if (info) {
      const old = info.querySelector('p:last-child');
      if (old && old.querySelector('a[href^="mailto:"]')) old.remove();
      const links = document.createElement('p');
      links.className = 'contactLinks';
      links.innerHTML = '<a href="mailto:shreyabhatt56@gmail.com">shreyabhatt56@gmail.com</a><a href="tel:' + phone + '">+91 63612 33293</a><a href="' + linkedin + '" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="https://github.com/shreyabhatt56-bioinformatician" target="_blank" rel="noopener noreferrer">GitHub</a><a href="' + whatsapp + '" target="_blank" rel="noopener noreferrer">WhatsApp</a>';
      info.appendChild(links);
    }
    const existing = contact.querySelector(':scope > a.btn');
    if (existing) existing.remove();
    const actions = document.createElement('div');
    actions.className = 'contactButtons';
    actions.innerHTML = '<a class="btn" href="' + whatsapp + '" target="_blank" rel="noopener noreferrer">Chat on WhatsApp ↗</a><a class="btn alt" href="mailto:shreyabhatt56@gmail.com?subject=Project%20Collaboration%20Enquiry">Send Email ↗</a>';
    contact.appendChild(actions);
  }
  // An honest feedback collection form. No invented testimonials, no fake review counter.
  if (!document.querySelector('#reviews')) {
    const section = document.createElement('section');
    section.id = 'reviews'; section.className = 'reviewsSection';
    section.innerHTML = `<div class="wrap"><div class="sectionTop"><div><div class="eyebrow">CLIENT & COLLABORATOR FEEDBACK</div><h2>Share your experience</h2><p>Have you worked with me on a scientific project, consulting engagement or training session? Your feedback helps future collaborators understand my services. If you had an excellent experience, a five-star rating is appreciated; please choose the rating that reflects your experience.</p></div></div><div class="reviewPanel"><div><h3>Rate your experience</h3><p class="muted">Select 1–5 stars and write a short review. This opens an email draft for you to send. Your review is not posted publicly without permission.</p><div class="ratingStars" role="group" aria-label="Choose a rating from 1 to 5 stars">${[1,2,3,4,5].map(i => `<button type="button" class="ratingStar" data-rating="${i}" aria-label="${i} star${i===1?'':'s'}" aria-pressed="false">☆</button>`).join('')}</div><div id="ratingStatus" class="ratingStatus" aria-live="polite">Choose a rating</div></div><form id="reviewForm" class="reviewForm"><label for="reviewName">Your name (optional)</label><input id="reviewName" maxlength="80" placeholder="Name"><label for="reviewType">Service</label><select id="reviewType"><option>Scientific consulting</option><option>Research collaboration</option><option>Software development</option><option>Training & mentorship</option><option>Other</option></select><label for="reviewMessage">Your feedback</label><textarea id="reviewMessage" rows="4" maxlength="1200" required placeholder="What worked well? What could be improved?"></textarea><button class="btn" type="submit">Send my review ↗</button><p class="reviewNote">This opens an email draft. The review is sent only when you confirm it in your email app.</p></form></div></div>`;
    const contactSection = document.querySelector('#contact');
    if (contactSection) contactSection.before(section);
    else document.querySelector('main')?.appendChild(section);
    const stars = [...section.querySelectorAll('.ratingStar')];
    let rating = 0;
    stars.forEach(b => b.addEventListener('click', () => {
      rating = Number(b.dataset.rating);
      stars.forEach((star,i) => {
        const on = i < rating;
        star.textContent = on ? '★' : '☆';
        star.classList.toggle('selected', on);
        star.setAttribute('aria-pressed', String(Number(star.dataset.rating) === rating));
      });
      section.querySelector('#ratingStatus').textContent = rating + ' out of 5 stars selected';
    }));
    section.querySelector('#reviewForm').addEventListener('submit', event => {
      event.preventDefault();
      if (!rating) { section.querySelector('#ratingStatus').textContent = 'Please choose a star rating first.'; stars[0].focus(); return; }
      const name = section.querySelector('#reviewName').value.trim() || 'Anonymous';
      const type = section.querySelector('#reviewType').value;
      const msg = section.querySelector('#reviewMessage').value.trim();
      if (!msg) return;
      const subject = encodeURIComponent('Portfolio service feedback — ' + rating + '/5 stars');
      const body = encodeURIComponent('Name: ' + name + '\nService: ' + type + '\nRating: ' + rating + '/5 stars\n\nFeedback:\n' + msg);
      window.location.href = 'mailto:shreyabhatt56@gmail.com?subject=' + subject + '&body=' + body;
    });
  }
})();
