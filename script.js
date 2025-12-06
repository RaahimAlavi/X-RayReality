const body = document.querySelector('body');

body.addEventListener('mousemove', (e) => {
    
    body.style.setProperty('--x', e.clientX + 'px');
    body.style.setProperty('--y', e.clientY + 'px');

});