
//======================================///
window.addEventListener("scroll", function () {
        const navbar = document.querySelector(".navbar");
        const logoLight = document.querySelector(".logo-light");
        const logoDark = document.querySelector(".logo-dark");

        if (window.scrollY > 50) {
          navbar.classList.add("scrolled");
          logoLight.classList.add("d-none");
          logoDark.classList.remove("d-none");
        } else {
          navbar.classList.remove("scrolled");
          logoLight.classList.remove("d-none");
          logoDark.classList.add("d-none");
        }
      });
      //=============================================//

      document.addEventListener("DOMContentLoaded", function () {
        const headings = document.querySelectorAll("#services h4");
        const leftBlockWrapper = document.querySelector(".heading-wrapper");
        const leftBlockParagraph = document.querySelector("#services p");
        const rightLists = document.querySelectorAll("#services ul");

        headings.forEach((h) => h.classList.add("fade-in-up"));
        leftBlockWrapper.classList.add("slide-left");
        leftBlockParagraph.classList.add("slide-left");
        rightLists.forEach((list) => list.classList.add("slide-right"));

        setTimeout(() => {
          headings.forEach((h, index) => {
            setTimeout(() => {
              h.classList.add("show");
            }, index * 300);
          });

          setTimeout(() => {
            leftBlockWrapper.classList.add("show");
          }, headings.length * 300 + 300);

          setTimeout(() => {
            leftBlockParagraph.classList.add("show");
          }, headings.length * 300 + 600);

          setTimeout(() => {
            rightLists.forEach((list, index) => {
              setTimeout(() => {
                list.classList.add("show");
              }, index * 300);
            });
          }, headings.length * 300 + 1000);
        }, 500);
      });
      
      //====================================//
      document.addEventListener("DOMContentLoaded", function () {
        const cards = document.querySelectorAll("#team .card-item");

        cards.forEach((card) => card.classList.remove("show"));

        setTimeout(() => {
          cards.forEach((card, index) => {
            setTimeout(() => {
              card.classList.add("show");
            }, index * 400);
          });
        }, 500);
      });