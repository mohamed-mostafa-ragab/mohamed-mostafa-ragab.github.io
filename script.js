const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("show")}})},{threshold:.12});
document.querySelectorAll(".skill-card,.project,.timeline-item,.edu-grid>div").forEach(el=>{el.classList.add("reveal");observer.observe(el)});
