(function () {
  // Hold each band mark's rise/spread animation until it scrolls into view.
  // Without JS (or IntersectionObserver) the marks simply animate on load.
  if (!("IntersectionObserver" in window)) {
    return;
  }

  var marks = document.querySelectorAll(".band-mark");

  if (!marks.length) {
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.remove("band-mark--waiting");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });

  Array.prototype.forEach.call(marks, function (mark) {
    mark.classList.add("band-mark--waiting");
    observer.observe(mark);
  });
})();
