
    document.querySelectorAll('[data-accordion-target]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = document.querySelector(btn.getAttribute('data-accordion-target'));
        target.classList.toggle('hidden');
      });
    });
  
