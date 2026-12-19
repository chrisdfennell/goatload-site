// Fills each progress bar the way Goatload's own does: the file is split into one range per
// connection, and every range fills from its own start, so several fronts move at once.
for (const bar of document.querySelectorAll(".strands[data-conns]")) {
  const count = 96;
  const conns = +bar.dataset.conns;
  const from = +bar.dataset.from;
  const to = +bar.dataset.to;
  const seconds = 5.5;
  const per = count / conns;

  for (let i = 0; i < count; i++) {
    const seg = Math.floor(i / per);
    const pace = 0.75 + ((seg * 37) % 11) / 20; // each connection runs at its own steady speed
    const start = Math.min(1, from * pace);
    const end = Math.min(1, to * pace);
    const pos = (i % per) / per;
    const clamp = v => Math.max(0, Math.min(1, v));

    const strand = document.createElement("i");
    strand.style.setProperty("--from", clamp((start - pos) * per));
    strand.style.setProperty("--fill", clamp((end - pos) * per));
    if (end > start) {
      strand.style.setProperty("--d", (0.4 + Math.max(0, (pos - start) / (end - start)) * seconds).toFixed(2) + "s");
      strand.style.setProperty("--t", (seconds / ((end - start) * per)).toFixed(2) + "s");
    }
    bar.append(strand);
  }
}
for (const bar of document.querySelectorAll(".strands.done")) {
  for (let i = 0; i < 96; i++) bar.append(document.createElement("i"));
}
