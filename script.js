// Smooth scrolling for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Animate skill bars when in view
function animateSkills() {
  const skillPercs = document.querySelectorAll('.skill-percentage');
  skillPercs.forEach(sp => {
    const rect = sp.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
      const percent = sp.getAttribute('data-percent');
      sp.style.width = percent;
    }
  });
}

window.addEventListener('scroll', animateSkills);

// Trigger once
window.addEventListener('load', animateSkills);
