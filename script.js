(function () {
  // Mobile menu
  var toggle = document.querySelector(".nav-mobile__toggle");
  var menu = document.getElementById("mobile-menu");

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
      toggle.classList.toggle("is-open", !open);
      menu.hidden = open;
    });

    menu.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
        toggle.classList.remove("is-open");
        menu.hidden = true;
      }
    });
  }

  // Contact form (Web3Forms)
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      var status = form.querySelector(".contact__status");
      var button = form.querySelector('button[type="submit"]');

      status.textContent = "";
      status.className = "contact__status";
      button.disabled = true;
      button.textContent = "Sending...";

      try {
        var response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: new FormData(form),
        });
        var result = await response.json();
        if (!result.success) throw new Error(result.message || "Request failed");
        status.textContent = "Message sent - thank you! I will get back to you soon.";
        status.classList.add("is-success");
        form.reset();
      } catch (error) {
        status.textContent = "Something went wrong. Please email me instead.";
        status.classList.add("is-error");
      } finally {
        button.disabled = false;
        button.textContent = "Send Message";
      }
    });
  }
})();
