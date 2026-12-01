// قائمة الموبايل
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// ظهور العناصر بهدوء أثناء التمرير
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("visible"));
}

// السنة الحالية في أسفل الصفحة
const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

/*
  لتفعيل زر الاتصال:
  اكتب رقم المركز بصيغة دولية داخل المتغير أدناه.
  مثال توضيحي فقط: 201XXXXXXXXX
*/
const CENTER_PHONE = "201155750701";
const callLink = document.getElementById("call-link");

if (callLink && CENTER_PHONE.trim() !== "") {
  callLink.href = `tel:${CENTER_PHONE}`;
  const note = callLink.parentElement.querySelector("small");
  if (note) note.textContent = "اضغط على الزر للاتصال بالمركز.";
} else if (callLink) {
  callLink.addEventListener("click", (event) => {
    event.preventDefault();
  });
}
