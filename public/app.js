/**
 * SJ Naaturals - Frontend Application Logic & API Client
 */

class SalonApp {
  constructor() {
    this.categories = [];
    this.services = [];
    this.stylists = [];
    this.packages = [];
    this.reviews = [];
    this.selectedServices = []; // Cart items

    this.currentCategory = 'all';
    this.currentPackageCategory = 'all';
    this.searchQuery = '';

    // Page Routing State
    this.currentPage = 'home';

    // Hero Carousel State
    this.currentHeroSlide = 0;
    this.heroSlideTimer = null;
    this.heroSlides = [
      {
        src: 'offers/gents-haircut-150.webp',
        title: 'Gents Hair Cut Special @ ₹150 Only'
      },
      {
        src: 'offers/festival-combos.webp',
        title: 'Festival Offers — Spend ₹2000 & Unlock Extra Value'
      },
      {
        src: 'offers/mens-combos.webp',
        title: "Men's Combo 01 @ ₹599 & Combo 02 @ ₹999"
      },
      {
        src: 'offers/hydra-facial-1999.webp',
        title: 'Hydra Facial Festival Offer @ ₹1,999'
      },
      {
        src: 'offers/botox-offer-3999.webp',
        title: 'Botox Treatment Festival Offer @ ₹3,999'
      },
      {
        src: 'offers/kids-haircut.webp',
        title: 'Happy Kids Happy Hair — Kids Hair Cut'
      }
    ];

    // Curated Beauty Blogs & Guides
    this.blogs = [
      {
        id: 'hair-spa',
        tag: 'Hair Care',
        date: 'March 12, 2026',
        title: 'Hair Spa at SJ Naaturals: Repair, Hydrate & Nourish Damaged Hair',
        excerpt: 'Daily pollution, hard water, and chemical styling strip hair of its natural lipid barrier. Discover how our customized restorative hair spa brings dull tresses back to life.',
        content: `<h3>Why Regular Hair Spa is Essential in Coimbatore</h3>
<p>Coimbatore's hot weather, dust, and hard water conditions often leave hair dry, frizzy, and prone to scalp buildup. At <strong>SJ Naaturals Salon</strong> in Sundarapuram, our professional Hair Spa uses genuine L'Oréal Professionnel Serie Expert lipid formulas to intensely nourish each hair strand from cortex to cuticle.</p>
<h4>Benefits of SJ Naaturals Hair Spa:</h4>
<ul>
  <li><strong>Deep Cleansing & Scalp Scrub:</strong> Removes micro-pollutants and stubborn product residue.</li>
  <li><strong>Aromatherapy Scalp Massage:</strong> 25-minute soothing pressure point massage that stimulates micro-circulation and relieves tension.</li>
  <li><strong>Steam Hydration:</strong> Warm micro-mist opens hair scales to absorb conditioning lipids deep into the fiber.</li>
  <li><strong>Smoothing Blowout:</strong> Leaves hair silky, tangle-free, and lustrous for weeks.</li>
</ul>
<p><em>Special Offer:</em> Avail our Hair Spa during festive weeks and receive a complimentary U-Cut or Eyebrow shaping! Visit us at 154 Suguna Complex, Sundarapuram or book online below.</p>`
      },
      {
        id: 'hydra-facial',
        tag: 'Skincare',
        date: 'February 24, 2026',
        title: 'Hydra Facial vs Regular Facial: Why Deep Infusion Works Wonders',
        excerpt: 'Standard facials only treat the outer epidermis. Experience our medical-grade Hydra Facial machine that deeply unclogs pores, extracts blackheads, and infuses multi-peptide serums.',
        content: `<h3>The Science Behind SJ Naaturals Hydra Facial</h3>
<p>Looking for radiant glass skin without downtime or irritation? The <strong>Hydra Facial at SJ Naaturals</strong> is Coimbatore's favorite glow therapy, currently available at our special festival rate of just <strong>₹1,999</strong> (Regular ₹3,500).</p>
<h4>How the 5-Step Treatment Works:</h4>
<ol>
  <li><strong>Vortex Cleansing:</strong> Gentle lactic acid solution loosens dead skin cells and environmental toxins.</li>
  <li><strong>Painless Suction Extraction:</strong> Automated spiral vacuum cleans sebum from clogged pores without painful squeezing or marks.</li>
  <li><strong>Hyaluronic Acid Infusion:</strong> Deep moisture quenching plumps the skin and softens fine lines instantly.</li>
  <li><strong>Ultrasonic Skin Tightening:</strong> Micro-current stimulates collagen renewal for a firmer contour.</li>
  <li><strong>Cryo Cooling Soothing Seal:</strong> Calms sensitive skin and locks in active peptides with an ice-globe massage.</li>
</ol>
<p>Ideal for both men and women preparing for weddings, interviews, or festive gatherings. Book your slot today at Sundarapuram!</p>`
      },
      {
        id: 'mens-grooming',
        tag: "Men's Styling",
        date: 'January 18, 2026',
        title: "Top Men's Styling & Fade Trends in Coimbatore",
        excerpt: 'From classic pompadours to textured drop fades and tailored beard contouring, our certified Toni&Guy trained barbers keep you looking sharp and commanding.',
        content: `<h3>Mastering the Modern Fade at SJ Naaturals</h3>
<p>Grooming is more than a quick haircut — it is your personal signature. At SJ Naaturals Essential Unisex Salon, our men's grooming station is designed with specialized barber chairs, hygienic single-use towels, and precision clippers.</p>
<h4>Signature Men's Combos Available:</h4>
<ul>
  <li><strong>Combo 01 (₹599):</strong> Precision Haircut + Relaxing Aromatherapy Head Massage + Wash.</li>
  <li><strong>Combo 02 (₹999):</strong> Precision Haircut + Sharp Beard Sculpting + Organic Fruit Radiance Facial + Refreshing Wash.</li>
  <li><strong>Flyer Ad Special:</strong> Show our advertisement poster at reception and enjoy a master haircut for just <strong>₹150</strong>!</li>
</ul>
<p>Walk in or reserve your seat online for instant zero-waiting service.</p>`
      },
      {
        id: 'bridal-timeline',
        tag: 'Bridal Studio',
        date: 'January 05, 2026',
        title: 'Bridal Glow Timeline: 3-Month Countdown to Your Dream Wedding',
        excerpt: 'Planning your wedding look? Our bridal directors outline the month-by-month skincare, hair detox, and makeup trial schedule for flawless wedding day radiance.',
        content: `<h3>The Flawless Bride Guide by SJ Naaturals Bridal Studio</h3>
<p>Every bride deserves to look breathtaking on her special day. Our luxury bridal suite at Sundarapuram provides comprehensive pre-bridal therapies and wedding day HD airbrush styling.</p>
<h4>Your 3-Month Bridal Checklist:</h4>
<ul>
  <li><strong>3 Months Before:</strong> Scalp detox, dandruff elimination, and skin pigmentation consultation. Begin bi-weekly hydration facials.</li>
  <li><strong>2 Months Before:</strong> Botoplex or Keratin smoothing therapy, full body polishing, and personalized bridal makeup trial.</li>
  <li><strong>1 Month Before:</strong> O3+ Bridal Radiance facial, luxury pedicure, manicures, and eyebrow arch defining.</li>
  <li><strong>Wedding Week:</strong> Gentle Hydra glow facial, painless organic waxing, traditional Mehendi care, and final saree draping rehearsals.</li>
</ul>
<p>We provide both in-studio VIP bridal dressing suites and on-venue artist travel across Coimbatore, Pollachi, and Tirupur.</p>`
      }
    ];

    // Booking Form State
    this.selectedStylistId = null;
    this.selectedDate = this.getFormattedDate(new Date());
    this.selectedTimeSlot = '11:00 AM';

    this.galleryItems = [];
    this.searchTimeout = null;
  }

  async init() {
    console.log('✨ Initializing SJ Naaturals Web Platform...');
    await this.loadInitialData();
    this.renderAll();
    this.initHeroCarousel();
    this.initRouter();
    this.initLazyMap();

    if (window.location.hash === '#admin' || window.location.hash === '#login') {
      window.location.href = '/admin';
      return;
    }

    // Initialize Home Page Video Reels
    setTimeout(() => {
      this.setupVideoTracker('homeVideo1', 'progressBarHome1', 'homePlayOverlay1');
      this.setupVideoTracker('homeVideo2', 'progressBarHome2', 'homePlayOverlay2');
    }, 200);
  }

  // -------------------------------------------------------------
  // DATA FETCHING (REST API)
  // -------------------------------------------------------------
  async loadInitialData() {
    try {
      const [catRes, srvRes, styRes, pkgRes, revRes, galRes] = await Promise.all([
        fetch('/api/categories').then(r => r.json()),
        fetch('/api/services').then(r => r.json()),
        fetch('/api/stylists').then(r => r.json()),
        fetch('/api/packages').then(r => r.json()),
        fetch('/api/reviews').then(r => r.json()),
        fetch('/api/gallery').then(r => r.json()).catch(() => ({ success: false, data: [] }))
      ]);

      if (catRes.success) this.categories = catRes.data;
      if (srvRes.success) this.services = srvRes.data;
      if (styRes.success) this.stylists = styRes.data;
      if (pkgRes.success) this.packages = pkgRes.data;
      if (revRes.success) this.reviews = revRes.data;
      if (galRes && galRes.success) this.galleryItems = galRes.data;
    } catch (err) {
      console.error('Failed to load initial data:', err);
      this.showToast('⚠️ Could not connect to salon server. Please check connection.');
    }
  }

  // -------------------------------------------------------------
  // RENDERING FUNCTIONS
  // -------------------------------------------------------------
  renderAll() {
    this.renderCategories();
    this.renderServices();
    this.renderPackages();
    this.renderStylists();
    this.renderReviews();
    this.updateCartPill();
  }

  renderCategories() {
    const container = document.getElementById('categoryTabsContainer');
    if (!container) return;

    let html = `
      <button class="cat-btn ${this.currentCategory === 'all' ? 'active' : ''}" onclick="app.setCategory('all')">
        <span>All Services</span>
      </button>
    `;

    this.categories.forEach(cat => {
      const isActive = this.currentCategory === cat.slug;
      html += `
        <button class="cat-btn ${isActive ? 'active' : ''}" onclick="app.setCategory('${cat.slug}')">
          <span>${cat.name}</span>
        </button>
      `;
    });

    container.innerHTML = html;
  }

  renderServices() {
    const container = document.getElementById('servicesGridContainer');
    if (!container) return;

    let filtered = this.services;

    // Filter by Category
    if (this.currentCategory !== 'all') {
      filtered = filtered.filter(s => s.category_slug === this.currentCategory);
    }

    // Filter by Search Query
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      filtered = filtered.filter(s =>
        s.name.toLowerCase().includes(q) ||
        (s.description && s.description.toLowerCase().includes(q))
      );
    }

    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: var(--text-muted);">
          <h3>No services found matching "${this.searchQuery}"</h3>
          <p style="margin-top: 8px;">Try searching for "haircut", "facial", "keratin", or "pedicure".</p>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map(service => {
      const isSelected = this.selectedServices.some(s => s.id === service.id);
      return `
        <div class="service-card">
          <div>
            <div class="service-card-header">
              <h3 class="service-title">${service.name}</h3>
              ${service.is_popular ? '<span class="popular-badge">Popular</span>' : ''}
              ${service.is_bridal ? '<span class="popular-badge" style="background: #FCE7F3; color: #BE185D;">Bridal</span>' : ''}
            </div>
            <p class="service-desc">${service.description || ''}</p>
          </div>

          <div class="service-meta-row">
            <div class="service-price-block">
              <div class="price">₹${service.price.toLocaleString('en-IN')}</div>
              <div class="duration">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <span>${service.duration_min} mins</span>
              </div>
            </div>

            <button class="btn-add-service ${isSelected ? 'added' : ''}" onclick="app.toggleServiceInCart(${service.id})">
              ${isSelected ? '<span>✓ Added</span>' : '<span>+ Add</span>'}
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  renderPackages() {
    const container = document.getElementById('packagesGridContainer');
    if (!container) return;

    let filtered = this.packages;
    if (this.currentPackageCategory && this.currentPackageCategory !== 'all') {
      filtered = filtered.filter(p => p.category === this.currentPackageCategory);
    }

    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">
          <p>No offers found in this category.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map(pkg => {
      const waMsg = encodeURIComponent(
        `✨ *SJ Naaturals Special Offer Claim*\n` +
        `📍 Sundarapuram, Coimbatore Branch\n` +
        `━━━━━━━━━━━━━━━━━━\n` +
        `• *Offer:* ${pkg.title}\n` +
        `• *Offer Price:* ₹${pkg.offer_price}\n` +
        `Please confirm my slot for this offer!`
      );
      const waLink = `https://wa.me/919443846106?text=${waMsg}`;

      return `
        <div class="package-card ${pkg.image_url ? 'has-poster' : ''}">
          ${pkg.badge ? `<span class="package-badge">${pkg.badge}</span>` : ''}

          ${pkg.image_url ? `
            <div class="package-poster-wrap" onclick="app.viewPoster('${pkg.image_url}', '${pkg.title}')" title="Click to view full flyer">
              <img src="${pkg.image_url}" alt="${pkg.title}" class="package-poster-img" width="400" height="250" loading="lazy" style="aspect-ratio: 16/10; object-fit: cover;">
              <div class="poster-zoom-overlay">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
                <span>Tap to View Flyer</span>
              </div>
            </div>
          ` : ''}

          <div class="package-card-content">
            <h3 class="package-title">${pkg.title}</h3>
            <p class="package-desc">${pkg.description}</p>

            <div class="package-pricing">
              <span class="curr-price">₹${pkg.offer_price.toLocaleString('en-IN')}</span>
              <span class="orig-price">₹${pkg.original_price.toLocaleString('en-IN')}</span>
              <span class="disc-tag">${pkg.discount_pct}% OFF</span>
            </div>

            <ul class="package-list">
              ${(pkg.includes || []).map(item => `
                <li>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  <span>${item}</span>
                </li>
              `).join('')}
            </ul>

            <div class="package-actions-row">
              <button class="btn-book-package" onclick="app.bookPackageDirectly(${pkg.id})">
                Book Offer
              </button>
              <a href="${waLink}" target="_blank" class="btn-claim-whatsapp" title="Claim on WhatsApp" aria-label="Claim offer on WhatsApp">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.2.662.591 1.221.774 1.394.86.173.086.275.072.376-.044.101-.116.433-.506.549-.68.116-.173.231-.145.39-.086s1.011.477 1.184.564.289.13.332.202c.043.073.043.42-.101.825z"/></svg>
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  setPackageCategory(cat) {
    this.currentPackageCategory = cat;
    const buttons = document.querySelectorAll('#packageTabsContainer .cat-btn');
    buttons.forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-pkg-cat') === cat);
    });
    this.renderPackages();
  }

  viewPoster(src, title) {
    const modal = document.getElementById('posterModalOverlay');
    const img = document.getElementById('posterModalImage');
    if (modal && img) {
      img.src = src;
      img.alt = title;
      modal.classList.add('active');
    }
  }

  closePosterModal() {
    const modal = document.getElementById('posterModalOverlay');
    if (modal) modal.classList.remove('active');
  }

  openLightbox(src, title, desc, isVideo) {
    const modal = document.getElementById('galleryLightboxModal');
    const wrapper = document.getElementById('lightboxMediaWrapper');
    const titleEl = document.getElementById('lightboxTitle');
    const descEl = document.getElementById('lightboxDesc');
    const waBtn = document.getElementById('lightboxWaBtn');
    if (!modal || !wrapper) return;

    if (isVideo) {
      wrapper.innerHTML = `
        <video src="${src}" controls autoplay playsinline style="max-width: 100%; max-height: 100%; object-fit: contain;"></video>
      `;
    } else {
      wrapper.innerHTML = `
        <img src="${src}" alt="${title || 'Style Creation'}" style="max-width: 100%; max-height: 100%; object-fit: contain;">
      `;
    }

    if (titleEl) titleEl.innerText = title || 'Style Creation';
    if (descEl) descEl.innerText = desc || 'SJ Naaturals Master Creation • Sundarapuram';
    if (waBtn) {
      const q = encodeURIComponent(`Hi SJ Naaturals, I am interested in this look from your salon gallery: "${title}". Can I book an appointment with your master stylist?`);
      waBtn.href = `https://wa.me/919443846106?text=${q}`;
    }

    modal.classList.add('active');
  }

  closeLightbox() {
    const modal = document.getElementById('galleryLightboxModal');
    const wrapper = document.getElementById('lightboxMediaWrapper');
    if (modal) {
      modal.classList.remove('active');
      if (wrapper) wrapper.innerHTML = '';
    }
  }

  filterGallery(cat) {
    this.currentGalleryFilter = cat;
    const buttons = document.querySelectorAll('.gallery-filter-btn');
    buttons.forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-gallery-filter') === cat);
    });

    const cards = document.querySelectorAll('.gallery-card[data-category]');
    cards.forEach(card => {
      const cardCats = (card.getAttribute('data-category') || '').split(' ');
      if (cat === 'all' || cardCats.includes(cat)) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  }

  toggleVideoPlay(videoElId, overlayBtnId, posterId) {
    const video = document.getElementById(videoElId);
    const overlay = document.getElementById(overlayBtnId);
    const poster = posterId ? document.getElementById(posterId) : null;
    const container = video ? video.closest('.reel-video-container') : null;
    if (!video) return;

    if (video.paused) {
      document.querySelectorAll('video').forEach(v => {
        if (v !== video && !v.closest('#galleryLightboxModal')) {
          v.pause();
          const otherOverlay = v.parentElement ? v.parentElement.querySelector('.reel-play-center') : null;
          if (otherOverlay) otherOverlay.classList.remove('playing');
        }
      });
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.then(() => {
          if (overlay) overlay.classList.add('playing');
          if (poster) poster.classList.add('hidden');
          if (container) container.classList.add('is-playing');
        }).catch(e => {
          console.log('Unmuted playback prevented, playing muted:', e);
          video.muted = true;
          video.play().then(() => {
            if (overlay) overlay.classList.add('playing');
            if (poster) poster.classList.add('hidden');
            if (container) container.classList.add('is-playing');
          });
        });
      }
    } else {
      video.pause();
      if (overlay) overlay.classList.remove('playing');
    }
  }

  toggleVideoSound(videoElId, soundBtnId) {
    const video = document.getElementById(videoElId);
    const soundBtn = document.getElementById(soundBtnId);
    if (!video) return;

    video.muted = !video.muted;
    if (soundBtn) {
      if (video.muted) {
        soundBtn.innerHTML = '🔇 Sound Off';
        soundBtn.classList.remove('unmuted');
      } else {
        soundBtn.innerHTML = '🔊 Sound On';
        soundBtn.classList.add('unmuted');
      }
    }
  }

  setupVideoTracker(videoElId, progressId, overlayId) {
    const video = document.getElementById(videoElId);
    const progress = document.getElementById(progressId);
    const overlay = document.getElementById(overlayId);
    if (!video) return;

    video.addEventListener('timeupdate', () => {
      if (progress && video.duration) {
        progress.style.width = ((video.currentTime / video.duration) * 100) + '%';
      }
    });

    video.addEventListener('play', () => {
      if (overlay) overlay.classList.add('playing');
    });

    video.addEventListener('pause', () => {
      if (overlay) overlay.classList.remove('playing');
    });

    video.addEventListener('ended', () => {
      if (overlay) overlay.classList.remove('playing');
      if (progress) progress.style.width = '0%';
    });
  }

  renderStylists() {
    const container = document.getElementById('stylistsGridContainer');
    if (!container) return;

    container.innerHTML = this.stylists.map(stylist => {
      return `
        <div class="stylist-card">
          <div class="stylist-avatar">${stylist.avatar_initials}</div>
          <h4>${stylist.name}</h4>
          <p class="title">${stylist.title}</p>
          <div class="stylist-meta">
            <span>⭐ ${stylist.rating} / 5.0</span>
            <span>✂️ ${stylist.experience_years}+ Yrs Exp</span>
          </div>
          <p style="font-size: 0.8rem; color: var(--text-muted); margin-top: 10px;">${stylist.specialty}</p>
        </div>
      `;
    }).join('');
  }

  renderReviews() {
    const container = document.getElementById('reviewsGridContainer');
    if (!container) return;

    container.innerHTML = this.reviews.slice(0, 4).map(rev => {
      const stars = '★'.repeat(rev.rating) + '☆'.repeat(5 - rev.rating);
      return `
        <div class="review-card">
          <div>
            <div class="review-header">
              <span class="review-stars">${stars}</span>
              ${rev.verified ? '<span class="verified-badge">Verified Visit</span>' : ''}
            </div>
            <p class="review-comment">"${rev.comment}"</p>
          </div>
          <div>
            <div class="review-author">${rev.customer_name}</div>
            <div class="review-service">${rev.service_name || 'Salon Client'}</div>
          </div>
        </div>
      `;
    }).join('');
  }

  // -------------------------------------------------------------
  // CART / SELECTED SERVICES INTERACTION
  // -------------------------------------------------------------
  toggleServiceInCart(serviceId) {
    const service = this.services.find(s => s.id === serviceId);
    if (!service) return;

    const existingIdx = this.selectedServices.findIndex(s => s.id === serviceId);
    if (existingIdx >= 0) {
      this.selectedServices.splice(existingIdx, 1);
      this.showToast(`Removed "${service.name}" from your appointment list`);
    } else {
      this.selectedServices.push(service);
      this.showToast(`Added "${service.name}" (₹${service.price})`);
    }

    this.renderServices();
    this.updateCartPill();
  }

  updateCartPill() {
    const badge = document.getElementById('cartCountBadge');
    const totalText = document.getElementById('cartTotalText');
    const count = this.selectedServices.length;
    const total = this.selectedServices.reduce((sum, s) => sum + s.price, 0);

    if (badge) badge.innerText = count;
    if (totalText) totalText.innerText = count > 0 ? `₹${total.toLocaleString('en-IN')}` : '₹0';
  }

  setCategory(slug) {
    this.currentCategory = slug;
    this.renderCategories();
    this.renderServices();
  }

  handleSearch(val) {
    clearTimeout(this.searchTimeout);
    this.searchTimeout = setTimeout(() => {
      this.searchQuery = val;
      this.renderServices();
    }, 200);
  }

  bookPackageDirectly(packageId) {
    const pkg = this.packages.find(p => p.id === packageId);
    if (!pkg) return;

    // Pick top matching services or add placeholder
    const firstTwoServices = this.services.slice(0, 2);
    this.selectedServices = [...firstTwoServices];
    this.updateCartPill();
    this.renderServices();
    this.openBookingModal();
    this.showToast(`Selected "${pkg.title}"! Complete your date and time.`);
  }

  bookBridalConsultation() {
    const bridalService = this.services.find(s => s.is_bridal) || this.services[0];
    if (bridalService && !this.selectedServices.some(s => s.id === bridalService.id)) {
      this.selectedServices.push(bridalService);
    }
    this.updateCartPill();
    this.renderServices();
    this.openBookingModal();
  }

  // -------------------------------------------------------------
  // BOOKING WIZARD MODAL
  // -------------------------------------------------------------
  openBookingModal(serviceInput = null) {
    const modal = document.getElementById('bookingModalOverlay');
    if (!modal) return;

    if (serviceInput) {
      let foundService = null;
      if (typeof serviceInput === 'number') {
        foundService = this.services.find(s => s.id === serviceInput);
      } else if (typeof serviceInput === 'string') {
        const lower = serviceInput.toLowerCase();
        foundService = this.services.find(s => s.name.toLowerCase().includes(lower) || (s.category_name && s.category_name.toLowerCase().includes(lower)));
      }
      if (foundService) {
        this.selectedServices = [foundService];
        this.updateCartPill();
      }
    }

    this.renderBookingModalContent();
    modal.classList.add('active');
  }

  addServiceToBooking(serviceId) {
    if (!serviceId) return;
    const s = this.services.find(item => item.id === parseInt(serviceId, 10));
    if (s && !this.selectedServices.some(item => item.id === s.id)) {
      this.selectedServices.push(s);
      this.updateCartPill();
      this.renderBookingModalContent();
    }
  }

  removeServiceFromBooking(serviceId) {
    this.selectedServices = this.selectedServices.filter(s => s.id !== parseInt(serviceId, 10));
    this.updateCartPill();
    this.renderBookingModalContent();
  }

  closeBookingModal() {
    const modal = document.getElementById('bookingModalOverlay');
    if (modal) modal.classList.remove('active');
  }

  renderBookingModalContent() {
    const container = document.getElementById('bookingModalContent');
    if (!container) return;

    const totalAmount = this.selectedServices.reduce((sum, s) => sum + s.price, 0);
    const totalDuration = this.selectedServices.reduce((sum, s) => sum + s.duration_min, 0);

    const dates = this.getNextDays(7);
    const selDateObj = this.selectedDate ? new Date(this.selectedDate + 'T00:00:00') : new Date();
    const isWeekend = selDateObj.getDay() === 0 || selDateObj.getDay() === 6;
    const slots = isWeekend ? [
      '08:00 AM', '09:00 AM', '10:30 AM', '11:30 AM', '01:00 PM',
      '02:30 PM', '04:00 PM', '05:30 PM', '07:00 PM', '08:00 PM'
    ] : [
      '09:00 AM', '10:30 AM', '11:30 AM', '01:00 PM',
      '02:30 PM', '04:00 PM', '05:30 PM', '07:00 PM', '08:00 PM'
    ];

    container.innerHTML = `
      <form id="appointmentForm" onsubmit="app.handleBookingSubmit(event)">
        <!-- Selected Services Summary -->
        ${this.selectedServices.length === 0 ? `
          <div class="selected-services-summary" style="background: #FAF5FC; border: 1.5px dashed var(--primary); padding: 18px; border-radius: 8px; margin-bottom: 20px;">
            <div style="font-weight: 700; margin-bottom: 6px; color: var(--primary); font-size: 0.98rem;">
              ✂️ Step 1: Select Your Service or Package
            </div>
            <label for="modalServicePicker" style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 12px; display: block; font-weight: 600;">Choose the exact service you want before locking your time slot:</label>
            <select class="form-select" id="modalServicePicker" onchange="app.addServiceToBooking(this.value)" style="border: 1.5px solid var(--primary); font-weight: 600; width: 100%;" aria-label="Select salon service to add">
              <option value="">-- Click to Select Service / Package --</option>
              ${this.services.map(s => `
                <option value="${s.id}">${s.name} — ₹${s.price.toLocaleString('en-IN')} (${s.duration_min} mins)</option>
              `).join('')}
            </select>
          </div>
        ` : `
          <div class="selected-services-summary" style="margin-bottom: 20px;">
            <div style="font-weight: 700; margin-bottom: 10px; color: var(--primary); font-size: 0.95rem;">
              Selected Services (${this.selectedServices.length}):
            </div>
            ${this.selectedServices.map(s => `
              <div class="selected-item-row" style="display: flex; justify-content: space-between; align-items: center; padding: 7px 0; border-bottom: 1px solid #F0E6F3;">
                <div>
                  <strong style="color: var(--text-dark);">${s.name}</strong>
                  <span style="color: var(--text-muted); font-size: 0.8rem; margin-left: 4px;">(${s.duration_min} mins)</span>
                </div>
                <div style="display: flex; align-items: center; gap: 10px;">
                  <span style="font-weight: 700; color: var(--primary);">₹${s.price.toLocaleString('en-IN')}</span>
                  <button type="button" onclick="app.removeServiceFromBooking(${s.id})" title="Remove service" style="background: none; border: none; color: #EF4444; font-size: 1.1rem; cursor: pointer; padding: 2px 6px;">✕</button>
                </div>
              </div>
            `).join('')}
            
            <div style="margin-top: 10px; display: flex; align-items: center; gap: 8px;">
              <label for="modalAddMoreServices" class="sr-only">Add another service</label>
              <select id="modalAddMoreServices" class="form-select" style="padding: 7px 10px; font-size: 0.85rem; flex: 1;" onchange="if(this.value){ app.addServiceToBooking(this.value); this.value=''; }" aria-label="Select additional salon service">
                <option value="">+ Add another service / combo...</option>
                ${this.services.filter(s => !this.selectedServices.some(sel => sel.id === s.id)).map(s => `
                  <option value="${s.id}">${s.name} — ₹${s.price.toLocaleString('en-IN')}</option>
                `).join('')}
              </select>
            </div>

            <div class="summary-total-row" style="margin-top: 12px; font-weight: 800; font-size: 1.1rem; color: var(--primary); display: flex; justify-content: space-between; border-top: 1.5px solid #E6D2EC; padding-top: 10px;">
              <span>Total (${totalDuration} mins est.)</span>
              <span>₹${totalAmount.toLocaleString('en-IN')}</span>
            </div>
          </div>
        `}

        <!-- Stylist Preference -->
        <div class="form-group">
          <label for="bookingStylist" class="form-label">Preferred Stylist / Aesthetician</label>
          <select id="bookingStylist" class="form-select" aria-label="Preferred stylist or aesthetician">
            <option value="">Any Available Specialist (Recommended for fast slot)</option>
            ${this.stylists.map(st => `
              <option value="${st.id}">${st.name} — ${st.title}</option>
            `).join('')}
          </select>
        </div>

        <!-- Date Selection -->
        <div class="form-group">
          <label class="form-label">Appointment Date</label>
          <div style="display: flex; gap: 8px; overflow-x: auto; padding-bottom: 6px;">
            ${dates.map((d, idx) => `
              <button type="button" 
                class="time-slot-btn ${this.selectedDate === d.iso ? 'active' : ''}" 
                style="flex-shrink: 0; min-width: 80px;"
                onclick="app.selectBookingDate('${d.iso}')">
                <div style="font-size: 0.75rem;">${d.day}</div>
                <div style="font-weight: 800; font-size: 1rem;">${d.date}</div>
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Time Slot Selection -->
        <div class="form-group">
          <label class="form-label">Select Time Slot</label>
          <div class="time-slots-grid">
            ${slots.map(slot => `
              <button type="button" 
                class="time-slot-btn ${this.selectedTimeSlot === slot ? 'active' : ''}" 
                onclick="app.selectBookingTime('${slot}')">
                ${slot}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Customer Details -->
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
          <div class="form-group">
            <label for="custName" class="form-label">Your Full Name *</label>
            <input type="text" id="custName" class="form-input" placeholder="e.g. Shalini Roy" aria-label="Your full name" required>
          </div>
          <div class="form-group">
            <label for="custPhone" class="form-label">WhatsApp / Phone Number *</label>
            <input type="tel" id="custPhone" class="form-input" placeholder="e.g. 9876543210" pattern="[0-9]{10}" aria-label="WhatsApp or mobile number" required>
          </div>
        </div>

        <div class="form-group">
          <label for="custEmail" class="form-label">Email Address (Optional)</label>
          <input type="email" id="custEmail" class="form-input" placeholder="name@example.com" aria-label="Email address (optional)">
        </div>

        <div class="form-group">
          <label for="custNotes" class="form-label">Special Request or Skin/Hair Concern (Optional)</label>
          <textarea id="custNotes" class="form-textarea" rows="2" placeholder="e.g. Need low-chemical products, first time keratin, etc." aria-label="Special requests or skin/hair notes"></textarea>
        </div>

        <button type="submit" class="btn-primary" style="width: 100%; justify-content: center; padding: 16px; font-size: 1.05rem;">
          <span>Confirm & Lock Appointment</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
        </button>
      </form>
    `;
  }

  selectBookingDate(dateIso) {
    this.selectedDate = dateIso;
    this.renderBookingModalContent();
  }

  selectBookingTime(slot) {
    this.selectedTimeSlot = slot;
    this.renderBookingModalContent();
  }

  async handleBookingSubmit(event) {
    event.preventDefault();

    const name = document.getElementById('custName').value.trim();
    const phone = document.getElementById('custPhone').value.trim();
    const email = document.getElementById('custEmail').value.trim();
    const notes = document.getElementById('custNotes').value.trim();
    const stylistIdVal = document.getElementById('bookingStylist').value;
    const stylist_id = stylistIdVal ? parseInt(stylistIdVal, 10) : null;

    if (!name || !phone) {
      this.showToast('Please enter your name and 10-digit phone number');
      return;
    }

    const payload = {
      customer_name: name,
      customer_phone: phone,
      customer_email: email,
      service_ids: this.selectedServices.map(s => s.id),
      stylist_id: stylist_id,
      booking_date: this.selectedDate,
      time_slot: this.selectedTimeSlot,
      notes: notes
    };

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();

      if (data.success) {
        this.renderBookingSuccessScreen(data.data);
        // Clear cart
        this.selectedServices = [];
        this.updateCartPill();
        this.renderServices();
      } else {
        alert(data.error || 'Failed to submit booking');
      }
    } catch (err) {
      console.error('Booking failed:', err);
      alert('Network error while saving appointment. Please try again.');
    }
  }

  renderBookingSuccessScreen(booking) {
    const container = document.getElementById('bookingModalContent');
    if (!container) return;

    container.innerHTML = `
      <div class="booking-success-box">
        <div class="booking-success-icon">✓</div>
        <h3 style="font-size: 1.6rem; color: var(--primary-dark); margin-bottom: 6px;">Appointment Confirmed!</h3>
        <p style="color: var(--text-muted);">Thank you, <strong>${booking.customer_name}</strong>. We have reserved your slot.</p>

        <div class="booking-code-pill">
          Booking ID: ${booking.booking_code}
        </div>

        <div style="background: var(--surface-alt); border-radius: var(--radius-sm); padding: 16px; margin-bottom: 24px; text-align: left; font-size: 0.9rem; border: 1px solid var(--border-light);">
          <div style="margin-bottom: 6px;"><strong>Date & Time:</strong> ${booking.booking_date} at ${booking.time_slot}</div>
          <div style="margin-bottom: 6px;"><strong>Services:</strong> ${booking.services.map(s => s.name).join(', ')}</div>
          <div style="margin-bottom: 6px;"><strong>Total Payable at Salon:</strong> ₹${booking.total_amount.toLocaleString('en-IN')}</div>
          <div><strong>Estimated Duration:</strong> ~${booking.total_duration_min} minutes</div>
        </div>

        <div style="display: flex; flex-direction: column; gap: 12px;">
          <a href="${booking.whatsapp_url}" target="_blank" class="btn-whatsapp-hero" style="justify-content: center; width: 100%;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.2.662.591 1.221.774 1.394.86.173.086.275.072.376-.044.101-.116.433-.506.549-.68.116-.173.231-.145.39-.086s1.011.477 1.184.564.289.13.332.202c.043.073.043.42-.101.825z"/></svg>
            <span>Send Details to Reception via WhatsApp</span>
          </a>
          <button class="btn-secondary" onclick="app.closeBookingModal()" style="width: 100%; justify-content: center;">
            Done & Return to Homepage
          </button>
        </div>
      </div>
    `;
  }

  // -------------------------------------------------------------
  // REVIEWS MODAL
  // -------------------------------------------------------------
  openReviewModal() {
    const modal = document.getElementById('reviewModalOverlay');
    if (modal) modal.classList.add('active');
  }

  closeReviewModal() {
    const modal = document.getElementById('reviewModalOverlay');
    if (modal) modal.classList.remove('active');
  }

  async submitReview(event) {
    event.preventDefault();
    const name = document.getElementById('reviewAuthor').value.trim();
    const service = document.getElementById('reviewService').value.trim();
    const rating = document.getElementById('reviewRating').value;
    const comment = document.getElementById('reviewComment').value.trim();

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer_name: name,
          service_name: service,
          rating: Number(rating),
          comment: comment
        })
      });
      const data = await res.json();

      if (data.success) {
        this.closeReviewModal();
        this.showToast('🎉 Thank you for reviewing SJ Naaturals!');
        // Refresh reviews
        const revRes = await fetch('/api/reviews').then(r => r.json());
        if (revRes.success) {
          this.reviews = revRes.data;
          this.renderReviews();
        }
      }
    } catch (err) {
      alert('Could not submit review. Please try again.');
    }
  }

  // -------------------------------------------------------------
  // HERO PROMO CAROUSEL LOGIC
  // -------------------------------------------------------------
  initHeroCarousel() {
    const track = document.getElementById('heroCarouselTrack');
    if (!track || track.children.length === 0) {
      this.renderHeroCarousel();
    }
    this.startCarouselAutoplay();
    this.updateHeroCarouselPosition();
  }

  renderHeroCarousel() {
    const track = document.getElementById('heroCarouselTrack');
    const dotsContainer = document.getElementById('heroCarouselDots');
    if (!track) return;

    track.innerHTML = this.heroSlides.map((slide, idx) => `
      <div class="hero-carousel-slide" onclick="app.viewPoster('${slide.src}', '${slide.title}')" title="${slide.title}">
        <img src="${slide.src}" alt="${slide.title}" width="800" height="450" ${idx === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} style="aspect-ratio: 16/9; object-fit: contain;">
      </div>
    `).join('');

    if (dotsContainer) {
      dotsContainer.innerHTML = this.heroSlides.map((_, idx) => `
        <div class="carousel-dot ${idx === this.currentHeroSlide ? 'active' : ''}" onclick="app.setHeroSlide(${idx})"></div>
      `).join('');
    }

    this.updateHeroCarouselPosition();
  }

  initLazyMap() {
    const wrap = document.getElementById('mapIframeWrap');
    if (!wrap) return;
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            this.loadInteractiveMap();
            observer.disconnect();
          }
        });
      }, { rootMargin: '250px' });
      observer.observe(wrap);
    }
  }

  loadInteractiveMap() {
    const wrap = document.getElementById('mapIframeWrap');
    if (!wrap || wrap.querySelector('iframe')) return;
    wrap.innerHTML = '<iframe src="https://www.openstreetmap.org/export/embed.html?bbox=76.9630%2C10.9500%2C76.9820%2C10.9650&amp;layer=mapnik&amp;marker=10.9576%2C76.9723" title="SJ Naaturals Salon Google Maps & OpenStreetMap Location in Sundarapuram, Coimbatore" loading="lazy" referrerpolicy="no-referrer-when-downgrade" style="border: 0; width: 100%; height: 100%; min-height: 380px;"></iframe>';
  }

  setHeroSlide(index) {
    this.currentHeroSlide = (index + this.heroSlides.length) % this.heroSlides.length;
    this.updateHeroCarouselPosition();
  }

  nextHeroSlide() {
    this.setHeroSlide(this.currentHeroSlide + 1);
  }

  prevHeroSlide() {
    this.setHeroSlide(this.currentHeroSlide - 1);
  }

  updateHeroCarouselPosition() {
    const track = document.getElementById('heroCarouselTrack');
    const dots = document.querySelectorAll('#heroCarouselDots .carousel-dot');
    if (track) {
      track.style.transform = `translateX(-${this.currentHeroSlide * 100}%)`;
    }
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === this.currentHeroSlide);
    });
  }

  startCarouselAutoplay() {
    clearInterval(this.heroSlideTimer);
    this.heroSlideTimer = setInterval(() => {
      this.nextHeroSlide();
    }, 4500);
  }

  // -------------------------------------------------------------
  // MULTI-PAGE ROUTER & NAVIGATION
  // -------------------------------------------------------------
  initRouter() {
    window.addEventListener('hashchange', () => this.handleHashChange());
    this.handleHashChange();
  }

  handleHashChange() {
    const rawPath = window.location.pathname.replace(/^\/+|\/+$/g, '').trim();
    const rawHash = window.location.hash.replace(/^#/, '').trim();
    const target = rawHash || rawPath;
    const validSubpages = ['timeline', 'offers', 'gallery', 'map', 'contact', 'faq', 'store'];

    if (target === 'admin' || target === 'login') {
      window.location.href = '/admin';
      return;
    }

    if (!target || target === 'home') {
      this.navigateToPage('home');
    } else if (validSubpages.includes(target)) {
      this.navigateToPage(target);
    } else {
      // Anchored section on the home page (e.g. #packages, #bridal, #reviews)
      this.navigateToPage('home', rawHash || target);
    }
  }

  navigateToPage(pageKey, scrollTarget = null) {
    this.currentPage = pageKey;

    const clientView = document.getElementById('clientMainView');
    if (clientView) clientView.style.display = 'block';

    // Highlight active nav item
    document.querySelectorAll('.nav-links a').forEach(a => {
      const href = a.getAttribute('href') || '';
      const targetKey = href.replace(/^#/, '');
      const isMatch = (targetKey === pageKey) || (pageKey === 'home' && (href === '#home' || href === '#'));
      a.classList.toggle('active', isMatch);
    });

    const homeView = document.getElementById('homePageView');
    const subView = document.getElementById('subPageView');

    if (pageKey === 'home') {
      if (homeView) homeView.style.display = 'block';
      if (subView) subView.classList.add('hidden');
      if (scrollTarget) {
        setTimeout(() => {
          const targetEl = document.getElementById(scrollTarget);
          if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
        }, 50);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      if (homeView) homeView.style.display = 'none';
      if (subView) {
        subView.classList.remove('hidden');
        this.renderSubpage(pageKey);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // -------------------------------------------------------------
  // DEDICATED SUBPAGE RENDERER
  // -------------------------------------------------------------
  renderSubpage(pageKey) {
    const subContainer = document.getElementById('subPageContainer');
    if (!subContainer) return;

    let title = "";
    let subtitle = "";
    let contentHtml = "";

    switch (pageKey) {
      case 'timeline':
        title = "Social Timeline";
        subtitle = "Real client transformations, hair spas & bridal glows at #Sundarapuram_SJNaaturals";
        contentHtml = this.renderTimelineSubpage();
        break;
      case 'offers':
        title = "Exclusive Offers & Combos";
        subtitle = "Show these flyers at our Sundarapuram reception to claim exclusive discounts";
        contentHtml = this.renderOffersSubpage();
        break;
      case 'gallery':
        title = "Salon & Lookbook Gallery";
        subtitle = "Explore our premium unisex ambience, hair styling masterpieces, and bridal suites";
        contentHtml = this.renderGallerySubpage();
        break;
      case 'map':
        title = "Directions & Map Location";
        subtitle = "Located conveniently at Suguna Complex on Pollachi Main Road, Sundarapuram";
        contentHtml = this.renderMapSubpage();
        break;
      case 'contact':
        title = "Contact Us & Appointments";
        subtitle = "Reach our reception via phone, WhatsApp, or instant online message";
        contentHtml = this.renderContactSubpage();
        break;
      case 'faq':
        title = "Frequently Asked Questions";
        subtitle = "Everything you need to know about our salon services, hygiene standards, and appointments";
        contentHtml = this.renderFaqSubpage();
        break;
      case 'store':
        title = "SJ Naaturals Salon Store";
        subtitle = "100% Genuine L'Oréal Professionnel, O3+ products and festive gift vouchers";
        contentHtml = this.renderStoreSubpage();
        break;
      default:
        this.navigateToPage('home');
        return;
    }

    subContainer.innerHTML = `
      <!-- Breadcrumbs Bar -->
      <div class="breadcrumbs-bar" style="margin: 0 0 24px 0; border-radius: 8px; border: 1px solid #EBE0EF;">
        <div class="breadcrumbs-inner" style="padding: 0 10px;">
          <a href="#home" onclick="app.navigateToPage('home'); return false;">Home</a>
          <span class="sep">/</span>
          <a href="#map" onclick="app.navigateToPage('map'); return false;">SJ Naaturals Sundarapuram</a>
          <span class="sep">/</span>
          <span class="current">${title}</span>
        </div>
      </div>

      <!-- Branch Quick Profile Bar -->
      <div class="subpage-branch-bar" style="background: #fff; border: 1.5px solid #E6D2EC; border-radius: var(--radius-md); padding: 22px 26px; margin-bottom: 30px; box-shadow: 0 8px 24px rgba(74, 14, 78, 0.06); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 20px;">
        <div style="max-width: 650px;">
          <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 8px; flex-wrap: wrap;">
            <span class="store-status-pill" style="margin-bottom: 0;">
              <span class="store-status-dot"></span>
              Open Today • Mon–Fri: 9:00 AM – 9:00 PM | Sat–Sun: 8:00 AM – 9:00 PM
            </span>
            <span style="color: var(--gold-dark); font-weight: 700; font-size: 0.88rem;">★ 4.9 (850+ Google Reviews)</span>
          </div>
          <h2 style="color: var(--primary); font-size: 1.5rem; font-family: 'Playfair Display', serif; margin-bottom: 4px;">SJ Naaturals — Essential Unisex Exclusive Salon</h2>
          <p style="color: var(--text-body); font-size: 0.9rem; line-height: 1.6;">
            📍 No 154, Suguna Complex, Pollachi Main Road, Sundarapuram, Coimbatore - 641024<br>
            📞 <strong>0422 - 4364411, 4374411</strong> | 💬 WhatsApp: <strong>+91 94438 46106</strong>
          </p>
        </div>
        <div style="display: flex; gap: 10px; flex-wrap: wrap;">
          <button class="btn-primary" onclick="app.openBookingModal()" style="padding: 11px 20px; font-size: 0.9rem;">
            Book Slot
          </button>
          <a href="tel:04224364411" class="btn-store-outline" style="padding: 10px 18px; font-size: 0.88rem;">
            📞 Call Now
          </a>
          <a href="https://wa.me/919443846106?text=Hi%20SJ%20Naaturals%2C%20I%20would%20like%20to%20inquire%20about%20appointments." target="_blank" class="btn-store-outline" style="padding: 10px 18px; font-size: 0.88rem; color: #166534; background: #DCFCE7; border-color: #86EFAC;">
            WhatsApp
          </a>
        </div>
      </div>

      <!-- Subpage Title Banner -->
      <div class="subpage-header">
        <button class="btn-back-home" onclick="app.navigateToPage('home')">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"/></svg>
          <span>← Back to Home</span>
        </button>
        <h1 class="subpage-title">${title}</h1>
        <p class="subpage-subtitle">${subtitle}</p>
      </div>

      <!-- Subpage Body Content -->
      <div class="subpage-content">
        ${contentHtml}
      </div>
    `;

    if (pageKey === 'gallery') {
      setTimeout(() => {
        this.setupVideoTracker('galleryReel1', 'progressBarReel1', 'galleryReelPlayOverlay1');
        this.setupVideoTracker('galleryReel2', 'progressBarReel2', 'galleryReelPlayOverlay2');
      }, 60);
    } else if (pageKey === 'timeline') {
      setTimeout(() => {
        this.setupVideoTracker('timelineVideo1', 'progressBarTimeline1', 'timelinePlayOverlay1');
        this.setupVideoTracker('timelineVideo2', 'progressBarTimeline2', 'timelinePlayOverlay2');
      }, 60);
    }
  }

  renderTimelineSubpage() {
    return `
      <div style="text-align: center; margin-bottom: 30px;">
        <span class="section-tag">Instagram & Lookbook Feed</span>
        <h2 style="color: var(--primary); font-family: 'Playfair Display', serif; font-size: 1.8rem; margin: 8px 0 6px 0;">@sjnaaturals_sundarapuram</h2>
        <p style="color: var(--text-muted); max-width: 650px; margin: 0 auto; font-size: 0.95rem;">Real client transformations, 4K video reveals, kids hair tattoos & luxury bridal glow at Suguna Complex, Sundarapuram!</p>
        <div style="display: flex; justify-content: center; gap: 12px; margin-top: 16px; flex-wrap: wrap;">
          <a href="https://wa.me/919443846106?text=Hi%20SJ%20Naaturals%2C%20I%20saw%20your%20Social%20Timeline%20and%20want%20to%20book%20an%20appointment." target="_blank" class="btn-primary" style="display: inline-flex; align-items: center; gap: 8px; padding: 10px 20px;">
            <span>Book from Timeline</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
          <a href="#gallery" onclick="app.navigateToPage('gallery'); return false;" class="btn-store-outline" style="padding: 10px 18px;">
            🎨 Explore Salon Gallery
          </a>
        </div>
      </div>

      <div class="timeline-grid">
        <!-- POST 1: Transformation Video 1 -->
        <div class="timeline-card">
          <div class="timeline-card-header">
            <img src="logo.jpg" class="timeline-avatar" alt="SJ Naaturals">
            <div class="timeline-author-info">
              <h4>SJ Naaturals Women's Styling Studio</h4>
              <p>Suguna Complex, Sundarapuram • 🎬 4K Reel</p>
            </div>
          </div>
          <div class="reel-video-container" style="height: 360px;" onclick="app.toggleVideoPlay('timelineVideo1', 'timelinePlayOverlay1', 'posterTimeline1')">
            <img src="media/reel-thumb-fade.jpg?v=w3" class="reel-poster-cover" id="posterTimeline1" alt="Bouncy Layered Blowout Curls Transformation">
            <video id="timelineVideo1" class="reel-player" src="media/video-fade-transformation.mp4" poster="media/reel-thumb-fade.jpg?v=w3" muted playsinline preload="none" loop></video>
            
            <div class="reel-top-bar">
              <span class="reel-top-badge">
                <span class="pulse-dot"></span>
                4K WOMEN'S REEL
              </span>
              <button class="reel-sound-btn" id="soundBtnTimeline1" onclick="event.stopPropagation(); app.toggleVideoSound('timelineVideo1', 'soundBtnTimeline1')">
                🔇 Sound Off
              </button>
            </div>

            <div class="reel-play-center" id="timelinePlayOverlay1">
              <button class="reel-play-btn" title="Play Transformation Video">▶</button>
            </div>

            <div class="reel-progress-wrap">
              <div class="reel-progress-bar" id="progressBarTimeline1"></div>
            </div>
          </div>
          <div class="timeline-card-body">
            <p class="timeline-caption">✨ <strong>Client Transformation!</strong> Watch this gorgeous bouncy layered blowout curls transformation at SJ Naaturals Sundarapuram! 💇‍♀️ Voluminous texture, rich dimensional tones, and glossy salon finish. Rate this look out of 10 in the comments! 👇</p>
            <p class="timeline-tags">#WomensHaircut #LayeredCut #BlowoutCurls #Sundarapuram_SJNaaturals #HairTransformation</p>
            <div class="timeline-meta">
              <span>❤️ 682 Likes &bull; 💬 48 Comments</span>
              <span>📅 1 day ago</span>
            </div>
          </div>
        </div>

        <!-- POST 2: Long Butterfly Layers Video 2 -->
        <div class="timeline-card">
          <div class="timeline-card-header">
            <img src="logo.jpg" class="timeline-avatar" alt="SJ Naaturals">
            <div class="timeline-author-info">
              <h4>SJ Naaturals Women's Styling Studio</h4>
              <p>Sundarapuram, Coimbatore • ✨ Butterfly Layers Reel</p>
            </div>
          </div>
          <div class="reel-video-container" style="height: 360px;" onclick="app.toggleVideoPlay('timelineVideo2', 'timelinePlayOverlay2', 'posterTimeline2')">
            <img src="media/reel-thumb-tattoo.jpg?v=w3" class="reel-poster-cover" id="posterTimeline2" alt="Long Butterfly Layers & Mirror Gloss">
            <video id="timelineVideo2" class="reel-player" src="media/video-kids-hair-tattoo.mp4" poster="media/reel-thumb-tattoo.jpg?v=w3" muted playsinline preload="none" loop></video>
            
            <div class="reel-top-bar">
              <span class="reel-top-badge" style="background: rgba(142, 36, 170, 0.92);">
                <span class="pulse-dot"></span>
                BUTTERFLY LAYERS
              </span>
              <button class="reel-sound-btn" id="soundBtnTimeline2" onclick="event.stopPropagation(); app.toggleVideoSound('timelineVideo2', 'soundBtnTimeline2')">
                🔇 Sound Off
              </button>
            </div>

            <div class="reel-play-center" id="timelinePlayOverlay2">
              <button class="reel-play-btn" title="Play Hair Transformation Video">▶</button>
            </div>

            <div class="reel-progress-wrap">
              <div class="reel-progress-bar" id="progressBarTimeline2"></div>
            </div>
          </div>
          <div class="timeline-card-body">
            <p class="timeline-caption">🌸 <strong>Behind the chair:</strong> Creating stunning cascading butterfly layers and mirror-gloss glass blowout for our client! Feather-light volume and 100% frizz-free shine. Walk-ins welcomed anytime at Suguna Complex!</p>
            <p class="timeline-tags">#ButterflyLayers #WomensStyling #GlassHair #SundarapuramSalon #CoimbatoreWomen</p>
            <div class="timeline-meta">
              <span>❤️ 854 Likes &bull; 💬 62 Comments</span>
              <span>📅 2 days ago</span>
            </div>
          </div>
        </div>

        <!-- POST 3: Women's Balayage Layers -->
        <div class="timeline-card">
          <div class="timeline-card-header">
            <img src="logo.jpg" class="timeline-avatar" alt="SJ Naaturals">
            <div class="timeline-author-info">
              <h4>SJ Naaturals Women's Lounge</h4>
              <p>Sundarapuram, Coimbatore</p>
            </div>
          </div>
          <div class="timeline-media">
            <img src="media/womens-balayage-layers.jpg" alt="Caramel Balayage Layers" onclick="app.openLightbox('media/womens-balayage-layers.jpg', 'Caramel & Honey Balayage with Layered Waves', 'Sun-kissed hand-painted balayage with voluminous blowout waves at SJ Naaturals Sundarapuram', false)" style="cursor: pointer;">
          </div>
          <div class="timeline-card-body">
            <p class="timeline-caption">Sun-kissed elegance! ✨ Hand-painted caramel and honey blonde balayage ribbons over rich espresso brown, styled with soft bouncy waves. Our colorists formulate zero-ammonia L'Oréal shades for ultimate hair health.</p>
            <p class="timeline-tags">#BalayageHighlights #HairGoals #Sundarapuram_SJNaaturals #CoimbatoreSalon #LayeredWaves</p>
            <div class="timeline-meta">
              <span>❤️ 742 Likes &bull; 💬 53 Comments</span>
              <span>📅 3 days ago</span>
            </div>
          </div>
        </div>

        <!-- POST 4: Real Client Executive Pompadour Fade -->
        <div class="timeline-card">
          <div class="timeline-card-header">
            <img src="logo.jpg" class="timeline-avatar" alt="SJ Naaturals">
            <div class="timeline-author-info">
              <h4>SJ Naaturals Men's Studio</h4>
              <p>Sundarapuram, Coimbatore</p>
            </div>
          </div>
          <div class="timeline-media">
            <img src="media/adult-pompadour-fade.jpg" alt="Executive Pompadour & Fade" onclick="app.openLightbox('media/adult-pompadour-fade.jpg', 'Executive Pompadour & Skin Fade', 'Master fade with volume styling at SJ Naaturals Sundarapuram', false)" style="cursor: pointer;">
          </div>
          <div class="timeline-card-body">
            <p class="timeline-caption">Gentleman's precision. Executive pompadour with a surgical drop fade. Styled using premium L'Oréal clay matte. Open Mon–Fri: 9 AM–9 PM | Sat–Sun: 8 AM–9 PM!</p>
            <p class="timeline-tags">#PompadourFade #SkinFade #CoimbatoreHaircuts #GentlemansCut</p>
            <div class="timeline-meta">
              <span>❤️ 528 Likes &bull; 💬 31 Comments</span>
              <span>📅 4 days ago</span>
            </div>
          </div>
        </div>

        <!-- POST 5: Women's Butterfly Layers -->
        <div class="timeline-card">
          <div class="timeline-card-header">
            <img src="logo.jpg" class="timeline-avatar" alt="SJ Naaturals">
            <div class="timeline-author-info">
              <h4>SJ Naaturals Women's Lounge</h4>
              <p>Sundarapuram, Coimbatore</p>
            </div>
          </div>
          <div class="timeline-media">
            <img src="media/womens-butterfly-layers.jpg" alt="Feathered Butterfly Layers" onclick="app.openLightbox('media/womens-butterfly-layers.jpg', 'Feathered Butterfly Layers & Curtain Bangs', 'Voluminous face-framing layer cut at SJ Naaturals Sundarapuram', false)" style="cursor: pointer;">
          </div>
          <div class="timeline-card-body">
            <p class="timeline-caption">The haircut trending everywhere! 🦋 Multi-tiered butterfly layers creating maximum volume, paired with soft curtain bangs. Ideal for medium to long hair wanting lightweight bounce!</p>
            <p class="timeline-tags">#ButterflyCut #CurtainBangs #HairStyling #SundarapuramSalon</p>
            <div class="timeline-meta">
              <span>❤️ 890 Likes &bull; 💬 67 Comments</span>
              <span>📅 5 days ago</span>
            </div>
          </div>
        </div>

        <!-- POST 6: Real Client Kids Lightning Cut -->
        <div class="timeline-card">
          <div class="timeline-card-header">
            <img src="logo.jpg" class="timeline-avatar" alt="SJ Naaturals">
            <div class="timeline-author-info">
              <h4>SJ Naaturals Kids Care</h4>
              <p>Sundarapuram, Coimbatore</p>
            </div>
          </div>
          <div class="timeline-media">
            <img src="media/reel-thumb-tattoo.jpg?v=ai2" alt="Kids Lightning Hair Tattoo" onclick="app.openLightbox('media/reel-thumb-tattoo.jpg?v=ai2', 'Kids Lightning Bolt Hair Tattoo', 'Custom lightning bolt razor design for young champs', false)" style="cursor: pointer;">
          </div>
          <div class="timeline-card-body">
            <p class="timeline-caption">⚡ Lightning strikes twice! Fresh razor art + clean taper for our champ. Walk-ins welcomed anytime at Suguna Complex, Pollachi Main Road!</p>
            <p class="timeline-tags">#HairArt #KidsHairTattoo #Sundarapuram #CoolKidsCut</p>
            <div class="timeline-meta">
              <span>❤️ 412 Likes &bull; 💬 24 Comments</span>
              <span>📅 6 days ago</span>
            </div>
          </div>
        </div>

        <!-- POST 7: Men's French Crop Fade -->
        <div class="timeline-card">
          <div class="timeline-card-header">
            <img src="logo.jpg" class="timeline-avatar" alt="SJ Naaturals">
            <div class="timeline-author-info">
              <h4>SJ Naaturals Men's Studio</h4>
              <p>Sundarapuram, Coimbatore</p>
            </div>
          </div>
          <div class="timeline-media">
            <img src="media/mens-french-crop-fade.jpg" alt="French Crop Fade" onclick="app.openLightbox('media/mens-french-crop-fade.jpg', 'Textured French Crop with High Drop Fade', 'Modern streetwear barber styling at SJ Naaturals Sundarapuram', false)" style="cursor: pointer;">
          </div>
          <div class="timeline-card-body">
            <p class="timeline-caption">Sharp, low-maintenance, and ultra-stylish. Textured French crop with micro fringe and a high drop skin taper. Finished with lightweight sea salt spray.</p>
            <p class="timeline-tags">#FrenchCrop #DropFade #BarberCraft #SundarapuramMen</p>
            <div class="timeline-meta">
              <span>❤️ 512 Likes &bull; 💬 29 Comments</span>
              <span>📅 1 week ago</span>
            </div>
          </div>
        </div>

        <!-- POST 8: Traditional South Indian Bridal -->
        <div class="timeline-card">
          <div class="timeline-card-header">
            <img src="logo.jpg" class="timeline-avatar" alt="SJ Naaturals">
            <div class="timeline-author-info">
              <h4>SJ Naaturals Bridal Studio</h4>
              <p>Sundarapuram, Coimbatore</p>
            </div>
          </div>
          <div class="timeline-media">
            <img src="media/womens-south-indian-bridal.jpg" alt="South Indian Muhurtham Bride" onclick="app.openLightbox('media/womens-south-indian-bridal.jpg', 'Traditional Muhurtham Floral Poola Jada Braid', 'Royal South Indian bridal styling at SJ Naaturals Sundarapuram', false)" style="cursor: pointer;">
          </div>
          <div class="timeline-card-body">
            <p class="timeline-caption">A divine South Indian Muhurtham bride! 🌸 Traditional jasmine poola jada floral braid, Kemp antique temple jewellery setting, and flawless HD long-wear bridal glow.</p>
            <p class="timeline-tags">#SouthIndianBride #MuhurthamLook #PoolaJada #BridalHairCoimbatore</p>
            <div class="timeline-meta">
              <span>❤️ 960 Likes &bull; 💬 88 Comments</span>
              <span>📅 1 week ago</span>
            </div>
          </div>
        </div>

        <!-- POST 9: Women's Keratin Silk Glass Hair -->
        <div class="timeline-card">
          <div class="timeline-card-header">
            <img src="logo.jpg" class="timeline-avatar" alt="SJ Naaturals">
            <div class="timeline-author-info">
              <h4>SJ Naaturals Hair Clinic</h4>
              <p>Sundarapuram, Coimbatore</p>
            </div>
          </div>
          <div class="timeline-media">
            <img src="media/womens-keratin-silk.jpg" alt="Mirror Glass Hair" onclick="app.openLightbox('media/womens-keratin-silk.jpg', 'Mirror Glass Hair & Keratin Smoothening', 'Ultra-reflective liquid silk shine treatment at SJ Naaturals Sundarapuram', false)" style="cursor: pointer;">
          </div>
          <div class="timeline-card-body">
            <p class="timeline-caption">Mirror-like liquid shine! ✨ Brazilian Keratin Silk Infusion transforms dry, frizzy hair into salon-perfect glass hair with zero downtime.</p>
            <p class="timeline-tags">#GlassHair #KeratinSmoothening #FrizzFree #HairTransformation</p>
            <div class="timeline-meta">
              <span>❤️ 635 Likes &bull; 💬 42 Comments</span>
              <span>📅 2 weeks ago</span>
            </div>
          </div>
        </div>

        <!-- POST 10: Kids Princess Layers -->
        <div class="timeline-card">
          <div class="timeline-card-header">
            <img src="logo.jpg" class="timeline-avatar" alt="SJ Naaturals">
            <div class="timeline-author-info">
              <h4>SJ Naaturals Kids Studio</h4>
              <p>Sundarapuram, Coimbatore</p>
            </div>
          </div>
          <div class="timeline-media">
            <img src="media/kids-princess-layers.jpg" alt="Kids Princess Layers" onclick="app.openLightbox('media/kids-princess-layers.jpg', 'Gentle Layered Haircut with Floral Clips', 'Painless, tear-free styling for girls at SJ Naaturals Sundarapuram', false)" style="cursor: pointer;">
          </div>
          <div class="timeline-card-body">
            <p class="timeline-caption">All smiles for our little princess! 🌸 Gentle scissor-work, soft wave layers, and cute pastel hair clips. Haircut day is fun day at SJ Naaturals!</p>
            <p class="timeline-tags">#KidsHaircut #CoimbatoreMoms #SundarapuramKids #PrincessLook</p>
            <div class="timeline-meta">
              <span>❤️ 715 Likes &bull; 💬 51 Comments</span>
              <span>📅 2 weeks ago</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  renderOffersSubpage() {
    const list = this.packages || [];
    return `
      <div class="packages-grid">
        ${list.map(pkg => {
          const poster = pkg.image_url || pkg.poster_image;
          const waText = encodeURIComponent(`Hi SJ Naaturals! I want to claim the offer: *${pkg.title}* (₹${pkg.offer_price}) at Sundarapuram.`);
          const waLink = `https://wa.me/919443846106?text=${waText}`;
          return `
            <div class="package-card ${poster ? 'has-poster' : ''}">
              ${pkg.badge ? `<span class="package-badge">${pkg.badge}</span>` : ''}

              ${poster ? `
                <div class="package-poster-wrap" onclick="app.viewPoster('${poster}', '${pkg.title}')" title="Click to view full flyer">
                  <img src="${poster}" alt="${pkg.title}" class="package-poster-img" width="400" height="250" loading="lazy" style="aspect-ratio: 16/10; object-fit: cover;">
                  <div class="poster-zoom-overlay">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="14" y2="11"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
                    <span>Tap to View Flyer</span>
                  </div>
                </div>
              ` : ''}

              <div class="package-card-content">
                <h3 class="package-title">${pkg.title}</h3>
                <p class="package-desc">${pkg.description || ''}</p>

                <div class="package-pricing">
                  <span class="curr-price">₹${Number(pkg.offer_price).toLocaleString('en-IN')}</span>
                  <span class="orig-price">₹${Number(pkg.original_price).toLocaleString('en-IN')}</span>
                  <span class="disc-tag">${pkg.discount_pct}% OFF</span>
                </div>

                <ul class="package-list">
                  ${(pkg.includes || []).map(item => `
                    <li>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                      <span>${item}</span>
                    </li>
                  `).join('')}
                </ul>

                <div class="package-actions-row">
                  <button class="btn-book-package" onclick="app.bookPackageDirectly(${pkg.id})">
                    Book Slot
                  </button>
                  <a href="${waLink}" target="_blank" class="btn-claim-whatsapp" title="Claim on WhatsApp" aria-label="Claim offer on WhatsApp">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.2.662.591 1.221.774 1.394.86.173.086.275.072.376-.044.101-.116.433-.506.549-.68.116-.173.231-.145.39-.086s1.011.477 1.184.564.289.13.332.202c.043.073.043.42-.101.825z"/></svg>
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  renderGallerySubpage() {
    const items = (this.galleryItems && this.galleryItems.length > 0) ? this.galleryItems : [];
    const countAll = items.length;
    const countWomen = items.filter(g => (g.category || "").includes("women")).length;
    const countMen = items.filter(g => (g.category || "").includes("men")).length;
    const countKids = items.filter(g => (g.category || "").includes("kids")).length;
    const countVideos = items.filter(g => g.is_video === 1 || (g.category || "").includes("videos")).length;
    const countBridal = items.filter(g => (g.category || "").includes("bridal")).length;

    return `
      <div style="text-align: center; margin-bottom: 24px;">
        <span class="section-tag">Authentic Work Portfolio</span>
        <h2 style="color: var(--primary); font-family: 'Playfair Display', serif; font-size: 1.8rem; margin: 8px 0 6px 0;">Salon & Lookbook Creations</h2>
        <p style="color: var(--text-muted); max-width: 650px; margin: 0 auto; font-size: 0.95rem;">Every photo and video showcases real clients styled right here at SJ Naaturals Sundarapuram. Tap any item to inspect the craftsmanship, watch transformation videos, or book that look.</p>
      </div>

      <!-- FEATURED 4K VIDEO REELS SHOWCASE -->
      <div class="video-showcase-section">
        <div class="video-showcase-header">
          <span class="section-tag" style="background: rgba(201, 154, 44, 0.2); color: #FFD54F; border: 1px solid rgba(201, 154, 44, 0.5);">
            🎬 Watch Salon in Action
          </span>
          <h3 class="video-showcase-title">
            <span>Client Transformation Video Reels</span>
          </h3>
          <p class="video-showcase-desc">
            Experience our master barbers and stylists crafting precision haircuts and custom hair art. Tap to play with sound or expand to 4K Theater!
          </p>
        </div>

        <div class="reels-grid">
          <!-- REEL 1: Bouncy Layered Blowout Curls Transformation -->
          <div class="reel-box">
            <div class="reel-video-container" onclick="app.toggleVideoPlay('galleryReel1', 'galleryReelPlayOverlay1', 'posterGalleryReel1')">
              <img src="media/reel-thumb-fade.jpg?v=w3" class="reel-poster-cover" id="posterGalleryReel1" alt="Bouncy Layered Blowout Curls Transformation">
              <video id="galleryReel1" class="reel-player" src="media/video-fade-transformation.mp4" poster="media/reel-thumb-fade.jpg?v=w3" muted playsinline preload="none" loop></video>
              
              <div class="reel-top-bar">
                <span class="reel-top-badge">
                  <span class="pulse-dot"></span>
                  4K WOMEN'S REEL
                </span>
                <button class="reel-sound-btn" id="soundBtnReel1" onclick="event.stopPropagation(); app.toggleVideoSound('galleryReel1', 'soundBtnReel1')">
                  🔇 Sound Off
                </button>
              </div>

              <div class="reel-play-center" id="galleryReelPlayOverlay1">
                <button class="reel-play-btn" title="Play Transformation Video">▶</button>
              </div>

              <div class="reel-progress-wrap">
                <div class="reel-progress-bar" id="progressBarReel1"></div>
              </div>
            </div>

            <div class="reel-details-box">
              <div>
                <h4 class="reel-title">Bouncy Layered Blowout & Curls Reveal</h4>
                <p class="reel-desc">Watch our senior stylist craft stunning bouncy layers with voluminous blowout curls and mirror shine.</p>
                <div class="reel-stats-bar">
                  <span>👀 1,480+ Views</span>
                  <span>❤️ 420 Likes</span>
                  <span>📍 Suguna Complex</span>
                  <span>⏱️ 0:48 HD</span>
                </div>
              </div>
              <div class="reel-actions-row">
                <button class="btn-primary" onclick="app.openBookingModal()" style="padding: 9px 16px; font-size: 0.85rem;">Book Women's Haircut</button>
                <a href="https://wa.me/919443846106?text=Hi%20SJ%20Naaturals%2C%20I%20want%20to%20get%20the%20Bouncy%20Layered%20Blowout%20haircut%20from%20your%20video!" target="_blank" class="btn-store-outline" style="color: #fff; border-color: rgba(255,255,255,0.3); padding: 9px 14px; font-size: 0.85rem;">💬 WhatsApp</a>
                <button class="btn-store-outline" onclick="app.openLightbox('media/video-fade-transformation.mp4', 'Bouncy Layered Blowout Curls Transformation in 4K', 'Full transformation reveal captured live at SJ Naaturals Sundarapuram', true)" style="color: #FFD54F; border-color: rgba(255, 213, 79, 0.5); padding: 9px 14px; font-size: 0.85rem;" title="Expand to 4K Cinema Theater">⛶ Cinema</button>
              </div>
            </div>
          </div>

          <!-- REEL 2: Long Butterfly Layers & Mirror Gloss -->
          <div class="reel-box">
            <div class="reel-video-container" onclick="app.toggleVideoPlay('galleryReel2', 'galleryReelPlayOverlay2', 'posterGalleryReel2')">
              <img src="media/reel-thumb-tattoo.jpg?v=w3" class="reel-poster-cover" id="posterGalleryReel2" alt="Long Butterfly Layers & Mirror Gloss">
              <video id="galleryReel2" class="reel-player" src="media/video-kids-hair-tattoo.mp4" poster="media/reel-thumb-tattoo.jpg?v=w3" muted playsinline preload="none" loop></video>
              
              <div class="reel-top-bar">
                <span class="reel-top-badge" style="background: rgba(142, 36, 170, 0.92);">
                  <span class="pulse-dot"></span>
                  BUTTERFLY LAYERS
                </span>
                <button class="reel-sound-btn" id="soundBtnReel2" onclick="event.stopPropagation(); app.toggleVideoSound('galleryReel2', 'soundBtnReel2')">
                  🔇 Sound Off
                </button>
              </div>

              <div class="reel-play-center" id="galleryReelPlayOverlay2">
                <button class="reel-play-btn" title="Play Hair Transformation Video">▶</button>
              </div>

              <div class="reel-progress-wrap">
                <div class="reel-progress-bar" id="progressBarReel2"></div>
              </div>
            </div>

            <div class="reel-details-box">
              <div>
                <h4 class="reel-title">Long Butterfly Layers & Mirror Gloss Reveal</h4>
                <p class="reel-desc">Watch our expert stylist craft effortless cascading butterfly layers and mirror-shine glass blowout for our client.</p>
                <div class="reel-stats-bar">
                  <span>👀 2,890+ Views</span>
                  <span>❤️ 854 Likes</span>
                  <span>✨ 100% Frizz-Free Gloss</span>
                  <span>⏱️ 0:54 HD</span>
                </div>
              </div>
              <div class="reel-actions-row">
                <button class="btn-primary" onclick="app.openBookingModal()" style="padding: 9px 16px; font-size: 0.85rem;">Book Butterfly Cut</button>
                <a href="https://wa.me/919443846106?text=Hi%20SJ%20Naaturals%2C%20I%20want%20to%20book%20a%20Butterfly%20Layers%20haircut%20from%20your%20video!" target="_blank" class="btn-store-outline" style="color: #fff; border-color: rgba(255,255,255,0.3); padding: 9px 14px; font-size: 0.85rem;">💬 WhatsApp</a>
                <button class="btn-store-outline" onclick="app.openLightbox('media/video-kids-hair-tattoo.mp4', 'Long Butterfly Layers & Mirror Gloss in 4K', 'Gentle, safe, and artistic styling at SJ Naaturals Sundarapuram', true)" style="color: #FFD54F; border-color: rgba(255, 213, 79, 0.5); padding: 9px 14px; font-size: 0.85rem;" title="Expand to 4K Cinema Theater">⛶ Cinema</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Filter Tabs -->
      <div class="gallery-filter-bar">
        <button class="gallery-filter-btn active" data-gallery-filter="all" onclick="app.filterGallery('all')">
          ✨ All Styles & Looks (${countAll})
        </button>
        <button class="gallery-filter-btn" data-gallery-filter="women" onclick="app.filterGallery('women')">
          💇‍♀️ Women's Styling & Color (${countWomen})
        </button>
        <button class="gallery-filter-btn" data-gallery-filter="men" onclick="app.filterGallery('men')">
          💈 Men's Fades & Grooming (${countMen})
        </button>
        <button class="gallery-filter-btn" data-gallery-filter="kids" onclick="app.filterGallery('kids')">
          ⚡ Kids Hair Art & Styling (${countKids})
        </button>
        <button class="gallery-filter-btn" data-gallery-filter="videos" onclick="app.filterGallery('videos')">
          🎬 4K Video Reveals (${countVideos})
        </button>
        <button class="gallery-filter-btn" data-gallery-filter="bridal" onclick="app.filterGallery('bridal')">
          🌸 Bridal Suites & Skin Care (${countBridal})
        </button>
      </div>

      <!-- Gallery Grid -->
      <div class="gallery-grid" id="galleryGridContainer">
        ${items.map(g => {
          const isVideo = g.is_video === 1 || (g.video_url && g.video_url.endsWith(".mp4"));
          const mediaSrc = isVideo ? (g.video_url || g.image_url) : g.image_url;
          const posterSrc = g.image_url || "media/reel-thumb-fade.jpg";
          const defaultWa = `Hi SJ Naaturals, I am interested in this look: "${g.title}". Can I book an appointment?`;
          const waMsg = encodeURIComponent(g.whatsapp_msg || defaultWa);
          const waUrl = `https://wa.me/919443846106?text=${waMsg}`;
          const safeTitle = (g.title || "").replace(/'/g, "\'");
          const safeDesc = (g.description || "").replace(/'/g, "\'");

          return `
            <div class="gallery-card" data-category="${g.category}">
              <div class="gallery-card-media" onclick="app.openLightbox('${mediaSrc}', '${safeTitle}', '${safeDesc}', ${isVideo ? "true" : "false"})">
                ${isVideo ? `
                  <video src="${mediaSrc}" poster="${posterSrc}" muted playsinline preload="none" loop onmouseenter="this.play()" onmouseleave="this.pause()"></video>
                  <span class="gallery-badge">${g.badge || "4K REEL"}</span>
                  <span class="gallery-video-pill">▶ WATCH REEL</span>
                ` : `
                  <img src="${mediaSrc}" alt="${g.title}" loading="lazy">
                  <span class="gallery-badge">${g.badge || "LOOKBOOK"}</span>
                `}
                <div class="gallery-zoom-overlay">
                  <div class="gallery-zoom-btn">${isVideo ? "▶" : "🔍"}</div>
                  <span style="font-weight: 700; font-size: 0.88rem;">${isVideo ? "Tap to Play 4K Video" : "Tap to Zoom High-Res"}</span>
                </div>
              </div>
              <div class="gallery-card-body">
                <h4 class="gallery-card-title">${g.title}</h4>
                <p class="gallery-card-desc">${g.description || ""}</p>
                <div class="gallery-card-actions">
                  <button class="btn-primary" onclick="app.openBookingModal()" style="padding: 7px 14px; font-size: 0.82rem;">${g.booking_cta || "Book Style"}</button>
                  <a href="${waUrl}" target="_blank" class="btn-store-outline" style="padding: 7px 12px; font-size: 0.82rem; color: #FFFFFF; background: #15803D; border-color: #15803D;">💬 WhatsApp</a>
                </div>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

    renderMapSubpage() {
    return `
      <div class="map-container-box">
        <div class="map-iframe-wrap" style="height: 450px;">
          <iframe 
            src="https://maps.google.com/maps?q=Suguna+Complex,+Pollachi+Main+Rd,+Sundarapuram,+Coimbatore,+Tamil+Nadu+641024&t=&z=16&ie=UTF8&iwloc=&output=embed"
            title="SJ Naaturals Salon Google Maps Interactive Navigation in Sundarapuram"
            loading="lazy" 
            referrerpolicy="no-referrer-when-downgrade">
          </iframe>
        </div>
        <div class="map-details-bar">
          <div class="map-details-info">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            <div>
              <p><strong>SJ Naaturals — Essential Unisex Exclusive Salon</strong></p>
              <p>No 154, Suguna Complex, Pollachi Main Road, Sundarapuram, Coimbatore - 641024.</p>
              <p style="color: var(--text-muted); font-size: 0.82rem; margin-top: 4px;">Landmark: Near Sundarapuram Signal & Suguna Kalyana Mandapam.</p>
            </div>
          </div>
          <div style="display: flex; gap: 10px; flex-wrap: wrap;">
            <a href="https://maps.app.goo.gl/9zj9MqxXBV61Ggfk8" target="_blank" class="btn-store-primary" style="padding: 10px 18px;" title="Open in Google Maps">
              <span>Open in Google Maps</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M10 14L21 3"/></svg>
            </a>
            <a href="https://search.google.com/local/writereview?placeid=ChIJtUMDagBbqDsR4Hgz7T8acCI" target="_blank" class="btn-store-outline" style="padding: 10px 18px; border-color: #C99A2C; color: #8A5D00; background: #FFFDF5;" title="Write a Google Review">
              ⭐ Write a Google Review
            </a>
            <a href="tel:04224364411" class="btn-store-outline" style="padding: 10px 18px;">
              📞 Call Reception
            </a>
          </div>
        </div>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; margin-top: 30px;">
        <div class="about-card-box">
          <h4 class="about-card-title">🚌 By Bus & Public Transit</h4>
          <p style="font-size: 0.88rem; color: var(--text-body); line-height: 1.6;">
            Get down at <strong>Suguna Complex Bus Stop</strong> or <strong>Sundarapuram Bus Stand</strong>. Frequent buses from Ukkadam (Bus numbers: 33, 33A, 33B, 21, 21A, 21B, 43, 96). Our salon is situated right inside Suguna Complex.
          </p>
        </div>
        <div class="about-card-box">
          <h4 class="about-card-title">🚗 Parking Amenities</h4>
          <p style="font-size: 0.88rem; color: var(--text-body); line-height: 1.6;">
            Dedicated, secure on-site parking for two-wheelers and four-wheelers directly in front of Suguna Complex. Hassle-free parking at all peak times.
          </p>
        </div>
        <div class="about-card-box">
          <h4 class="about-card-title">⏰ Salon Timings</h4>
          <p style="font-size: 0.88rem; color: var(--text-body); line-height: 1.6;">
            Open Mon–Fri from <strong>9:00 AM to 9:00 PM</strong> and Sat–Sun from <strong>8:00 AM to 9:00 PM</strong> without afternoon breaks. Walk-ins and reservations are welcomed.
          </p>
        </div>
      </div>
    `;
  }

  renderContactSubpage() {
    return `
      <div style="display: grid; grid-template-columns: 1fr 1.2fr; gap: 30px;">
        <div>
          <div class="about-card-box">
            <h3 style="color: var(--primary); font-family: 'Playfair Display', serif; margin-bottom: 16px;">Direct Contact Details</h3>
            
            <div style="display: flex; flex-direction: column; gap: 16px; font-size: 0.92rem;">
              <div style="display: flex; gap: 12px; align-items: flex-start;">
                <span style="font-size: 1.3rem;">🏢</span>
                <div>
                  <strong>Salon Address:</strong>
                  <p>154, Suguna Complex, Pollachi Main Road, Sundarapuram, Coimbatore - 641024.</p>
                </div>
              </div>

              <div style="display: flex; gap: 12px; align-items: flex-start;">
                <span style="font-size: 1.3rem;">📞</span>
                <div>
                  <strong>Landline Telephones:</strong>
                  <p><a href="tel:04224364411" style="color: var(--primary); font-weight: 600;">0422 - 4364411</a> / <a href="tel:04224374411" style="color: var(--primary); font-weight: 600;">4374411</a></p>
                </div>
              </div>

              <div style="display: flex; gap: 12px; align-items: flex-start;">
                <span style="font-size: 1.3rem;">💬</span>
                <div>
                  <strong>WhatsApp Booking Desk:</strong>
                  <p><a href="https://wa.me/919443846106" target="_blank" style="color: #15803D; font-weight: 600;">+91 94438 46106</a> (Instant Replies)</p>
                </div>
              </div>

              <div style="display: flex; gap: 12px; align-items: flex-start;">
                <span style="font-size: 1.3rem;">🕒</span>
                <div>
                  <strong>Operating Hours:</strong>
                  <p>Mon–Fri: 9:00 AM – 9:00 PM | Sat &amp; Sun: 8:00 AM – 9:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="book-inline-card" style="margin: 0; max-width: 100%;">
          <h3 class="book-inline-title" style="font-size: 1.6rem; text-align: left;">Send Instant Inquiry</h3>
          <p class="book-inline-subtitle" style="text-align: left; margin-bottom: 20px;">Our front desk team will call you back within 15 minutes.</p>

          <form id="contactPageForm" onsubmit="app.submitInlineBooking(event)">
            <div class="book-form-grid">
              <div class="book-form-group">
                <label for="contactInlineName" class="book-form-label">Full Name *</label>
                <input type="text" id="contactInlineName" class="book-form-input" placeholder="e.g. Shalini Roy" aria-label="Full Name" required>
              </div>
              <div class="book-form-group">
                <label for="contactInlinePhone" class="book-form-label">Mobile Number *</label>
                <input type="tel" id="contactInlinePhone" class="book-form-input" placeholder="10-digit number" aria-label="10-digit phone number" required>
              </div>
              <div class="book-form-group">
                <label for="contactInlineService" class="book-form-label">Service Inquiring For</label>
                <select id="contactInlineService" class="book-form-select" aria-label="Service inquiring for">
                  <option value="Men's Haircut & Beard Trim">Men's Haircut & Beard Grooming</option>
                  <option value="Hydra Facial Treatment">Hydra Facial Radiance (₹1,999)</option>
                  <option value="Botox Hair Therapy">Botox Hair Smoothing (₹3,999)</option>
                  <option value="Women's Haircut & Styling">Women's Haircut & Blowdry</option>
                  <option value="Hair Spa & Deep Repair">Restorative Hair Spa</option>
                  <option value="Bridal Makeover Consultation">Bridal Makeover Trial</option>
                </select>
              </div>
              <div class="book-form-group">
                <label for="contactInlineDate" class="book-form-label">Preferred Date</label>
                <input type="date" id="contactInlineDate" class="book-form-input" value="${this.getFormattedDate(new Date())}" aria-label="Preferred appointment date">
              </div>
              <div class="book-form-group full">
                <label for="contactInlineMessage" class="book-form-label">Your Message / Special Requests</label>
                <textarea id="contactInlineMessage" class="book-form-textarea" rows="3" placeholder="Tell us your hair/skin requirements or wedding dates..." aria-label="Your message or special requests"></textarea>
              </div>
            </div>
            <button type="submit" class="btn-submit-inline">
              <span>Send Message & Book Slot</span>
            </button>
          </form>
        </div>
      </div>
    `;
  }

  renderFaqSubpage() {
    return `
      <div class="faq-list">
        <div class="faq-item open">
          <button class="faq-question" onclick="app.toggleFaq(0)">
            <span>Do I need to book an appointment in advance or can I walk in?</span>
            <span class="faq-icon">+</span>
          </button>
          <div class="faq-answer">
            Both walk-in clients and advance appointments are warmly welcomed! However, we strongly recommend reserving your slot online or via WhatsApp (+91 94438 46106) to ensure zero waiting time, especially on weekends and festive evenings.
          </div>
        </div>

        <div class="faq-item">
          <button class="faq-question" onclick="app.toggleFaq(1)">
            <span>What brands and formulations do you use for hair and facials?</span>
            <span class="faq-icon">+</span>
          </button>
          <div class="faq-answer">
            We exclusively use 100% genuine professional salon brands including L'Oréal Professionnel, O3+ Professional, Cheryl's Cosmeceuticals, and Lotus Herbals. Every product is unsealed in front of the client for complete transparency.
          </div>
        </div>

        <div class="faq-item">
          <button class="faq-question" onclick="app.toggleFaq(2)">
            <span>Are there separate exclusive zones for men and women?</span>
            <span class="faq-icon">+</span>
          </button>
          <div class="faq-answer">
            Yes, absolutely. SJ Naaturals is designed as an Essential Unisex Exclusive Salon with dedicated, private styling studios and therapy rooms for women, alongside an executive barbering lounge for gentlemen.
          </div>
        </div>

        <div class="faq-item">
          <button class="faq-question" onclick="app.toggleFaq(3)">
            <span>How can I claim the special ₹150 Gents Haircut or Combo offers?</span>
            <span class="faq-icon">+</span>
          </button>
          <div class="faq-answer">
            Simply show the advertisement poster flyer on your mobile phone at our Sundarapuram salon front desk when you arrive! Our reception will automatically apply the discounted rate to your billing.
          </div>
        </div>

        <div class="faq-item">
          <button class="faq-question" onclick="app.toggleFaq(4)">
            <span>Do you offer bridal makeup artist travel to wedding venues?</span>
            <span class="faq-icon">+</span>
          </button>
          <div class="faq-answer">
            Yes! Our senior bridal makeup artists travel across Coimbatore, Pollachi, Udumalpet, Tirupur, and Palakkad for destination and venue weddings. We also provide luxurious in-studio bridal dressing suites at Suguna Complex.
          </div>
        </div>

        <div class="faq-item">
          <button class="faq-question" onclick="app.toggleFaq(5)">
            <span>What payment methods do you accept at the salon?</span>
            <span class="faq-icon">+</span>
          </button>
          <div class="faq-answer">
            We accept all major payment methods including Cash, UPI (Google Pay, PhonePe, Paytm, BHIM), Debit Cards, Credit Cards, and Net Banking.
          </div>
        </div>
      </div>
    `;
  }

  renderStoreSubpage() {
    return `
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px;">
        <div class="package-card" style="overflow: hidden;">
          <div style="height: 210px; position: relative; overflow: hidden; background: #FAF5FC;">
            <img src="media/product-loreal-duo.jpg" alt="L'Oréal Absolut Repair Duo" style="width: 100%; height: 100%; object-fit: cover;">
          </div>
          <div style="padding: 22px;">
            <span class="popular-badge" style="background:#15803D;color:#fff;">100% Genuine</span>
            <h3 style="color: var(--primary); margin: 8px 0; font-size: 1.15rem;">L'Oréal Absolut Repair Duo</h3>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 14px;">Gold Quinoa + Protein shampoo and mask for damaged hair restoration.</p>
            <div style="font-size: 1.25rem; font-weight: 800; color: var(--primary); margin-bottom: 12px;">₹1,750</div>
            <a href="https://wa.me/919443846106?text=Hi%20SJ%20Naaturals%2C%20I%20want%20to%20buy%20Loreal%20Absolut%20Repair%20Duo" target="_blank" class="btn-primary" style="width: 100%; justify-content: center;">
              Order on WhatsApp
            </a>
          </div>
        </div>

        <div class="package-card" style="overflow: hidden;">
          <div style="height: 210px; position: relative; overflow: hidden; background: #FAF5FC;">
            <img src="media/product-o3-bridal-kit.jpg" alt="O3+ Bridal Radiance Kit" style="width: 100%; height: 100%; object-fit: cover;">
          </div>
          <div style="padding: 22px;">
            <span class="popular-badge" style="background:#54146a;color:#fff;">Bestseller</span>
            <h3 style="color: var(--primary); margin: 8px 0; font-size: 1.15rem;">O3+ Bridal Radiance Kit</h3>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 14px;">Oxygen infused instant brightening and pigment control kit for home care.</p>
            <div style="font-size: 1.25rem; font-weight: 800; color: var(--primary); margin-bottom: 12px;">₹2,490</div>
            <a href="https://wa.me/919443846106?text=Hi%20SJ%20Naaturals%2C%20I%20want%20to%20buy%20O3%2B%20Bridal%20Kit" target="_blank" class="btn-primary" style="width: 100%; justify-content: center;">
              Order on WhatsApp
            </a>
          </div>
        </div>

        <div class="package-card" style="overflow: hidden;">
          <div style="height: 210px; position: relative; overflow: hidden; background: #FAF5FC;">
            <img src="media/product-salon-giftcard.jpg" alt="Customer First Gift Card" style="width: 100%; height: 100%; object-fit: cover;">
          </div>
          <div style="padding: 22px;">
            <span class="popular-badge" style="background:#D97706;color:#fff;">VIP Privilege</span>
            <h3 style="color: var(--primary); margin: 8px 0; font-size: 1.15rem;">Customer First Gift Card</h3>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 14px;">Pay ₹4,000 & Get ₹5,000 worth of salon services for family & friends.</p>
            <div style="font-size: 1.25rem; font-weight: 800; color: var(--primary); margin-bottom: 12px;">₹4,000 <span style="font-size:0.85rem;color:#15803D;">(Value ₹5,000)</span></div>
            <a href="https://wa.me/919443846106?text=Hi%20SJ%20Naaturals%2C%20I%20want%20to%20purchase%20Customer%20First%20Gift%20Card" target="_blank" class="btn-primary" style="width: 100%; justify-content: center;">
              Claim Gift Voucher
            </a>
          </div>
        </div>
      </div>
    `;
  }

  renderNearbySubpage() {
    return `
      <div style="text-align: center; margin-bottom: 30px;">
        <h3 style="color: var(--primary); font-family: 'Playfair Display', serif;">Coimbatore South Neighborhood Locations</h3>
        <p style="color: var(--text-muted); max-width: 600px; margin: 8px auto 0;">SJ Naaturals at Suguna Complex is the central salon hub for all these surrounding localities:</p>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 18px;">
        <div class="about-card-box">
          <h4 style="color: var(--primary); font-size: 1.05rem; margin-bottom: 6px;">📍 Sundarapuram (Location)</h4>
          <p style="font-size: 0.85rem; color: var(--text-muted);">Suguna Complex, Pollachi Main Road. 0 mins away.</p>
        </div>
        <div class="about-card-box">
          <h4 style="color: var(--primary); font-size: 1.05rem; margin-bottom: 6px;">📍 Eachanari & Karpagam Univ</h4>
          <p style="font-size: 0.85rem; color: var(--text-muted);">Direct bus on Pollachi Road. ~5 mins (2.5 km).</p>
        </div>
        <div class="about-card-box">
          <h4 style="color: var(--primary); font-size: 1.05rem; margin-bottom: 6px;">📍 Malumichampatti</h4>
          <p style="font-size: 0.85rem; color: var(--text-muted);">Convenient driving access. ~8 mins (4.2 km).</p>
        </div>
        <div class="about-card-box">
          <h4 style="color: var(--primary); font-size: 1.05rem; margin-bottom: 6px;">📍 SIDCO Industrial Estate</h4>
          <p style="font-size: 0.85rem; color: var(--text-muted);">Near Kurichi junction. ~4 mins (1.8 km).</p>
        </div>
        <div class="about-card-box">
          <h4 style="color: var(--primary); font-size: 1.05rem; margin-bottom: 6px;">📍 Podanur & Chettipalayam</h4>
          <p style="font-size: 0.85rem; color: var(--text-muted);">Via Podanur road. ~10 mins (4.5 km).</p>
        </div>
        <div class="about-card-box">
          <h4 style="color: var(--primary); font-size: 1.05rem; margin-bottom: 6px;">📍 Kinathukadavu</h4>
          <p style="font-size: 0.85rem; color: var(--text-muted);">Direct highway route on Pollachi Main Rd. ~15 mins.</p>
        </div>
      </div>
    `;
  }

  // -------------------------------------------------------------
  // FAST INLINE APPOINTMENT BOOKING
  // -------------------------------------------------------------
  async submitInlineBooking(event) {
    event.preventDefault();
    const name = document.getElementById('inlineName')?.value.trim();
    const phone = document.getElementById('inlinePhone')?.value.trim();
    const email = document.getElementById('inlineEmail')?.value.trim() || '';
    const serviceName = document.getElementById('inlineService')?.value || "General Salon Service";
    const date = document.getElementById('inlineDate')?.value || this.getFormattedDate(new Date());
    const time = document.getElementById('inlineTime')?.value || "11:00 AM";
    const message = document.getElementById('inlineMessage')?.value.trim() || '';

    if (!name || !phone) {
      alert('Please enter your Name and Mobile Number.');
      return;
    }

    try {
      this.showToast('Reserving your appointment slot & notifying reception...');
      fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, email, service: serviceName, message, date })
      }).catch(e => console.log('Inquiry dispatch error:', e));

      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer_name: name,
          customer_phone: phone,
          customer_email: email,
          service_name: serviceName,
          service_ids: [1],
          booking_date: date,
          time_slot: time,
          notes: message
        })
      });

      const data = await res.json();
      if (data.success) {
        this.showToast('🎉 Appointment Confirmed!');
        const modal = document.getElementById('confirmationModalOverlay');
        const content = document.getElementById('confirmationModalContent');
        if (modal && content) {
          content.innerHTML = `
            <div style="text-align: center; padding: 15px 5px;">
              <div style="font-size: 2.8rem; margin-bottom: 8px;">✨</div>
              <h3 style="color: var(--primary); font-size: 1.5rem; margin-bottom: 6px; font-family: 'Playfair Display', serif;">Appointment Reserved!</h3>
              <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 18px;">
                Booking Code: <strong style="color: var(--gold-dark);">${data.data.booking_code}</strong>
              </p>
              <div style="background: var(--surface-alt); border: 1px solid var(--border-light); border-radius: 10px; padding: 16px; text-align: left; margin-bottom: 22px; font-size: 0.9rem; line-height: 1.7;">
                <p><strong>Client:</strong> ${data.data.customer_name}</p>
                <p><strong>Mobile:</strong> ${data.data.customer_phone}</p>
                <p><strong>Service:</strong> ${data.data.service_names_text || serviceName}</p>
                <p><strong>Date & Time:</strong> ${data.data.booking_date} at ${data.data.time_slot}</p>
                <p><strong>Salon Address:</strong> 154, Suguna Complex, Pollachi Main Rd, Sundarapuram</p>
              </div>
              <a href="${data.data.whatsapp_url}" target="_blank" class="btn-primary" style="display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; padding: 14px;">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.2.662.591 1.221.774 1.394.86.173.086.275.072.376-.044.101-.116.433-.506.549-.68.116-.173.231-.145.39-.086s1.011.477 1.184.564.289.13.332.202c.043.073.043.42-.101.825z"/></svg>
                <span>Notify Reception on WhatsApp</span>
              </a>
            </div>
          `;
          modal.classList.add('active');
        }
        document.getElementById('inlineAppointmentForm')?.reset();
        document.getElementById('contactPageForm')?.reset();
      }
    } catch (err) {
      alert('Could not book appointment. Please call us at 0422-4364411.');
    }
  }

  // -------------------------------------------------------------
  // BLOG READER & FAQ TOGGLE
  // -------------------------------------------------------------
  openBlogModal(blogId) {
    const blog = this.blogs.find(b => b.id === blogId);
    if (!blog) return;

    const modal = document.getElementById('blogModalOverlay');
    const title = document.getElementById('blogModalTitle');
    const meta = document.getElementById('blogModalMeta');
    const body = document.getElementById('blogModalBody');

    if (modal && title && meta && body) {
      title.innerText = blog.title;
      meta.innerText = `${blog.tag} • Published ${blog.date}`;
      body.innerHTML = blog.content;
      modal.classList.add('active');
    }
  }

  closeBlogModal() {
    const modal = document.getElementById('blogModalOverlay');
    if (modal) modal.classList.remove('active');
  }

  toggleFaq(index) {
    const items = document.querySelectorAll('.faq-item');
    items.forEach((item, idx) => {
      if (idx === index) {
        item.classList.toggle('open');
      } else {
        item.classList.remove('open');
      }
    });
  }
  getNextDays(count = 7) {
    const days = [];
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const now = new Date();

    for (let i = 0; i < count; i++) {
      const d = new Date();
      d.setDate(now.getDate() + i);
      days.push({
        iso: this.getFormattedDate(d),
        day: i === 0 ? 'Today' : dayNames[d.getDay()],
        date: `${d.getDate()} ${d.toLocaleString('default', { month: 'short' })}`
      });
    }
    return days;
  }

  getFormattedDate(d) {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerText = message;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }
}

// Instantiate and expose globally
const app = new SalonApp();
window.app = app;

document.addEventListener('DOMContentLoaded', () => {
  app.init();
});
