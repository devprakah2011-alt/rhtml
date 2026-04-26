$(document).ready(function () {
  /* ── NAVBAR ── */
  var isHome = ["", "/", "/index.html", "index.html"].some(function (p) {
    return window.location.pathname.endsWith(p);
  });

  if (isHome) {
    $("#mainNav").addClass("hero-nav-v2");
    $(window).on("scroll.nav", function () {
      if ($(this).scrollTop() > 80) {
        $("#mainNav").addClass("scrolled").removeClass("hero-nav-v2");
        $("#mainNav .navbar-brand img").css("filter", "none");
      } else {
        $("#mainNav").removeClass("scrolled").addClass("hero-nav-v2");
        $("#mainNav .navbar-brand img").css(
          "filter",
          "brightness(0) invert(1)",
        );
      }
    });
    $("#mainNav .navbar-brand img").css("filter", "brightness(0) invert(1)");
  } else {
    $("#mainNav").addClass("solid-nav");
  }

  /* ── SCROLL TOP ── */
  $(window).on("scroll.top", function () {
    $(".scroll-top-v2").toggleClass("show", $(this).scrollTop() > 300);
  });
  $(".scroll-top-v2").on("click", function () {
    $("html,body").animate({ scrollTop: 0 }, 600);
  });

  /* ── SMOOTH SCROLL ── */
  $('a[href^="#"]').on("click", function (e) {
    var t = $(this).attr("href");
    if (t.length > 1 && $(t).length) {
      e.preventDefault();
      $("html,body").animate({ scrollTop: $(t).offset().top - 80 }, 700);
      $("#navMenuV2").collapse("hide");
    }
  });

  /* ── MOBILE NAV CLOSE ── */
  $(document).on("click", function (e) {
    if (!$(e.target).closest("#mainNav").length)
      $("#navMenuV2").collapse("hide");
  });

  /* ── INTERSECTION OBSERVER for animations ── */
  function checkVisible() {
    var wBottom = $(window).scrollTop() + $(window).height();

    /* fade-up cards */
    $(
      ".fade-up, .value-v2, .svc-v2, .award-v2, .testi-v2, .blog-v2, .tl-content, .svc-detail-v2",
    ).each(function (i) {
      if (wBottom > $(this).offset().top + 60 && !$(this).hasClass("in")) {
        var $el = $(this);
        setTimeout(
          function () {
            $el.addClass("in");
          },
          (i % 4) * 100,
        );
      }
    });

    /* fade-left / fade-right */
    $(".fade-left, .fade-right").each(function () {
      if (wBottom > $(this).offset().top + 50) $(this).addClass("in");
    });

    /* skill bars */
    $(".skill-v2-fill").each(function () {
      if (wBottom > $(this).offset().top + 30 && !$(this).data("done")) {
        $(this)
          .data("done", true)
          .css("width", $(this).data("w") + "%");
      }
    });
  }

  /* Set initial hidden state */
  $(".value-v2, .svc-v2, .award-v2, .testi-v2, .blog-v2, .tl-content").css({
    opacity: 1,
    transform: "translateY(40px)",
    transition: "opacity 0.7s ease, transform 0.7s ease",
  });

  $(window).on("scroll.anim", checkVisible);
  setTimeout(checkVisible, 400);

  /* ── COUNTER ANIMATION ── */
  var counted = false;
  function doCount() {
    if (counted) return;
    var $stats = $(".stat-v2 strong");
    if (!$stats.length) return;
    var wBottom = $(window).scrollTop() + $(window).height();
    if (wBottom > $stats.first().offset().top + 30) {
      counted = true;
      $stats.each(function () {
        var $el = $(this);
        var orig = $el.text();
        var num = parseFloat(orig.replace(/[^0-9.]/g, ""));
        var suf = orig.replace(/[0-9.]/g, "");
        $({ n: 0 }).animate(
          { n: num },
          {
            duration: 1800,
            step: function () {
              $el.text(Math.floor(this.n) + suf);
            },
            complete: function () {
              $el.text(orig);
            },
          },
        );
      });
    }
  }
  $(window).on("scroll.count", doCount);
  doCount();

  /* ── FAQ V2 ── */
  $(document).on("click", ".faq-v2-q", function () {
    var $item = $(this).closest(".faq-v2");
    var wasOpen = $item.hasClass("open");
    $(".faq-v2").removeClass("open");
    if (!wasOpen) $item.addClass("open");
  });

  /* ── CONTACT FORM ── */
  $("#contactFormV2").on("submit", function (e) {
    e.preventDefault();
    var $btn = $("#submitBtnV2");
    $btn
      .html('<i class="fas fa-spinner fa-spin me-2"></i>Sending...')
      .prop("disabled", true);
    setTimeout(function () {
      $btn.html('<i class="fas fa-check me-2"></i>Message Sent!');
      $("#formSuccessV2").removeClass("d-none").hide().fadeIn(400);
      setTimeout(function () {
        $btn
          .html('<i class="fas fa-paper-plane me-2"></i>Send Message')
          .prop("disabled", false);
        $("#formSuccessV2").fadeOut(400, function () {
          $(this).addClass("d-none");
        });
        $("#contactFormV2")[0].reset();
      }, 3500);
    }, 1500);
  });
});
