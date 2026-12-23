const range = document.getElementById('graph-range');
const graph = document.getElementById('cumulative-graph');
range.addEventListener('change', () => {
  const full = range.value === 'all';
  graph.src = `/concepts/assets/orbital-landfills/cumulative-${full ? 'all' : '100'}.png`;
  graph.alt = `Cumulative collected and lift mass through ${full ? 'all 915' : 'the largest 100'} landfills, ranked by collected mass.`;
});
