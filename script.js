// Initialize AOS (scroll animations)
AOS.init({
  duration: 1200,
  offset: 100
});

document.addEventListener("DOMContentLoaded", () => {
  // Fade-up elements (staggered)
  const fadeElements = document.querySelectorAll(".fade-up");
  fadeElements.forEach((el, i) => {
    setTimeout(() => {
      el.classList.add("show");
    }, i * 200);
  });

  // Mobile menu toggle
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      hamburger.textContent = navLinks.classList.contains("active") ? "✖" : "☰";
    });
  }

  // Animate cards on scroll
  window.addEventListener("scroll", () => {
    document.querySelectorAll(".fade-card").forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        el.classList.add("show");
      }
    });
  });

  // Currency Converter
  const apiKey = '47d7d819e35359c5092eed13';

  const currencyToCountry = {
    USD: 'US',
    EUR: 'EU',
    GBP: 'GB',
    JPY: 'JP'
  };

  const fromCurrency = document.getElementById("fromCurrency");
  const toCurrency = document.getElementById("toCurrency");
  const fromAmount = document.getElementById("fromAmount");
  const toAmount = document.getElementById("toAmount");
  const swap = document.querySelector(".swap");

  async function fetchExchangeRate(base, target) {
    const url = `https://v6.exchangerate-api.com/v6/${apiKey}/pair/${base}/${target}`;
    const res = await fetch(url);
    const data = await res.json();
    return data.conversion_rate;
  }

  async function updateConverter() {
    const from = fromCurrency.value;
    const to = toCurrency.value;
    const amount = parseFloat(fromAmount.value) || 0;

    if(amount <= 0){
      toAmount.value = "0.00";
      return;
    }

    try {
      const rate = await fetchExchangeRate(from, to);
      const converted = (amount * rate).toFixed(2);
      toAmount.value = converted;

      // Update flags
      const fromFlag = fromAmount.closest(".currency-input").querySelector(".currency-flag img");
      const toFlag = toAmount.closest(".currency-input").querySelector(".currency-flag img");

      fromFlag.src = `https://flagcdn.com/w40/${currencyToCountry[from].toLowerCase()}.png`;
      toFlag.src = `https://flagcdn.com/w40/${currencyToCountry[to].toLowerCase()}.png`;

    } catch (err) {
      console.error("Conversion error:", err);
      toAmount.value = "Error";
    }
  }

  // Event listeners
  fromCurrency.addEventListener("change", updateConverter);
  toCurrency.addEventListener("change", updateConverter);
  fromAmount.addEventListener("input", updateConverter);
  swap.addEventListener("click", () => {
    [fromCurrency.value, toCurrency.value] = [toCurrency.value, fromCurrency.value];
    updateConverter();
  });

  // Initial run
  updateConverter();
});
 // Footer language dropdown toggle
  const footerLang = document.querySelector(".footer-bottom .language");
  const footerBtn = footerLang?.querySelector(".lang-btn");

  if (footerBtn) {
    footerBtn.addEventListener("click", (e) => {
      e.stopPropagation(); 
      footerLang.classList.toggle("active");
    });
  }

  // Close dropdown when clicking outside
  document.addEventListener("click", (e) => {
    if (footerLang && !footerLang.contains(e.target)) {
      footerLang.classList.remove("active");
    }
  });
