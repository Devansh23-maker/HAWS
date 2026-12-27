// Only index saved values and project them into chart coordinates.
const el = (id) => document.getElementById(id);
const nameOf = (key) =>
  key
    .toLowerCase()
    .replaceAll("_", " ")
    .replace(/^./, (s) => s.toUpperCase());
const sampleX = (i) => (i * 900) / 299;
const sampleY = (score) => 189 - score * 1.88;
const menu = el("profile"),
  slider = el("seek");
function text(tag, value) {
  const node = document.createElement(tag);
  node.textContent = value;
  return node;
}
for (const key of [
  "NORMAL",
  "COLD",
  "HIGH_HUMIDITY",
  "PRESSURE_DROP",
  "COLD_HIGH_HUMIDITY",
  "COMBINED_STRESS",
]) {
  menu.add(new Option(nameOf(key), key));
  const group = document.createElement("div");
  group.append(text("b", nameOf(key)));
  for (const field of ["flag", "alert"]) {
    const value = Number(archive[key][field]);
    const bar = document.createElement("div");
    const mark = document.createElement("i");
    mark.style.width = value + "%";
    bar.append(mark);
    const stat = text("span", value.toFixed(2) + "%");
    stat.setAttribute(
      "aria-label",
      (field === "flag" ? "Forest flags " : "Alerts ") + stat.textContent,
    );
    group.append(bar, stat);
  }
  el("bars").append(group);
}
function display() {
  const i = Number(slider.value) - 1;
  const [score, level, t, h, p, v, reason] = archive[menu.value].trace[i];
  el("score").textContent = score;
  el("point").textContent = "Sample " + (i + 1) + " / 300";
  el("level").textContent = level;
  el("level").dataset.level = level;
  el("dot").setAttribute("cx", sampleX(i));
  el("dot").setAttribute("cy", sampleY(score));
  el("cursor").setAttribute("d", "M" + sampleX(i) + " 0 V190");
  const signals = [
    ["Temperature", t + " °C"],
    ["Humidity", h + "%"],
    ["Pressure", p + " kPa"],
    ["Voltage", v + " V"],
  ];
  el("values").replaceChildren(
    ...signals.map(([label, value]) => {
      const box = text("div", label);
      box.append(text("b", value));
      return box;
    }),
  );
  el("reason").textContent = reason
    ? "Recorded critical override · " + reason
    : "No critical override recorded for this sample.";
}
function trace() {
  const path =
    "M" +
    archive[menu.value].trace
      .map(([score], i) => sampleX(i) + "," + sampleY(score))
      .join(" L");
  el("line").setAttribute("d", path);
  el("area").setAttribute("d", path + " L900,190 H0 Z");
  display();
}
menu.value = "COMBINED_STRESS";
menu.addEventListener("change", trace);
slider.addEventListener("input", display);
trace();
