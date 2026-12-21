/**
 * ServiceExplainer: every service row opens a short "What happens here:"
 * overview, then "Your role:" (what the client sends us). A small looping scene (like a GIF) plays next to big, simple
 * steps, and the step that matches the scene lights up.
 * Plays only after a click, never on scroll. Reduced motion shows it static.
 */

const check = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const phone = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>';
const pin = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>';
const wave = '<span class="sx-wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>';

/* Each scene has exactly four frames, f1 to f4, one per step. */
export const SERVICES = {
  receptionist: {
    role: ["Your business hours and services", "Your prices, or a price range", "Common questions and how you answer them", "Access to your booking calendar", "Who gets urgent calls, and their number"],
    name: 'AI receptionist',
    steps: [
      'A customer calls while you are busy.',
      'Our AI picks up in a friendly voice, with your business name.',
      'It answers their questions and books a time on your calendar.',
      'You get a text with the booking.',
    ],
    scene: `
      <div class="sx-card sx-f1"><span class="sx-ico sx-ico--ring">${phone}</span><div><b>Incoming call</b><small>(213) 555-0148</small></div></div>
      <div class="sx-card sx-f2"><span class="sx-ico">${phone}</span><div><b>AI answered</b>${wave}</div></div>
      <div class="sx-cal sx-f3"><small>Tuesday</small><div class="sx-slot">2:00 PM</div><div class="sx-slot sx-slot--on">3:00 PM <b>Maria, cleaning</b></div><div class="sx-slot">4:00 PM</div></div>
      <div class="sx-toast sx-f4">${check}<span>New booking: Maria, Tue 3 PM</span></div>`,
  },
  texting: {
    role: ["Your WhatsApp Business number", "Your menu, price list or product list", "Your business hours", "Common questions and your answers", "Who takes over when a person is needed"],
    name: 'AI texting assistant',
    steps: [
      'A customer texts you on WhatsApp or SMS.',
      'The AI replies in seconds with your prices and hours.',
      'It takes the order or the booking.',
      'If a person is needed, it hands the chat to you.',
    ],
    scene: `
      <div class="sx-chat">
        <div class="sx-msg sx-msg--in sx-f1">Do you make gluten-free cakes?</div>
        <div class="sx-msg sx-msg--out sx-f2">Yes! They start at $45. Want to order one?</div>
        <div class="sx-msg sx-msg--in sx-f3">Yes, for Friday please.</div>
        <div class="sx-toast sx-f4">${check}<span>Order saved for Friday</span></div>
      </div>`,
  },
  textback: {
    role: ["The phone number customers call", "The first text you want callers to get", "Your business hours"],
    name: 'Missed-call text-back',
    steps: [
      'You miss a call.',
      'Seconds later, the caller gets a text from your number.',
      'They text back instead of calling the next shop.',
      'You see every reply in one inbox.',
    ],
    scene: `
      <div class="sx-chat">
        <div class="sx-missed sx-f1">${phone}<span>Missed call, 7:42 AM</span></div>
        <div class="sx-msg sx-msg--out sx-f2">Sorry we missed you! How can we help?</div>
        <div class="sx-msg sx-msg--in sx-f3">Can I book for Saturday?</div>
        <div class="sx-toast sx-f4"><span class="sx-dot">1</span><span>New customer in your inbox</span></div>
      </div>`,
  },
  google: {
    role: ["Your business name, address and phone", "Your opening hours", "10 or more photos of your place, team and work", "Your list of services", "Access to your Google account, if you already have a profile"],
    name: 'Google Business setup',
    steps: [
      'We create or claim your Google Business Profile.',
      'We add your hours, photos, services and phone number.',
      'Customers find you on Google Search and Maps.',
      'They tap to call you or get directions.',
    ],
    scene: `
      <div class="sx-search sx-f1"><span class="sx-g">G</span>bakery near me</div>
      <div class="sx-listing sx-f2">
        <span class="sx-pin">${pin}</span>
        <b>Marigold Bakery</b>
        <span class="sx-stars">4.9 <i>★★★★★</i> (128)</span>
        <span class="sx-open sx-f3">Open now until 6 PM</span>
        <div class="sx-actions sx-f4"><span class="sx-btn sx-btn--on">${phone} Call</span><span class="sx-btn">Directions</span></div>
      </div>`,
  },
  websites: {
    role: ["Your logo", "Photos of your place, team and work", "Short videos, if you have them", "Your services and prices", "Your hours, address and phone", "Reviews from happy customers"],
    name: 'Custom websites',
    steps: [
      'A free call about your business.',
      'We design it and you approve it.',
      'We build it, made for phones first.',
      'It goes live with a call button on every page.',
    ],
    scene: `
      <div class="sx-browser">
        <div class="sx-browser__bar"><i></i><i></i><i></i></div>
        <div class="sx-block sx-block--nav sx-f1"></div>
        <div class="sx-block sx-block--hero sx-f2"><span></span><span></span></div>
        <div class="sx-grid sx-f3"><span></span><span></span><span></span></div>
        <div class="sx-call sx-f4">${phone} Call now</div>
      </div>`,
  },
  ordering: {
    role: ["Your menu or product list with prices", "A photo for each item", "Pickup or delivery options", "A Stripe or PayPal account to get paid"],
    name: 'Online ordering',
    steps: [
      'Customers look through your menu or products.',
      'They add what they want to the cart.',
      'They pay online, safely.',
      'You get the order right away.',
    ],
    scene: `
      <div class="sx-product sx-f1"><span class="sx-thumb"></span><div><b>Chocolate cake</b><small>$45</small></div><span class="sx-add">Add</span></div>
      <div class="sx-card sx-f2"><span class="sx-dot">1</span><div><b>Cart</b><small>1 item, $45</small></div></div>
      <div class="sx-card sx-card--ok sx-f3"><span class="sx-ico">${check}</span><div><b>Paid $45</b><small>Card payment</small></div></div>
      <div class="sx-toast sx-f4">${check}<span>New order #128</span></div>`,
  },
  rescue: {
    role: ["The link to your current site", "Login to your current site or host", "Access to your domain", "A list of pages you want to keep"],
    name: 'Website rescue',
    steps: [
      'We copy everything from your old site.',
      'We rebuild it faster and cleaner.',
      'Your old links keep working.',
      'You keep your place on Google.',
    ],
    scene: `
      <div class="sx-old sx-f1"><div class="sx-block"></div><div class="sx-block sx-block--short"></div><small>Old site: slow and broken</small></div>
      <div class="sx-new sx-f2"><div class="sx-block sx-block--hero"><span></span><span></span></div><small>New site: fast on every phone</small></div>
      <div class="sx-toast sx-f3">${check}<span>Old links still work</span></div>
      <div class="sx-toast sx-f4">${check}<span>Same Google ranking</span></div>`,
  },
};

export class ServiceExplainer {
  constructor() {
    this.dialog = this.build();
    document.querySelectorAll('[data-service]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        this.open(el.dataset.service, el);
      });
    });
    const fromHash = window.location.hash.slice(1);
    if (SERVICES[fromHash]) this.open(fromHash);
  }

  build() {
    const d = document.createElement('dialog');
    d.className = 'sx';
    d.setAttribute('aria-labelledby', 'sx-title');
    d.tabIndex = -1;
    d.innerHTML = `
      <button class="sx__close" type="button" aria-label="Close">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
      <div class="sx__scene" aria-hidden="true"></div>
      <div class="sx__text">
        <h2 id="sx-title" class="sx__title"></h2>
        <p class="sx__lead">What happens here:</p>
        <ol class="sx__steps"></ol>
        <div class="sx__role">
          <p class="sx__lead">Your role:</p>
          <p class="sx__role-intro">Send us these and we handle the rest.</p>
          <ul class="sx__role-list"></ul>
        </div>
        <a class="btn btn--primary" href="/contact">Book a free 15-minute call</a>
      </div>`;
    document.body.appendChild(d);
    d.querySelector('.sx__close').addEventListener('click', () => d.close());
    d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
    d.addEventListener('close', () => { if (this.opener) this.opener.focus(); });
    return d;
  }

  open(key, opener = null) {
    const s = SERVICES[key];
    if (!s) return;
    this.opener = opener;
    const d = this.dialog;
    d.querySelector('.sx__title').textContent = s.name;
    d.querySelector('.sx__steps').innerHTML = s.steps.map((t, i) => `<li class="sx-s${i + 1}">${t}</li>`).join('');
    d.querySelector('.sx__role-list').innerHTML = s.role.map((t) => `<li>${t}</li>`).join('');
    const scene = d.querySelector('.sx__scene');
    scene.innerHTML = s.scene;
    scene.dataset.scene = key;
    // Restart the loop from the first frame every time it opens.
    d.classList.remove('is-playing');
    void d.offsetWidth;
    d.classList.add('is-playing');
    if (!d.open) d.showModal();
    d.focus();
  }
}
