const sections = document.querySelectorAll(".section-planet")


const observer = new IntersectionObserver((entries, observer) => {
    console.log('---', entries)
  entries.forEach((entry) => {

    if (!entry.isIntersecting) return;
    entry.target.classList.add("show")

    observer.unobserve(entry.target)
  })
}, {
  threshold: 0.1
})

sections.forEach((section) => {
  observer.observe(section)
})