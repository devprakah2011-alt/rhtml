$(document).ready(function () {
  /* ---- NAVBAR: Home page gets transparent hero-nav, others stay solid ---- */
  var isHomePage =
    window.location.pathname.endsWith("index.html") ||
    window.location.pathname === "/" ||
    window.location.pathname.endsWith("/");

  /*if (isHomePage) {
    $("#mainNav").addClass("hero-nav");
    $(window).on("scroll", function () {
      if ($(this).scrollTop() > 60) {
        $("#mainNav").addClass("scrolled").removeClass("hero-nav");
      } else {
        $("#mainNav").removeClass("scrolled").addClass("hero-nav");
      }
    });
  } else {}*/
  $("#mainNav").addClass("solid-nav");
  $(window).on("scroll", function () {
    if ($(this).scrollTop() > 60) {
      $("#mainNav").addClass("scrolled");
    }
  });

  /* ---- SMOOTH SCROLL (same page anchors) ---- */
  $('a[href^="#"]').on("click", function (e) {
    var target = $(this).attr("href");
    if (target.length > 1 && $(target).length) {
      e.preventDefault();
      $("html, body").animate({ scrollTop: $(target).offset().top - 80 }, 700);
      $("#navMenu").collapse("hide");
    }
  });

  /* ---- SCROLL TO TOP ---- */
  $(window).on("scroll", function () {
    $("#scrollTop").toggleClass("show", $(this).scrollTop() > 300);
  });
  $("#scrollTop").on("click", function () {
    $("html, body").animate({ scrollTop: 0 }, 600);
  });

  /* ---- HERO AOS ANIMATION ---- */
  setTimeout(function () {
    $("[data-aos]").addClass("visible");
  }, 300);

  /* ---- SCROLL ANIMATE CARDS ---- */
  function animateOnScroll() {
    var windowBottom = $(window).scrollTop() + $(window).height();
    $(
      ".service-card, .award-card, .blog-card, .blog-detail-card, .testimonial-card, .highlight-item, .value-card, .service-detail-card, .timeline-content",
    ).each(function (i) {
      if (
        windowBottom > $(this).offset().top + 60 &&
        !$(this).hasClass("animate-in")
      ) {
        var $el = $(this);
        setTimeout(
          function () {
            $el.addClass("animate-in");
          },
          (i % 3) * 100,
        );
      }
    });
    /* Skill bars */
    $(".skill-fill").each(function () {
      if (windowBottom > $(this).offset().top + 40 && !$(this).data("filled")) {
        $(this)
          .data("filled", true)
          .css("width", $(this).data("width") + "%");
      }
    });
  }
  $(
    ".service-card, .award-card, .blog-card, .blog-detail-card, .testimonial-card, .highlight-item, .value-card, .service-detail-card, .timeline-content",
  ).css({
    opacity: 1,
    transform: "translateY(30px)",
    transition: "opacity 0.6s ease, transform 0.6s ease",
  });
  $(window).on("scroll", animateOnScroll);
  animateOnScroll();

  /* ---- COUNTER ANIMATION ---- */
  function animateCounters() {
    $(".stat-item h3").each(function () {
      if ($(this).data("counted")) return;
      var text = $(this).text();
      var num = parseFloat(text.replace(/[^0-9.]/g, ""));
      var suffix = text.replace(/[0-9.]/g, "");
      $(this).data("counted", true);
      var $el = $(this);
      $({ count: 0 }).animate(
        { count: num },
        {
          duration: 1800,
          easing: "swing",
          step: function () {
            $el.text(Math.ceil(this.count) + suffix);
          },
          complete: function () {
            $el.text(text);
          },
        },
      );
    });
  }
  if ($(".hero-stats").length) {
    $(window).on("scroll", function () {
      if (
        $(this).scrollTop() + $(window).height() >
        $(".hero-stats").offset().top + 50
      )
        animateCounters();
    });
  }

  /* ---- FAQ ACCORDION ---- */
  $(document).on("click", ".faq-question", function () {
    var $item = $(this).closest(".faq-item");
    var wasOpen = $item.hasClass("open");
    $(".faq-item").removeClass("open");
    if (!wasOpen) $item.addClass("open");
  });

  /* ---- CONTACT FORM ---- */
  $("#contactForm").on("submit", function (e) {
    e.preventDefault();
    var $btn = $("#submitBtn");
    $btn
      .html('<i class="fas fa-spinner fa-spin me-2"></i>Sending...')
      .prop("disabled", true);
    setTimeout(function () {
      $btn
        .html('<i class="fas fa-check me-2"></i>Message Sent!')
        .addClass("btn-success")
        .removeClass("btn-primary-custom");
      $("#formSuccess").removeClass("d-none").hide().fadeIn(400);
      setTimeout(function () {
        $btn
          .html('<i class="fas fa-paper-plane me-2"></i>Send Message')
          .prop("disabled", false)
          .removeClass("btn-success")
          .addClass("btn-primary-custom");
        $("#formSuccess").fadeOut(400, function () {
          $(this).addClass("d-none");
        });
        $("#contactForm")[0].reset();
      }, 3500);
    }, 1500);
  });

  /* ---- BLOG CATEGORY FILTER ---- */
  $(document).on("click", ".blog-filter-btn", function () {
    $(".blog-filter-btn").removeClass("active");
    $(this).addClass("active");
    var filter = $(this).data("filter");
    if (filter === "all") {
      $(".blog-item").removeClass("hidden");
    } else {
      $(".blog-item").each(function () {
        if ($(this).data("category") === filter) {
          $(this).removeClass("hidden");
        } else {
          $(this).addClass("hidden");
        }
      });
    }
  });

  /* ---- MOBILE NAVBAR CLOSE ON OUTSIDE CLICK ---- */
  $(document).on("click", function (e) {
    if (!$(e.target).closest("#mainNav").length) $("#navMenu").collapse("hide");
  });
});
