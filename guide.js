// Stack a table (see .stacked in style.css) when its columns would be
// narrower than 150px.
function stackNarrowTables() {
  for (const table of document.querySelectorAll('table')) {
    const columns = table.rows[0].cells.length;
    table.classList.toggle('stacked', document.body.clientWidth < columns * 150);
  }
}

stackNarrowTables();
window.addEventListener('resize', stackNarrowTables);
