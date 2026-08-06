import './index.css';

/**
 * Portfolio Interactivity Module
 * Handles scroll progress, project filters, copy email, back-to-top, active section observer, and contact form.
 */

function initPortfolio() {
  if ((window as any).__portfolio_initialized) return;
  (window as any).__portfolio_initialized = true;
  // 1. Toast Notification Helper
  function showToast(message: string, duration = 3000) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'px-4 py-2.5 rounded-full bg-zinc-900 text-white text-xs font-semibold shadow-xl border border-zinc-700 animate-slide-up flex items-center gap-2';
    toast.innerHTML = `
      <svg class="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
      </svg>
      <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('opacity-0', 'transition-opacity', 'duration-300');
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }

  // 2. Scroll Progress & Back to Top Button
  const progressBar = document.getElementById('scroll-progress');
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (progressBar) {
      progressBar.style.width = `${progress}%`;
    }

    if (backToTopBtn) {
      if (scrollTop > 400) {
        backToTopBtn.classList.remove('opacity-0', 'pointer-events-none');
        backToTopBtn.classList.add('opacity-100', 'pointer-events-auto');
      } else {
        backToTopBtn.classList.add('opacity-0', 'pointer-events-none');
        backToTopBtn.classList.remove('opacity-100', 'pointer-events-auto');
      }
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 3. Mobile Navigation Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isClosed = mobileMenu.classList.contains('hidden');
      if (isClosed) {
        mobileMenu.classList.remove('hidden');
        iconOpen?.classList.add('hidden');
        iconClose?.classList.remove('hidden');
      } else {
        mobileMenu.classList.add('hidden');
        iconOpen?.classList.remove('hidden');
        iconClose?.classList.add('hidden');
      }
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        iconOpen?.classList.remove('hidden');
        iconClose?.classList.add('hidden');
      });
    });
  }

  // 4. Copy Email to Clipboard
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.getAttribute('data-email') || 'asmtohahere@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        showToast('Email address copied to clipboard!');
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  }

  // 5. Project Filtering Logic
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetFilter = btn.getAttribute('data-filter') || 'all';

      filterBtns.forEach(b => {
        b.classList.remove('bg-zinc-900', 'text-white');
        b.classList.add('bg-zinc-100', 'text-zinc-600', 'hover:bg-zinc-200');
      });

      btn.classList.remove('bg-zinc-100', 'text-zinc-600', 'hover:bg-zinc-200');
      btn.classList.add('bg-zinc-900', 'text-white');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (targetFilter === 'all' || category === targetFilter) {
          (card as HTMLElement).style.display = 'block';
        } else {
          (card as HTMLElement).style.display = 'none';
        }
      });
    });
  });

  // 6. See More Projects Toggle
  const seeMoreBtn = document.getElementById('see-more-btn');
  const moreProjects = document.getElementById('more-projects');
  const seeMoreText = document.getElementById('see-more-text');
  const seeMoreIcon = document.getElementById('see-more-icon');

  if (seeMoreBtn && moreProjects) {
    seeMoreBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const isHidden = moreProjects.classList.contains('hidden');

      if (isHidden) {
        moreProjects.classList.remove('hidden');
        if (seeMoreText) seeMoreText.textContent = 'See fewer projects';
        if (seeMoreIcon) seeMoreIcon.style.transform = 'rotate(180deg)';
      } else {
        moreProjects.classList.add('hidden');
        if (seeMoreText) seeMoreText.textContent = 'See more projects';
        if (seeMoreIcon) seeMoreIcon.style.transform = 'rotate(0deg)';

        const projectSection = document.getElementById('projects');
        if (projectSection) {
          projectSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  }

  // 7. Active Navigation Observer
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section, header');

  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            const href = link.getAttribute('href')?.replace('#', '');
            if (href === id) {
              link.classList.add('text-zinc-900', 'border-zinc-900', 'font-bold');
              link.classList.remove('text-zinc-600', 'border-transparent');
            } else {
              link.classList.remove('text-zinc-900', 'border-zinc-900', 'font-bold');
              link.classList.add('text-zinc-600', 'border-transparent');
            }
          });
        }
      });
    }, { threshold: 0.2, rootMargin: '-10% 0px -50% 0px' });

    sections.forEach(sec => sectionObserver.observe(sec));
  }

  // 8. Contact Form Submission
  const contactForm = document.getElementById('contact-form') as HTMLFormElement | null;
  const formStatus = document.getElementById('form-status');
  const submitBtn = document.getElementById('contact-submit-btn') as HTMLButtonElement | null;

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const originalText = submitBtn ? submitBtn.textContent : 'Send Message';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending message...';
      }

      formStatus.className = 'text-xs text-center p-3 rounded-xl font-medium bg-zinc-100 text-zinc-600';
      formStatus.textContent = 'Submitting your message...';

      try {
        const formData = new FormData(contactForm);
        const object = Object.fromEntries(formData);
        const json = JSON.stringify(object);

        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: json
        });

        const result = await response.json();

        if (result.success) {
          formStatus.className = 'text-xs text-center p-3 rounded-xl border font-semibold bg-emerald-50 text-emerald-800 border-emerald-200';
          formStatus.textContent = 'Thank you! Your message has been sent successfully.';
          contactForm.reset();
          showToast('Message sent successfully!');

          setTimeout(() => {
            formStatus.classList.add('hidden');
          }, 6000);
        } else {
          throw new Error(result.message || 'Form submission failed.');
        }
      } catch (error: any) {
        formStatus.className = 'text-xs text-center p-3 rounded-xl border font-semibold bg-red-50 text-red-800 border-red-200';
        formStatus.textContent = error?.message || 'Something went wrong. Please try again.';
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        }
      }
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPortfolio);
} else {
  initPortfolio();
}
