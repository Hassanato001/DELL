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
    distance:"20px",
    duration: 1000,
   
};
scrollRevealOption().reveal('.header-image img',{
    ...scrollRevealOption,
    origin:"right",

});
scrollRevealOption().reveal('.header-content h1',{
    ...scrollRevealOption,
    delay: 500,

});
scrollRevealOption().reveal('.header-content h2',{
    ...scrollRevealOption,
    delay: 1000,

});
scrollRevealOption().reveal('.header-content p',{
    ...scrollRevealOption,
    delay: 1500,

});
scrollRevealOption().reveal('.header-btn', {
    ...scrollRevealOption,
    delay: 2000,

});

scrollRevealOption().reveal('.about-image img',{
    ...scrollRevealOption,
    origin: left,

});
scrollRevealOption().reveal('.about-content .section-header',{
    ...scrollRevealOption,
    delay: 500,

});
scrollRevealOption().reveal('.about-content p',{
    ...scrollRevealOption,
    delay: 1000,

});
scrollRevealOption().reveal('.about-btn',{
    ...scrollRevealOption,
    delay: 500,

});
scrollRevealOption().reveal('.service-card', {
    ...scrollRevealOption,
  duration:1000,
  interval:500,
});

scrollRevealOption().reveal('.facility-content .section-header',{
    ...scrollRevealOption,

});
scrollRevealOption().reveal(".facility-content p",{
    ...scrollRevealOption,
    delay:500,
})
