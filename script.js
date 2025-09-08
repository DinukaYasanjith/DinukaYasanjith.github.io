var typed= new Typed(".text", {
    strings:[ " Backend developer" , "Frontend developer"],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop:true
})

// Skill animations when in view
document.addEventListener("DOMContentLoaded", () => {
  const skillSection = document.querySelector("#skills");
  const progressBars = document.querySelectorAll(".skill-bar");
  const circles = document.querySelectorAll(".circle");

  const animateSkills = () => {
    progressBars.forEach(bar => {
      const percent = bar.getAttribute("data-percent");
      const progress = bar.querySelector(".progress");
      progress.style.width = percent + "%";
      progress.textContent = percent + "%";
    });

    circles.forEach(circle => {
  const percent = circle.getAttribute("data-percent");
  const outer = circle.querySelector(".outer");
  const inner = circle.querySelector(".inner");
  let current = 0;

  const updateCircle = setInterval(() => {
    if (current >= percent) {
      clearInterval(updateCircle);
    } else {
      current++;
      inner.textContent = current + "%";
      outer.style.setProperty("--angle", current * 3.6 + "deg");
      outer.style.background = `conic-gradient(#0ef ${current * 3.6}deg, #222 0deg)`;
    }
  }, 20);
});

    
  };

  // Intersection Observer to trigger animation once
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      animateSkills();
      observer.disconnect();
    }
  }, { threshold: 0.5 });

  observer.observe(skillSection);
});


