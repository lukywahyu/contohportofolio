// Smooth scrolling for navigation links
document.querySelectorAll('.nav-links a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });

        // Close nav on mobile after clicking a link
        if (window.innerWidth <= 768) {
            const navLinks = document.querySelector('.nav-links');
            const burger = document.querySelector('.burger');
            navLinks.classList.remove('nav-active');
            burger.classList.remove('toggle');
        }
    });
});

// Burger menu functionality
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
    navLinks.classList.toggle('nav-active');
    burger.classList.toggle('toggle');
});

// Reveal sections on scroll
const sections = document.querySelectorAll('.reveal');

const revealSection = (entries, observer) => {
    const [entry] = entries;

    if (!entry.isIntersecting) return;

    entry.target.classList.add('active');
    observer.unobserve(entry.target);
};

const sectionObserver = new IntersectionObserver(revealSection, {
    root: null,
    threshold: 0.15, // Trigger when 15% of the section is visible
});

sections.forEach(section => {
    sectionObserver.observe(section);
});

// Optional: Change navbar background on scroll (uncomment if you want this feature)
// const navbar = document.querySelector('.navbar');
// window.addEventListener('scroll', () => {
//     if (window.scrollY > 50) {
//         navbar.style.backgroundColor = '#2c3e50';
//         navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
//     } else {
//         navbar.style.backgroundColor = 'transparent';
//         navbar.style.boxShadow = 'none';
//     }
// });