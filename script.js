const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');

  question.addEventListener('click', () => {
    item.classList.toggle('active');
  });
});



  const ham = document.querySelector(".ham");
  const navItems = document.querySelector(".nav-items");

  ham.addEventListener("click", () => {
    navItems.classList.toggle("show");
  });



