
const banner = document.getElementById('banner');
const accept = document.getElementById('accept');


window.addEventListener('scroll', () => {
  if (window.scrollY > 200) {
    banner.style.display = 'block';
  }
  if (window.scrollY < 200) {
    banner.style.display = 'none';
  }
  if (window.scrollY > 3500) {
    banner.style.display = 'none';
  }
});

// ChatGPT: Hoe kan ik een element laten verschijnen als je naar beneden scrollt? 
