//  nav bar 

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
 

  toggle?.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
});

 
 let allProduct = [
    {
      logo: '💻',
      heading: "IT Services",
      paragraf: "Custom websites and web apps with modern frameworks and best performance practices.",
      link: "Learn More →",
      bgClass: "bg-blue"
    },
    {
      logo: "🛒",
      heading: "E-Commerce Solutions",
      paragraf: "Secure, scalable online stores with payment gateways and inventory systems.",
      link: "Learn More →",
      bgClass: "bg-orange"
    },
    {
      logo: "🧬",
      heading: "Scientific Services",
      paragraf: "Provide Meta Analysis and Bioinformatics Research.",
      link: "Learn More →",
      bgClass: "bg-darkblue"
    }
  ];

  let servicegrid = document.querySelector(".service-grid");

  // Create service cards
  allProduct.forEach(product => {
    let servicecard = document.createElement("div");
    servicecard.className = 'service-card';
    servicecard.innerHTML = `
      <div class="service-icon ${product.bgClass}">${product.logo}</div>
      <h3>${product.heading}</h3>
      <p>${product.paragraf}</p>
      <a href="#">${product.link}</a>
    `;
    servicegrid.appendChild(servicecard);
  });



//   card icon 

 let Technology = [
        {
            cardIcon:"🔗",
            cardHeasing:"High-Quality Code",
            cardPara:"Clean, maintainable, and scalable code following industry best practices."
        },
        {
            cardIcon:"⏱️",
            cardHeasing:"On-Time Delivery",
            cardPara:"Committed to meet deadlines without compromising on quality."
        },
        {
            cardIcon:"🎧",
            cardHeasing:"Cost-Effective",
            cardPara:"Premium quality solutions at competitive prices that fit your budget."
        },
        {
            cardIcon:"💰",
            cardHeasing:"Lifetime Support",
            cardPara:"Ongoing maintenance and support to ensure your success."
        }
    ];

    let cardIcon = [];
let whygrid = document.querySelector(".why-grid");

function cardShor(){
    let whycard = document.createElement("div");
    whycard.className = "why-card";
    whycard.innerHTML = `
    <div class="icon-box orange-bg">${cardIcon.cardIcon}</div>
      <h3>${cardIcon.cardHeasing}</h3>
      <p>${cardIcon.cardPara}</p>
    </div>`;
    whygrid.appendChild(whycard)
}
function initApp(){
Technology.forEach(card => {
    cardIcon = card;
    // console.log(cardIcon);
    cardShor();
});
}
initApp();





// ======== page 2
// +++++++++  services ========== 

    // Footer year
    // document.getElementById('year').textContent = new Date().getFullYear();

    // Services filter
    const buttons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('#servicesGrid .card');

    function setActive(btn) {
      buttons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
    }

    function filterCards(category) {
      cards.forEach(card => {
        const c = card.getAttribute('data-category');
        if (category === 'all' || c === category) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    }

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-filter');
        setActive(btn);
        filterCards(cat);
      });
    });

    function showPageFromHash() {
      const hash = window.location.hash.slice(1) || "home";

      // Toggle page visibility
      document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
      });

      const currentPage = document.getElementById(hash);
      if (currentPage) {
        currentPage.classList.add('active');
      }
      document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === "#" + hash) {
          link.classList.add('active');
        }
      });
    }
    // Initial load
    window.addEventListener("DOMContentLoaded", showPageFromHash);
    window.addEventListener("hashchange", showPageFromHash);

    ///////////////
    ///////////////
    ///////////////
  // ========= event =====
     const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPresent = document.getElementById('tab-present');
    const tabUpcoming = document.getElementById('tab-upcoming');
    const tabPast = document.getElementById('tab-past');

    function showTab(name){
      tabPresent.classList.add('hidden');
      tabUpcoming.classList.add('hidden');
      tabPast.classList.add('hidden');

      tabBtns.forEach(b=>{
        b.classList.remove('active');
        b.setAttribute('aria-selected','false');
      });

      const activeBtn = document.querySelector(`.tab-btn[data-tab="${name}"]`);
      activeBtn?.classList.add('active');
      activeBtn?.setAttribute('aria-selected','true');

      if(name === 'present') tabPresent.classList.remove('hidden');
      if(name === 'upcoming') tabUpcoming.classList.remove('hidden');
      if(name === 'past') tabPast.classList.remove('hidden');
    }

    tabBtns.forEach(btn=>{
      btn.addEventListener('click', ()=>{
        showTab(btn.getAttribute('data-tab'));
      });
    });

    // Poster modal
    const posterModal = document.getElementById('posterModal');
    const openPoster = document.getElementById('openPoster');
    const closePoster = document.getElementById('closePoster');

    function openModal(){
      posterModal.classList.add('open');
      posterModal.setAttribute('aria-hidden','false');
      document.body.style.overflow = 'hidden';
    }
    function closeModal(){
      posterModal.classList.remove('open');
      posterModal.setAttribute('aria-hidden','true');
      document.body.style.overflow = '';
    }

    openPoster?.addEventListener('click', openModal);
    closePoster?.addEventListener('click', closeModal);

    // close on backdrop click
    posterModal?.addEventListener('click', (e)=>{
      if(e.target === posterModal) closeModal();
    });

    // close on ESC
    window.addEventListener('keydown', (e)=>{
      if(e.key === 'Escape' && posterModal.classList.contains('open')) closeModal();
    });



    // ===========
    // team
    // ==========
        