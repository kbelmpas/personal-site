window.TESTIMONIALS = [
  {
    text: "Ο κύριος Κωνσταντίνος με βοήθησε να καταλάβω ότι η Φυσική δεν είναι απλά παπαγαλία. Με τη μέθοδό του πήγα από το 12 στο 18!",
    name: "Μαρία Κ.",
    detail: "Γ' Λυκείου",
    highlight: "από το 12 στο 18"
  },
  {
    text: "Πήρα με δισταγμό τον Οδηγό Επιβίωσης στη Φυσική, αλλά τελικά το παιδί μου βοηθήθηκε πολύ στις Πανελλήνιες του 2026.",
    name: "Παναγιώτης",
    detail: "πατέρας",
    highlight: "βοηθήθηκε πολύ στις Πανελλήνιες του 2026"
  },
  {
    text: "Ο κ. Κωνσταντίνος σε κάνει να καταλαβαίνεις ότι η Φυσική δεν είναι μόνο τύποι, αλλά βρίσκει εφαρμογές παντού. Πήγα από το 9 στο 16.",
    name: "Κώστας",
    detail: "Γ' Λυκείου",
    highlight: "από το 9 στο 16"
  },
  {
    text: "Αν και νέος, ο Κωνσταντίνος εμπνέει μια σιγουριά και κάνει τα παιδιά να προσπαθήσουν περισσότερο.",
    name: "Γιώργος",
    detail: "πατέρας"
  },
  {
    text: "Στην αρχή ήμουν διστακτική με τα online μαθήματα, αλλά ο μικρός τα έχει λατρέψει. Οι μετακινήσεις πέρα-δώθε σταμάτησαν, κάτι πολύ σημαντικό για εμάς. Αυτό που ξεχωρίζω είναι η οργάνωσή του, τόσο στο μάθημα όσο και στη συνεργασία μας.",
    name: "Κατερίνα",
    detail: "μητέρα"
  },
  {
    text: "Κάνουμε μάθημα με τον Κωνσταντίνο από παλιά, όταν δίδασκε ακόμα δια ζώσης. Πλέον συνεχίζουμε online λόγω της μετακόμισής του. Η μικρή μου δεν δέχεται άλλον καθηγητή και μετράει πολύ τη γνώμη του.",
    name: "Ορέστης",
    detail: "πατέρας"
  }
];

(function () {
  function initTestimonialCarousel() {
    var testimonialsSection = document.getElementById('testimonials');
    var carousel = document.getElementById('testimonial-carousel');
    var carouselTrack = document.getElementById('carousel-track');
    var carouselDotsWrap = document.getElementById('carousel-dots');
    var carouselPrevBtn = document.getElementById('carousel-prev');
    var carouselNextBtn = document.getElementById('carousel-next');

    if (testimonialsSection && carousel && carouselTrack && carouselDotsWrap) {
      if (!window.TESTIMONIALS || window.TESTIMONIALS.length === 0) {
        testimonialsSection.style.display = 'none';
      } else {
        var items = window.TESTIMONIALS;
        var total = items.length;
        var activeIndex = 0;
        var cardEls = [];
        var dotEls = [];
        var isPaused = false;
        var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        function escapeHtml(str) {
          return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        }

        function highlightText(t) {
          var safeText = escapeHtml(t.text);
          if (t.highlight) {
            var safeHighlight = escapeHtml(t.highlight);
            safeText = safeText.split(safeHighlight).join('<strong>' + safeHighlight + '</strong>');
          }
          return safeText;
        }

        items.forEach(function (t, i) {
          var wrap = document.createElement('div');
          wrap.className = 'carousel-card';
          wrap.setAttribute('data-index', i);
          wrap.setAttribute('role', 'group');
          wrap.setAttribute('aria-label', 'Μαρτυρία ' + (i + 1) + ' από ' + total);

          var card = document.createElement('div');
          card.className = 'card testimonial-card' + (t.text.length <= 150 ? ' is-short' : '');

          var text = document.createElement('p');
          text.className = 'testimonial-text';
          text.innerHTML = highlightText(t);
          card.appendChild(text);

          var footer = document.createElement('div');
          footer.className = 'testimonial-footer';

          if (t.image) {
            var img = document.createElement('img');
            img.className = 'testimonial-avatar';
            img.src = t.image;
            img.alt = t.name || '';
            footer.appendChild(img);
          }

          var names = document.createElement('div');
          var name = document.createElement('p');
          name.className = 'testimonial-name';
          name.textContent = t.name || '';
          names.appendChild(name);

          if (t.detail) {
            var detail = document.createElement('p');
            detail.className = 'testimonial-detail';
            detail.textContent = t.detail;
            names.appendChild(detail);
          }

          footer.appendChild(names);
          card.appendChild(footer);
          wrap.appendChild(card);

          wrap.addEventListener('click', function () {
            goTo(i);
          });

          carouselTrack.appendChild(wrap);
          cardEls.push(wrap);

          var dot = document.createElement('button');
          dot.type = 'button';
          dot.className = 'carousel-dot';
          dot.setAttribute('aria-label', 'Μαρτυρία ' + (i + 1));
          dot.addEventListener('click', function () {
            goTo(i);
          });
          carouselDotsWrap.appendChild(dot);
          dotEls.push(dot);
        });

        function renderCarousel() {
          cardEls.forEach(function (el, i) {
            var offset = (i - activeIndex + total) % total;
            var pos;
            if (offset === 0) pos = 'active';
            else if (offset === 1) pos = 'next';
            else if (offset === total - 1) pos = 'prev';
            else pos = 'hidden';
            el.setAttribute('data-pos', pos);
          });
          dotEls.forEach(function (el, i) {
            el.classList.toggle('is-active', i === activeIndex);
          });
        }

        function goTo(index) {
          activeIndex = ((index % total) + total) % total;
          renderCarousel();
        }

        function nextSlide() { goTo(activeIndex + 1); }
        function prevSlide() { goTo(activeIndex - 1); }

        if (carouselPrevBtn) carouselPrevBtn.addEventListener('click', prevSlide);
        if (carouselNextBtn) carouselNextBtn.addEventListener('click', nextSlide);

        if (!prefersReducedMotion && total > 1) {
          setInterval(function () {
            if (!isPaused) nextSlide();
          }, 5000);
        }

        carousel.addEventListener('mouseenter', function () { isPaused = true; });
        carousel.addEventListener('mouseleave', function () { isPaused = false; });

        var touchStartX = 0;
        var touchDeltaX = 0;

        carousel.addEventListener('touchstart', function (e) {
          isPaused = true;
          touchStartX = e.touches[0].clientX;
          touchDeltaX = 0;
        }, { passive: true });

        carousel.addEventListener('touchmove', function (e) {
          touchDeltaX = e.touches[0].clientX - touchStartX;
        }, { passive: true });

        carousel.addEventListener('touchend', function () {
          if (Math.abs(touchDeltaX) > 40) {
            if (touchDeltaX < 0) nextSlide();
            else prevSlide();
          }
          isPaused = false;
        });

        renderCarousel();
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTestimonialCarousel);
  } else {
    initTestimonialCarousel();
  }
})();
