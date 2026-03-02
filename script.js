const menuBTn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');
const menuBtnIcon = menuBTn.querySelector('i');
menuBTn.addEventListener('click', (e) => {
    navLinks.classList.toggle('open');

    const isOpen = navLinks.classList.contains('open');
    menuBTn.setAttribute('class', isOpen ? 'fa-duotone fa-solid fa-xmark' : 'fa-duotone fa-solid fa-bars');
});

navLinks.addEventListener('click', (e) => { navLinks.classList.remove("open");
    menuBTn.setAttribute('class', 'fa-duotone fa-solid fa-bars');
    
})

const scrollRevealOption = {
    origin:"bottom",
    distance:"50px",
    duration: 1000,
   
};
scrollReveal().reveal('.header-image img',{
    ...scrollRevealOption,
    origin:"right",

});
scrollReveal().reveal('.header-content h1',{
    ...scrollRevealOption,
    delay: 500,

});
scrollReveal().reveal('.header-content h2',{
    ...scrollRevealOption,
    delay: 1000,

});
scrollReveal().reveal('.header-content p',{
    ...scrollRevealOption,
    delay: 1500,

});
scrollReveal().reveal('.header-btn', {
    ...scrollRevealOption,
    delay: 2000,

});

scrollReveal().reveal('.about-image img',{
    ...scrollRevealOption,
    origin: left,

});
scrollReveal().reveal('.about-content .section-header',{
    ...scrollRevealOption,
    delay: 500,

});
scrollReveal().reveal('.about-content p',{
    ...scrollRevealOption,
    delay: 1000,

});
scrollReveal().reveal('.about-btn',{
    ...scrollRevealOption,
    delay: 500,

});
scrollReveal().reveal('.service-card', {
    ...scrollRevealOption,
  duration: 1000,
  interval: 500,
});

scrollReveal().reveal(".facility-content .section-header",{
    ...scrollRevealOption,

});
scrollReveal().reveal(".facility-content p",{
    ...scrollRevealOption,
    delay: 500,
})
scrollReveal().reveal(".mentor-card",{
    ...scrollRevealOption,
    interval: 500,
})

scrollReveal().reveal(".banner-content h2",{
    ...scrollRevealOption,

});
scrollReveal().reveal(".banner-content p",{
    ...scrollRevealOption,
    delay: 500,
})
