(() => {
  const filter = document.querySelector("#journal-filters");
  if (!filter) return;
  const rows = [...document.querySelectorAll("[data-record]")];
  const query = document.querySelector("#journal-query"), category = document.querySelector("#journal-category"), type = document.querySelector("#journal-type"), more = document.querySelector("#journal-more");
  let limit = 6;
  function update() {
    const term=query.value.trim().toLowerCase();
    const matches=rows.filter(el=>(!category.value||el.dataset.category===category.value)&&(!type.value||el.dataset.type===type.value)&&[el.dataset.search,el.dataset.category,el.dataset.type].join(" ").toLowerCase().includes(term));
    const shown=new Set(matches.slice(0,limit)); rows.forEach(row=>row.hidden=!shown.has(row));
    document.querySelector("#journal-count").textContent=matches.length?'Showing '+shown.size+' of '+matches.length:'No matching publications.';
    more.hidden=matches.length<=limit;
  }
  filter.hidden=false;
  filter.addEventListener("input",()=>{limit=6;update()});
  more.addEventListener("click",()=>{limit+=6;update()});
  update();
})();
