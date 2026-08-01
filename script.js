// ==========================================================================
// NOOKKA WEBPAGE INTERACTIONS
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  // Sticky Header Scroll Effect
  const header = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile Menu Navigation Drawer Toggle
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const mobileNavDrawer = document.querySelector('.mobile-nav-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileMenuBtn && mobileNavDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenuBtn.classList.toggle('active');
      mobileNavDrawer.classList.toggle('active');
      document.body.classList.toggle('overflow-hidden');
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenuBtn.classList.remove('active');
        mobileNavDrawer.classList.remove('active');
        document.body.classList.remove('overflow-hidden');
      });
    });
  }

  // Interactive Sub-Brand Showcase Tabs
  const brandTabs = document.querySelectorAll('.brand-tab');
  const brandShowcase = document.getElementById('brand-showcase');
  const brandContents = document.querySelectorAll('.brand-content');

  if (brandTabs && brandShowcase) {
    brandTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        // Remove active class from all tabs
        brandTabs.forEach(t => t.classList.remove('active'));
        // Add active class to clicked tab
        tab.classList.add('active');

        const selectedBrand = tab.dataset.brand;

        // Transition the theme of the container box
        brandShowcase.className = `brand-showcase-box theme-${selectedBrand}`;

        // Switch active content
        brandContents.forEach(content => {
          content.classList.remove('active');
          if (content.id === `content-${selectedBrand}`) {
            // Tiny timeout for smooth animation trigger
            setTimeout(() => {
              content.classList.add('active');
            }, 50);
          }
        });
      });
    });
  }

  // Interactive Loyalty Program Simulator
  let currentPoints = 100;
  const maxPoints = 1000;

  const pointsDisplay = document.getElementById('current-points-display');
  const progressBar = document.getElementById('points-progress-bar');
  const tierText = document.getElementById('current-tier-text');
  const milestones = document.querySelectorAll('.progress-milestones .milestone');
  
  const simFrookka = document.getElementById('sim-frookka');
  const simBakery = document.getElementById('sim-bakery');
  const simNookka = document.getElementById('sim-nookka');
  const simReset = document.getElementById('sim-reset');
  const rewardCards = document.querySelectorAll('.reward-card');

  function updateLoyaltySystem() {
    // 1. Update Points text
    pointsDisplay.textContent = currentPoints;

    // 2. Update Progress Bar Fill Width
    const fillPercent = Math.min((currentPoints / maxPoints) * 100, 100);
    progressBar.style.width = `${fillPercent}%`;

    // 3. Determine and Update Tier Name & Color
    let tier = 'bronze';
    if (currentPoints >= 1000) {
      tier = 'platinum';
    } else if (currentPoints >= 500) {
      tier = 'gold';
    } else if (currentPoints >= 250) {
      tier = 'silver';
    }

    tierText.textContent = tier.charAt(0).toUpperCase() + tier.slice(1);
    tierText.className = `tier-value ${tier}`;

    // 4. Update Milestone highlights
    milestones[0].classList.add('active'); // Bronze always active
    
    if (currentPoints >= 250) {
      milestones[1].classList.add('active');
    } else {
      milestones[1].classList.remove('active');
    }

    if (currentPoints >= 500) {
      milestones[2].classList.add('active');
    } else {
      milestones[2].classList.remove('active');
    }

    if (currentPoints >= 1000) {
      milestones[3].classList.add('active-platinum');
    } else {
      milestones[3].classList.remove('active-platinum');
    }

    // 5. Update Reward Cards states
    rewardCards.forEach(card => {
      const cost = parseInt(card.dataset.cost);
      const btn = card.querySelector('.btn-reward');
      const brandStr = card.querySelector('.reward-brand').textContent.toLowerCase();

      let brandColorClass = 'cost-nookka';
      if (brandStr.includes('frookka')) brandColorClass = 'cost-frookka';
      if (brandStr.includes('bakery')) brandColorClass = 'cost-bakery';

      if (currentPoints >= cost) {
        card.classList.remove('locked');
        card.classList.add('unlocked');
        card.classList.add(brandColorClass);
        btn.disabled = false;
        btn.textContent = 'Claim Reward';
      } else {
        card.classList.add('locked');
        card.classList.remove('unlocked');
        card.classList.remove(brandColorClass);
        btn.disabled = true;
        btn.textContent = `Need ${cost - currentPoints} more pts`;
      }
    });
  }

  // Event Listeners for Sim buttons
  if (simFrookka) {
    simFrookka.addEventListener('click', () => {
      currentPoints = Math.min(currentPoints + 50, maxPoints);
      updateLoyaltySystem();
    });
  }

  if (simBakery) {
    simBakery.addEventListener('click', () => {
      currentPoints = Math.min(currentPoints + 80, maxPoints);
      updateLoyaltySystem();
    });
  }

  if (simNookka) {
    simNookka.addEventListener('click', () => {
      currentPoints = Math.min(currentPoints + 150, maxPoints);
      updateLoyaltySystem();
    });
  }

  if (simReset) {
    simReset.addEventListener('click', () => {
      currentPoints = 100;
      updateLoyaltySystem();
    });
  }

  // Initial update call
  updateLoyaltySystem();

  // Interactive Menu Category Filter Tabs
  const menuFilterBtns = document.querySelectorAll('.menu-filter-btn');
  const menuItemCols = document.querySelectorAll('.menu-item-col');

  if (menuFilterBtns.length > 0 && menuItemCols.length > 0) {
    menuFilterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Toggle active filter button
        menuFilterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterVal = btn.dataset.filter;

        menuItemCols.forEach(col => {
          if (filterVal === 'all' || col.dataset.category === filterVal) {
            col.style.display = 'block';
            col.style.opacity = '1';
          } else {
            col.style.display = 'none';
            col.style.opacity = '0';
          }
        });
      });
    });
  }

  // Editorial Gallery Slider Logic
  const slides = document.querySelectorAll('.gallery-slide');
  const prevBtn = document.getElementById('slider-prev');
  const nextBtn = document.getElementById('slider-next');
  const dots = document.querySelectorAll('.indicator-dot');
  const thumbBtns = document.querySelectorAll('.thumb-btn');
  const sliderContainer = document.getElementById('editorial-slider');
  
  let currentSlideIndex = 0;
  let slideInterval;
  const slideDuration = 5000; // 5 seconds auto-advance

  function showSlide(index) {
    if (!slides.length) return;

    // Remove active class from current slide, dot, and thumb
    slides[currentSlideIndex].classList.remove('active');
    if (dots[currentSlideIndex]) dots[currentSlideIndex].classList.remove('active');
    if (thumbBtns[currentSlideIndex]) thumbBtns[currentSlideIndex].classList.remove('active');

    // Update index
    currentSlideIndex = (index + slides.length) % slides.length;

    // Add active class to new slide, dot, and thumb
    slides[currentSlideIndex].classList.add('active');
    if (dots[currentSlideIndex]) dots[currentSlideIndex].classList.add('active');
    if (thumbBtns[currentSlideIndex]) thumbBtns[currentSlideIndex].classList.add('active');
  }

  function nextSlide() {
    showSlide(currentSlideIndex + 1);
  }

  function prevSlide() {
    showSlide(currentSlideIndex - 1);
  }

  function startAutoAdvance() {
    slideInterval = setInterval(nextSlide, slideDuration);
  }

  function stopAutoAdvance() {
    clearInterval(slideInterval);
  }

  // Event Listeners
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      stopAutoAdvance();
      startAutoAdvance();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      stopAutoAdvance();
      startAutoAdvance();
    });
  }

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      showSlide(idx);
      stopAutoAdvance();
      startAutoAdvance();
    });
  });

  thumbBtns.forEach((thumb, idx) => {
    thumb.addEventListener('click', () => {
      showSlide(idx);
      stopAutoAdvance();
      startAutoAdvance();
    });
  });

  if (sliderContainer) {
    sliderContainer.addEventListener('mouseenter', stopAutoAdvance);
    sliderContainer.addEventListener('mouseleave', startAutoAdvance);
  }

  // Initialize Slider
  if (slides.length > 0) {
    startAutoAdvance();
  }
});



