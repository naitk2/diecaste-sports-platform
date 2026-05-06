// Mobile navigation toggle
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');
const scrollLinks = document.querySelectorAll('.nav-links a');

// Smooth scrolling
scrollLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    // Prevent default anchor behavior
    e.preventDefault();

    // Navigate to the target section
    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    targetSection.scrollIntoView({ behavior: 'smooth' });

    // Close mobile menu if open
    navLinks.classList.remove('active');
    burger.classList.remove('toggle');
  });
});

// Navigation highlighting on scroll
const sections = document.querySelectorAll('section');
const navLi = document.querySelectorAll('.nav-links li');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop - sectionHeight / 3) {
      current = section.getAttribute('id');
    }
  });

  navLi.forEach(li => {
    li.classList.remove('active');
    if (li.querySelector('a').getAttribute('href') === `#${current}`) {
      li.classList.add('active');
    }
  });
});

// Burger menu toggle
burger.addEventListener('click', () => {
  // Toggle nav
  navLinks.classList.toggle('active');
  
  // Burger animation
  burger.classList.toggle('toggle');
});