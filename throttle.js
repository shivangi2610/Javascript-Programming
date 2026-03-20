function throttle(func, delay) {
    let lastCall = 0;
    return function(...args) {
        const now = Date.now();
        if(now - lastCall >= delay) {
            func(...args);
        }
    }
}

const scrollThrottle = throttle(() => {
    console.log('Scrolling...');
}, 1000);

window.addEventListener('scroll', scrollThrottle);