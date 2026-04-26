$(document).ready(function () {
  /* ── DETECT PAGE ── */
  var path = window.location.pathname;
  var isHome = path.endsWith("index.html") || path.endsWith("/") || path === "";

  /* ── NAVBAR ── */
  if (isHome) {
    $("#mainNav").addClass("hero-state");
    $(window).on("scroll.nav", function () {
      if ($(this).scrollTop() > 80) {
        $("#mainNav").removeClass("hero-state").addClass("scrolled");
        $("#mainNav .navbar-brand img").css("filter", "none");
      } else {
        $("#mainNav").addClass("hero-state").removeClass("scrolled");
        $("#mainNav .navbar-brand img").css(
          "filter",
          "brightness(0) invert(1)",
        );
      }
    });
    $("#mainNav .navbar-brand img").css("filter", "brightness(0) invert(1)");
  } else {
    $("#mainNav").addClass("solid");
  }

  /* ── SCROLL TO TOP ── */
  $(window).on("scroll.stt", function () {
    $(".stt-v3").toggleClass("show", $(this).scrollTop() > 300);
  });
  $(".stt-v3").on("click", function () {
    $("html,body").animate({ scrollTop: 0 }, 600);
  });

  /* ── SMOOTH SCROLL ── */
  $('a[href^="#"]').on("click", function (e) {
    var t = $(this).attr("href");
    if (t.length > 1 && $(t).length) {
      e.preventDefault();
      $("html,body").animate({ scrollTop: $(t).offset().top - 80 }, 700);
      $("#navV3").collapse("hide");
    }
  });

  /* ── CLOSE NAV ON OUTSIDE CLICK ── */
  $(document).on("click", function (e) {
    if (!$(e.target).closest("#mainNav").length) $("#navV3").collapse("hide");
  });

  /* ── INTERSECTION-BASED ANIMATIONS ── */
  function checkAnim() {
    var wb = $(window).scrollTop() + $(window).height();

    /* Fade animations */
    $(".v3-fade, .v3-left, .v3-right").each(function (i) {
      if (wb > $(this).offset().top + 50 && !$(this).hasClass("vis")) {
        var $el = $(this);
        var delay = Math.min((i % 5) * 90, 360);
        setTimeout(function () {
          $el.addClass("vis");
        }, delay);
      }
    });

    /* Cards */
    $(
      ".val-v3, .svc-v3, .aw-v3, .testi-v3, .blog-v3, .tl-v3-card, .faq-v3",
    ).each(function (i) {
      if (wb > $(this).offset().top + 40 && !$(this).hasClass("vis")) {
        var $el = $(this);
        setTimeout(
          function () {
            $el.addClass("vis");
          },
          (i % 4) * 100,
        );
      }
    });

    /* Skill bars */
    $(".skb-fill").each(function () {
      if (wb > $(this).offset().top + 20 && !$(this).data("done")) {
        $(this)
          .data("done", true)
          .css("width", $(this).data("w") + "%");
      }
    });

    /* Counters in stat ticker */
    $(".st-num").each(function () {
      if (wb > $(this).offset().top + 20 && !$(this).data("counted")) {
        $(this).data("counted", true);
        var $el = $(this);
        var orig = $el.text().trim();
        var num = parseFloat(orig.replace(/[^0-9.]/g, ""));
        var suf = orig.replace(/[0-9.]/g, "");
        $({ n: 0 }).animate(
          { n: num },
          {
            duration: 1600,
            step: function () {
              var v = this.n < 10 ? this.n.toFixed(1) : Math.ceil(this.n);
              $el.text(v + suf);
            },
            complete: function () {
              $el.text(orig);
            },
          },
        );
      }
    });
  }

  /* Set initial hidden styles for animated elements */
  function initAnim() {
    $(".val-v3, .svc-v3, .aw-v3, .testi-v3, .blog-v3, .tl-v3-card").css({
      opacity: 1,
      transform: "translateY(30px)",
      transition:
        "opacity 0.65s ease, transform 0.65s ease, box-shadow 0.35s, border-color 0.3s",
    });
    $(
      ".val-v3.vis, .svc-v3.vis, .aw-v3.vis, .testi-v3.vis, .blog-v3.vis, .tl-v3-card.vis",
    ).css({
      opacity: 1,
      transform: "translateY(0)",
    });
  }
  initAnim();

  $(window).on("scroll.anim", checkAnim);
  setTimeout(checkAnim, 350);

  /* ── FAQ ── */
  $(document).on("click", ".faq-v3-q", function () {
    var $item = $(this).closest(".faq-v3");
    var wasOpen = $item.hasClass("open");
    $(".faq-v3").removeClass("open");
    if (!wasOpen) $item.addClass("open");
  });

  /* ── CONTACT FORM ── */
  $("#cfv3").on("submit", function (e) {
    e.preventDefault();
    var $btn = $("#cfv3-btn");
    $btn
      .html('<i class="fas fa-spinner fa-spin me-2"></i>Sending...')
      .prop("disabled", true);
    setTimeout(function () {
      $btn
        .html('<i class="fas fa-check me-2"></i>Message Sent!')
        .css("background", "var(--grad-green)");
      $("#cfv3-ok").removeClass("d-none").hide().fadeIn(400);
      setTimeout(function () {
        $btn
          .html('<i class="fas fa-paper-plane me-2"></i>Send Message')
          .css("background", "")
          .prop("disabled", false);
        $("#cfv3-ok").fadeOut(400, function () {
          $(this).addClass("d-none");
        });
        $("#cfv3")[0].reset();
      }, 3500);
    }, 1500);
  });
});
