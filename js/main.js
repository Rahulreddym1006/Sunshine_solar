// links made from the details in data.js
function phoneLink() {
  return "tel:" + company.phone.replace(/\s/g, "");
}

function whatsappLink(text) {
  let link = "https://wa.me/" + company.whatsapp.replace(/\D/g, "");
  if (text) {
    link += "?text=" + encodeURIComponent(text);
  }
  return link;
}

function instagramLink() {
  return "https://instagram.com/" + company.instagram;
}

function mailLink() {
  return "mailto:" + company.email;
}

function navLink(page, link, text) {
  let active = "";
  if (document.body.id === page) {
    active = "active";
  }
  return `<a href="${link}" class="${active}">${text}</a>`;
}

// header and footer are made here so we only change them in one place
function showHeader() {
  document.getElementById("header").innerHTML = `
    <div class="top-bar">
      <div class="container top-bar-inner">
        <p><i class="fa-solid fa-sun"></i> PM Surya Ghar subsidy up to ₹78,000 available</p>
        <div class="top-links">
          <a href="${phoneLink()}"><i class="fa-solid fa-phone"></i>${company.phone}</a>
          <a href="${whatsappLink()}" target="_blank"><i class="fa-brands fa-whatsapp"></i>${company.whatsapp}</a>
          <a href="${instagramLink()}" target="_blank" aria-label="Instagram"><i class="fa-brands fa-instagram"></i>Instagram</a>
        </div>
      </div>
    </div>
    <nav class="navbar">
      <div class="container nav-inner">
        <a href="index.html" class="logo">
          <img src="assets/logo.jpeg" alt="Sunshine Solar Solutions logo">
          <span><b>Sunshine</b>Solar Solutions</span>
        </a>
        <button class="menu-btn" id="menu-btn" onclick="toggleMenu()" aria-label="Open menu">
          <i class="fa-solid fa-bars"></i>
        </button>
        <div class="nav-links" id="nav-links">
          ${navLink("home", "index.html", "Home")}
          ${navLink("about", "about.html", "About Us")}
          ${navLink("services", "services.html", "Services")}
          ${navLink("work", "work.html", "Our Work")}
          ${navLink("contact", "contact.html", "Contact")}
          <a href="contact.html#enquiry" class="btn btn-small">Free Quote</a>
        </div>
      </div>
    </nav>`;
}

function showFooter() {
  document.getElementById("footer").innerHTML = `
    <div class="container footer-grid">
      <div>
        <img src="assets/logo.jpeg" class="footer-logo" alt="Sunshine Solar Solutions">
        <p>${company.tagline}. Rooftop solar for homes and businesses in Vijayawada, with government subsidy and bank loan help.</p>
        <div class="social">
          <a href="${phoneLink()}" aria-label="Call"><i class="fa-solid fa-phone"></i></a>
          <a href="${whatsappLink()}" target="_blank" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>
          <a href="${instagramLink()}" target="_blank" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
          <a href="${mailLink()}" aria-label="Email"><i class="fa-solid fa-envelope"></i></a>
        </div>
      </div>
      <div class="footer-links">
        <h4>Quick Links</h4>
        <a href="index.html">Home</a>
        <a href="about.html">About Us</a>
        <a href="services.html">Services</a>
        <a href="work.html">Our Work</a>
        <a href="contact.html">Contact</a>
      </div>
      <div class="footer-links">
        <h4>Services</h4>
        <a href="services.html">Home Rooftop Solar</a>
        <a href="services.html">Business Solar</a>
        <a href="services.html">Battery Backup</a>
        <a href="services.html">Subsidy & Loans</a>
        <a href="services.html">Service & Cleaning</a>
      </div>
      <div class="footer-contact">
        <h4>Contact Us</h4>
        <p><i class="fa-solid fa-location-dot"></i>${company.address}</p>
        <p><i class="fa-solid fa-phone"></i><a href="${phoneLink()}">${company.phone}</a></p>
        <p><i class="fa-brands fa-whatsapp"></i><a href="${whatsappLink()}" target="_blank">${company.whatsapp}</a></p>
        <p><i class="fa-solid fa-envelope"></i><a href="${mailLink()}">${company.email}</a></p>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="container">
        <p>&copy; ${new Date().getFullYear()} ${company.name}. All rights reserved.</p>
        <p>GSTIN: ${company.gstin} | Proprietor: ${company.owner}</p>
      </div>
    </div>

    <a href="${whatsappLink("Hi, I want to know about rooftop solar")}" class="whatsapp-float" target="_blank" aria-label="Chat on WhatsApp">
      <i class="fa-brands fa-whatsapp"></i>
    </a>

    <div class="photo-box" id="photo-box" onclick="closeWork(event)">
      <div class="photo-box-inner">
        <button class="photo-close" onclick="closeWork()" aria-label="Close">&times;</button>
        <img id="photo-box-img" src="" alt="">
        <div class="photo-box-text">
          <span class="work-size" id="photo-box-size"></span>
          <h3 id="photo-box-title"></h3>
          <p class="work-place" id="photo-box-place"></p>
          <p id="photo-box-about"></p>
        </div>
      </div>
    </div>`;
}

function toggleMenu() {
  const links = document.getElementById("nav-links");
  const icon = document.querySelector("#menu-btn i");
  links.classList.toggle("open");

  if (links.classList.contains("open")) {
    icon.className = "fa-solid fa-xmark";
  } else {
    icon.className = "fa-solid fa-bars";
  }
}

// any element with these classes gets our details
function fillContactLinks() {
  document.querySelectorAll(".phone-link").forEach(a => a.href = phoneLink());
  document.querySelectorAll(".whatsapp-link").forEach(a => a.href = whatsappLink("Hi, I want to know about rooftop solar"));
  document.querySelectorAll(".insta-link").forEach(a => a.href = instagramLink());
  document.querySelectorAll(".mail-link").forEach(a => a.href = mailLink());

  document.querySelectorAll(".phone-text").forEach(el => el.textContent = company.phone);
  document.querySelectorAll(".whatsapp-text").forEach(el => el.textContent = company.whatsapp);
  document.querySelectorAll(".insta-text").forEach(el => el.textContent = "@" + company.instagram);
  document.querySelectorAll(".mail-text").forEach(el => el.textContent = company.email);
  document.querySelectorAll(".address-text").forEach(el => el.textContent = company.address);
  document.querySelectorAll(".gst-text").forEach(el => el.textContent = company.gstin);
  document.querySelectorAll(".owner-text").forEach(el => el.textContent = company.owner);

  const map = document.getElementById("map");
  if (map) {
    map.src = "https://maps.google.com/maps?q=" + encodeURIComponent(company.mapSearch) + "&z=15&output=embed";
  }
}

// work cards
function workCard(work, index) {
  return `
    <div class="work-card fade-in">
      <button class="work-photo" onclick="openWork(${index})" aria-label="View ${work.title}">
        <img src="${work.photo}" alt="${work.title}" loading="lazy">
        <span class="work-size">${work.size}</span>
      </button>
      <div class="work-info">
        <h3>${work.title}</h3>
        <p class="work-place"><i class="fa-solid fa-location-dot"></i> ${work.place}</p>
        <p>${work.about}</p>
        <span class="work-date"><i class="fa-regular fa-calendar"></i> ${work.date}</span>
      </div>
    </div>`;
}

function showWorks(type) {
  let html = "";
  let count = 0;

  for (let i = 0; i < works.length; i++) {
    if (type === "all" || works[i].type === type) {
      html += workCard(works[i], i);
      count++;
    }
  }

  if (count === 0) {
    html = `<p class="no-work">No projects here yet. Check back soon!</p>`;
  }

  document.getElementById("work-list").innerHTML = html;
  document.getElementById("work-count").textContent = "Showing " + count + " projects";
  watchFadeIns();
}

function filterWorks(type, button) {
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  button.classList.add("active");
  showWorks(type);
}

// home page only shows the latest 3
function showLatestWorks() {
  let html = "";
  for (let i = 0; i < works.length && i < 3; i++) {
    html += workCard(works[i], i);
  }
  document.getElementById("latest-work").innerHTML = html;
}

function openWork(index) {
  const work = works[index];
  document.getElementById("photo-box-img").src = work.photo;
  document.getElementById("photo-box-img").alt = work.title;
  document.getElementById("photo-box-size").textContent = work.size;
  document.getElementById("photo-box-title").textContent = work.title;
  document.getElementById("photo-box-place").textContent = work.place + "  |  " + work.date;
  document.getElementById("photo-box-about").textContent = work.about;
  document.getElementById("photo-box").classList.add("open");
}

function closeWork(e) {
  // only close when clicking the dark area or the x button
  if (e && e.target.id !== "photo-box") {
    return;
  }
  document.getElementById("photo-box").classList.remove("open");
}

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    closeWork();
  }
});

// savings calculator on home page
// 1 kW makes about 120 units a month (same as our flyer: 2 kW = 240 units)
function calculateSavings() {
  const units = Number(document.getElementById("units").value);
  const result = document.getElementById("calc-results");

  if (!units || units < 1) {
    document.getElementById("calc-error").textContent = "Please enter the units from your current bill.";
    result.classList.remove("show");
    return;
  }
  document.getElementById("calc-error").textContent = "";

  let kw = Math.ceil(units / 120);
  if (kw > 10) {
    kw = 10;
  }

  // pm surya ghar: 30,000 per kW for first 2 kW, max 78,000 from 3 kW
  let subsidy = 78000;
  if (kw === 1) {
    subsidy = 30000;
  } else if (kw === 2) {
    subsidy = 60000;
  }

  document.getElementById("calc-kw").textContent = kw + " kW";
  document.getElementById("calc-units").textContent = (kw * 120) + " units";
  document.getElementById("calc-subsidy").textContent = "₹" + subsidy.toLocaleString("en-IN");
  document.getElementById("calc-panels").textContent = Math.ceil(kw * 1000 / 550) + " panels";
  result.classList.add("show");
}

// sending enquiries to our gmail using formsubmit.co (free, no server needed)
// the first time someone sends a form, formsubmit mails us an "activate" link. click it once
function sendEnquiry(e) {
  e.preventDefault();
  const form = e.target;
  const button = form.querySelector("button[type=submit]");
  const msg = form.querySelector(".form-msg");
  const oldText = button.innerHTML;

  const data = Object.fromEntries(new FormData(form));
  data._subject = "New website enquiry from " + data.name;
  data._template = "table";

  button.disabled = true;
  button.innerHTML = "Sending...";
  msg.className = "form-msg";
  msg.textContent = "";

  fetch("https://formsubmit.co/ajax/" + company.email, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json"
    },
    body: JSON.stringify(data)
  })
    .then(res => res.json())
    .then(result => {
      if (result.success === "true" || result.success === true) {
        msg.className = "form-msg success";
        msg.textContent = "Thank you! We got your details and will call you soon.";
        form.reset();
      } else {
        throw new Error(result.message);
      }
    })
    .catch(err => {
      console.log(err);
      msg.className = "form-msg error";
      msg.textContent = "Sorry, it did not send. Please call or WhatsApp us on " + company.phone + ".";
    })
    .finally(() => {
      button.disabled = false;
      button.innerHTML = oldText;
    });
}

// same form, but opens whatsapp with the details typed in
function sendOnWhatsapp(button) {
  const form = button.closest("form");
  if (!form.reportValidity()) {
    return;
  }

  let text = "Hi Sunshine Solar, I want a quote for rooftop solar.\n";
  const data = new FormData(form);
  for (const [key, value] of data) {
    if (value && key[0] !== "_" && key !== "form") {
      text += key.charAt(0).toUpperCase() + key.slice(1) + ": " + value + "\n";
    }
  }
  window.open(whatsappLink(text), "_blank");
}

// small fade in when things scroll into view
let observer = null;
function watchFadeIns() {
  if (!observer) {
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
  }
  document.querySelectorAll(".fade-in:not(.show)").forEach(el => observer.observe(el));
}

// run everything
showHeader();
showFooter();
fillContactLinks();

if (document.getElementById("work-list")) {
  showWorks("all");
}
if (document.getElementById("latest-work")) {
  showLatestWorks();
}

document.querySelectorAll(".enquiry-form").forEach(form => {
  form.addEventListener("submit", sendEnquiry);
});

watchFadeIns();
