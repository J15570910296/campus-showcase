(function () {
  var banner = document.getElementById("banner");
  if (banner) {
    var slides = banner.querySelectorAll(".slide");
    var dots = banner.querySelectorAll(".dot");
    var captions = [
      ["笃学尚行，向阳生长", "在舒展的校园里，遇见更好的自己"],
      ["书香浸润，静心成长", "图书馆与林荫道，让阅读成为日常"],
      ["阳光运动，活力校园", "在奔跑与协作中收获健康与友谊"]
    ];
    var titleEl = document.getElementById("bannerTitle");
    var subtitleEl = document.getElementById("bannerSubtitle");
    var current = 0;
    var timer = null;

    function showSlide(next) {
      current = (next + slides.length) % slides.length;
      for (var i = 0; i < slides.length; i++) {
        if (i === current) {
          slides[i].classList.add("active");
          dots[i].classList.add("active");
        } else {
          slides[i].classList.remove("active");
          dots[i].classList.remove("active");
        }
      }
      titleEl.textContent = captions[current][0];
      subtitleEl.textContent = captions[current][1];
    }

    function stopAuto() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function startAuto() {
      stopAuto();
      timer = setInterval(function () {
        showSlide(current + 1);
      }, 3500);
    }

    document.getElementById("prevBtn").addEventListener("click", function () {
      showSlide(current - 1);
      startAuto();
    });

    document.getElementById("nextBtn").addEventListener("click", function () {
      showSlide(current + 1);
      startAuto();
    });

    for (var j = 0; j < dots.length; j++) {
      dots[j].addEventListener("click", function () {
        showSlide(Number(this.getAttribute("data-index")));
        startAuto();
      });
    }

    banner.addEventListener("mouseenter", stopAuto);
    banner.addEventListener("mouseleave", startAuto);
    startAuto();
  }

  var topBtn = document.getElementById("topBtn");
  if (topBtn) {
    window.addEventListener("scroll", function () {
      if (window.pageYOffset > 200) {
        topBtn.classList.add("show");
      } else {
        topBtn.classList.remove("show");
      }
    });

    topBtn.addEventListener("click", function () {
      var startY = window.pageYOffset;
      var startTime = null;
      var duration = 500;
      function step(timestamp) {
        if (startTime === null) {
          startTime = timestamp;
        }
        var progress = Math.min((timestamp - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        window.scrollTo(0, startY * (1 - eased));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      }
      window.requestAnimationFrame(step);
    });
  }

  var form = document.getElementById("messageForm");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var name = document.getElementById("visitorName").value.trim();
      var message = document.getElementById("visitorMessage").value.trim();
      var tip = document.getElementById("formTip");
      if (!name || !message) {
        tip.textContent = "请填写姓名和留言内容后再提交。";
        return;
      }
      tip.textContent = "感谢你，" + name + "！留言已收到，我们会尽快回复。";
      form.reset();
    });
  }
})();
