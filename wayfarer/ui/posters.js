// The poster styles, and turning a poster into PNG or paged JPEG images for export.
"use strict";

const POSTER_STYLES = [["route", "Route line"], ["survey", "Survey sheet"], ["tickets", "Ticket stack"], ["board", "Departure board"], ["metro", "Metro map"], ["planner", "Week planner"], ["journal", "Travel journal"]];
const DEFAULT_POSTER = "route";
const A4_RATIO = 297 / 210;

function firstType(day, fromSlot = 0) {
  for (const [slot] of SLOTS.slice(fromSlot)) {
    const list = (day.slots || {})[slot] || [];
    if (list.length) return list[0].type || "note";
  }
  return "note";
}
const slotEntries = (day, slot) => ((day.slots || {})[slot] || []);

// Route line ---------------------------------------------------------------------------
function posterRoute(trip, scope) {
  const days = trip.days || [];
  const bg = cssVar(scope, "--page");
  const colour = t => cssVar(scope, `--${LINE[t] ? t : "note"}`);
  const used = new Set();
  let rows = "";
  days.forEach((day, i) => {
    const t0 = firstType(day);
    rows += `<div class="rw dayh" data-break style="margin-top:${i ? 8 : 32}px"><div class="rail">${railSvg(t0, colour(t0), bg)}<span class="num">${i + 1}</span></div><div><span class="when">${esc(fmtFull(day.date) || "No date set")}</span><h2>${esc(day.label || `Day ${i + 1}`)}</h2></div></div>`;
    SLOTS.forEach(([slot, slotLabel]) => slotEntries(day, slot).forEach(e => {
      const t = e.type || "note";
      used.add(t);
      const isNote = t === "note";
      const mode = isNote ? slotLabel : [TYPE_LABELS[t] || t, fmtDuration(e)].filter(Boolean).join(" · ");
      const night = overnightLabel(e);
      rows += `<div class="rw" data-break><div class="rail">${railSvg(t, colour(t), bg)}<span class="stop"></span></div><div class="pe">${icon(t)}<div><b>${esc(entryTitle(e) || TYPE_LABELS[t])}</b>${!isNote && e.note ? `<p>${esc(e.note)}</p>` : ""}</div><span class="mode">${esc(mode)}${night ? `<br><span class="tag">${esc(night)}</span>` : ""}</span></div></div>`;
    }));
  });
  const key = [...used].filter(t => t !== "note").map(t => `<span>${keySvg(t, colour(t), bg)}${esc(TYPE_LABELS[t])}</span>`).join("");
  return `<div class="poster route">
    <div class="p-title">${esc(trip.title || "Untitled trip")}</div>
    ${trip.subtitle ? `<div class="p-sub">${esc(trip.subtitle)}</div>` : ""}
    <div class="p-meta">${esc([tripRange(days), tripSummary(days)].filter(Boolean).join(" · "))}</div>
    ${trip.notes ? `<div class="p-notes">${esc(trip.notes)}</div>` : ""}
    ${days.length ? rows : `<div class="p-empty">Add days in the Editor to see the itinerary</div>`}
    ${key ? `<div class="key" data-break>${key}</div>` : ""}
    <div class="wm">Wayfarer</div></div>`;
}

// Survey sheet --------------------------------------------------------------------------
function seedFrom(text) { let s = 42; for (const c of String(text)) s = (s * 31 + c.codePointAt(0)) % 2147483647; return s || 42; }

// A contour map generated from the title, so each trip's map is its own and stays the same on every export.
function contourMap(trip, scope) {
  let s = seedFrom(trip.title);
  const rng = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const v = n => cssVar(scope, n);
  const blob = (cx, cy, r, ph) => {
    let d = "";
    for (let a = 0; a <= 48; a++) {
      const t = a / 48 * Math.PI * 2, k = r * (1 + .16 * Math.sin(3 * t + ph) + .09 * Math.sin(5 * t + ph * 2));
      d += `${a ? "L" : "M"}${(cx + k * 1.6 * Math.cos(t)).toFixed(1)} ${(cy + k * Math.sin(t)).toFixed(1)}`;
    }
    return d + "Z";
  };
  let lines = "";
  for (let hill = 0; hill < 3; hill++) {
    const x = 120 + rng() * 620, y = 30 + rng() * 180, ph = rng() * 6;
    for (let r = 14; r < 190; r += 15 + rng() * 5) lines += `<path d="${blob(x, y, r, ph + r * .006)}" fill="none" stroke="${v("--contour")}" stroke-width="${Math.round(r) % 4 === 0 ? 1.2 : .7}" opacity=".75"/>`;
  }
  const wood = Array.from({ length: 46 }, () => `<circle cx="${(560 + rng() * 260).toFixed(0)}" cy="${(rng() * 110).toFixed(0)}" r="1.6" fill="${v("--wood")}"/>`).join("");
  const riverY = 90 + rng() * 60;
  const river = `<path d="M-10 ${riverY}C120 ${riverY - 30} 190 ${riverY + 30} 300 ${riverY + 10}S470 ${riverY - 60} 590 ${riverY - 10} 730 ${riverY + 50} 840 ${riverY}" fill="none" stroke="${v("--water")}" stroke-width="3"/>`;
  const stops = Math.max(2, Math.min(8, (trip.days || []).length + 1));
  // Stops on the left stay above the title box, so none is hidden behind it.
  const pts = Array.from({ length: stops }, (_, i) => {
    const x = 40 + i * (740 / (stops - 1));
    return [x, 32 + rng() * (x < 440 ? 56 : 168)];
  });
  const accent = v("--poster-accent");
  const page = v("--page");
  const route = `<polyline points="${pts.map(p => p.map(n => n.toFixed(0)).join(",")).join(" ")}" fill="none" stroke="${accent}" stroke-width="2" stroke-dasharray="6 4"/>` + pts.map(([x, y]) => `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="4" fill="${page}" stroke="${accent}" stroke-width="2"/>`).join("");
  return `<svg width="820" height="240" viewBox="0 0 820 240" aria-hidden="true">${lines}${wood}${river}${route}</svg>`;
}

function posterSurvey(trip, scope) {
  const days = trip.days || [];
  const cell = (day, i) => {
    let r = "";
    SLOTS.forEach(([slot]) => slotEntries(day, slot).forEach(e => {
      const t = e.type || "note";
      const night = overnightLabel(e);
      r += `<div class="pe2">${icon(t)}<div><div>${esc(entryTitle(e) || TYPE_LABELS[t])}</div>${t !== "note" && e.note ? `<p>${esc(e.note)}</p>` : ""}${night ? `<span class="tag">${esc(night)}</span>` : ""}</div><span class="num">${esc(fmtDuration(e))}</span></div>`;
    }));
    return `<div class="pd"><div class="sh"><span class="sq">${i + 1}</span><div><h2>${esc(day.label || `Day ${i + 1}`)}</h2><small>${esc(fmtFull(day.date) || "No date set")}</small></div></div>${r}</div>`;
  };
  let pairs = "";
  for (let i = 0; i < days.length; i += 2) pairs += `<div class="pair" data-break>${cell(days[i], i)}${days[i + 1] ? cell(days[i + 1], i + 1) : "<div></div>"}</div>`;
  return `<div class="poster survey">
    <div class="map">${contourMap(trip, scope)}<div class="ttl"><div class="p-title">${esc(trip.title || "Untitled trip")}</div>${trip.subtitle ? `<div class="p-sub">${esc(trip.subtitle)}</div>` : ""}</div></div>
    ${trip.notes ? `<div class="notes-band">${esc(trip.notes)}</div>` : ""}
    ${days.length ? pairs : `<div class="p-empty">Add days in the Editor to see the itinerary</div>`}
    <div class="foot" data-break><span>${esc([tripRange(days), tripSummary(days)].filter(Boolean).join(" · "))}</span><span>Wayfarer</span></div></div>`;
}

// Ticket stack --------------------------------------------------------------------------
function posterTickets(trip) {
  const days = trip.days || [];
  const body = days.map((day, i) => {
    let r = "";
    SLOTS.forEach(([slot, slotLabel]) => slotEntries(day, slot).forEach(e => {
      const t = e.type || "note";
      if (t === "note") {
        r += `<div class="tk" data-break><div class="l"><div class="mode">${icon("note")}${esc(slotLabel)}</div><div class="plain">${esc(e.note || TYPE_LABELS.note)}</div></div></div>`;
        return;
      }
      const night = overnightLabel(e);
      const points = [e.from, e.to].filter(Boolean).map(esc).join('<i>→</i>') || esc(TYPE_LABELS[t]);
      r += `<div class="tk" data-break><div class="l"><div class="mode">${icon(t)}${esc(TYPE_LABELS[t] || t)} · ${esc(slotLabel)}</div><div class="pts">${points}</div>${e.note ? `<p>${esc(e.note)}</p>` : ""}${night ? `<span class="stamp">${esc(night)}</span>` : ""}</div><div class="r"><span>${esc(fmtShort(day.date))}</span><span>${esc(fmtDuration(e))}</span></div></div>`;
    }));
    return `<div class="ph3" data-break>${esc(day.label || `Day ${i + 1}`)}<small>Day ${i + 1}${day.date ? ` · ${esc(fmtFull(day.date))}` : ""}</small></div>${r}`;
  }).join("");
  return `<div class="poster tickets"><div class="hd">
    <div class="p-title">${esc(trip.title || "Untitled trip")}</div>
    ${trip.subtitle ? `<div class="p-sub">${esc(trip.subtitle)}</div>` : ""}
    <div class="p-meta">${esc([tripRange(days), tripSummary(days)].filter(Boolean).join(" · "))}</div>
    ${trip.notes ? `<div class="p-notes">${esc(trip.notes)}</div>` : ""}</div>
    ${days.length ? body : `<div class="p-empty">Add days in the Editor to see the itinerary</div>`}
    <div class="wm" data-break>Wayfarer</div></div>`;
}

// Shared by the newer styles ------------------------------------------------------------------
const typeVar = t => `var(--${LINE[t] ? t : "note"})`;
const dayLabel = (day, i) => day.label || `Day ${i + 1}`;
const tripMeta = days => [tripRange(days), tripSummary(days)].filter(Boolean).join(" · ");
const emptyNote = `<div class="p-empty">Add days in the Editor to see the itinerary</div>`;
function typesUsed(days) {
  const used = new Set();
  days.forEach(day => SLOTS.forEach(([slot]) => slotEntries(day, slot).forEach(e => used.add(e.type || "note"))));
  used.delete("note");
  return [...used];
}

// Departure board -----------------------------------------------------------------------------
function posterBoard(trip) {
  const days = trip.days || [];
  const body = days.map((day, i) => {
    let r = `<div class="bday" data-break><span class="bn">${i + 1}</span><b>${esc(dayLabel(day, i))}</b><span class="bd">${esc(fmtFull(day.date) || "No date set")}</span></div>`;
    SLOTS.forEach(([slot, slotLabel]) => slotEntries(day, slot).forEach(e => {
      const t = e.type || "note";
      if (t === "note") {
        r += `<div class="brow bnote" data-break><span class="w">${esc(slotLabel)}</span><span class="nt">${esc(e.note || TYPE_LABELS.note)}</span></div>`;
        return;
      }
      const night = overnightLabel(e);
      const extra = e.note || night ? `<span class="sub">${esc(e.note)}${night ? `<em>${esc(night)}</em>` : ""}</span>` : "";
      r += `<div class="brow" data-break><span class="w">${esc(slotLabel)}</span><span class="pl">${esc(e.from || "–")}</span><span class="pl">${esc(e.to || "–")}</span><span class="via"><i style="background:${typeVar(t)}"></i>${esc(TYPE_LABELS[t] || t)}</span><span class="tm">${esc(fmtDuration(e) || "–")}</span>${extra}</div>`;
    }));
    return r;
  }).join("");
  return `<div class="poster board">
    <div class="bh"><div><div class="p-title">${esc(trip.title || "Untitled trip")}</div>${trip.subtitle ? `<div class="p-sub">${esc(trip.subtitle)}</div>` : ""}</div>
    <div class="bm">${esc(tripRange(days))}${days.length ? `<br>${esc(tripSummary(days))}` : ""}</div></div>
    ${trip.notes ? `<div class="p-notes">${esc(trip.notes)}</div>` : ""}
    ${days.length ? `<div class="brow bcols"><span>When</span><span>From</span><span>To</span><span>Via</span><span>Time</span></div>${body}` : emptyNote}
    <div class="wm" data-break>Wayfarer</div></div>`;
}

// Travel journal ------------------------------------------------------------------------------
const JOURNAL_VERB = { plane: "Fly", car: "Drive", taxi: "Taxi", train: "Train", bus: "Bus", walk: "Walk", hike: "Hike", boat: "Boat", cycle: "Cycle", bike: "Ride" };
function sentence(text) {
  const s = String(text == null ? "" : text).trim();
  return !s || /[.!?…]$/.test(s) ? s : `${s}.`;
}
// One entry as plain prose, for example "Train from Haneda to Shinjuku (45m)."
function journalLine(e) {
  const t = e.type || "note";
  if (t === "note") return sentence(e.note || TYPE_LABELS.note);
  const verb = JOURNAL_VERB[t] || TYPE_LABELS[t] || "Go";
  const from = (e.from || "").trim(), to = (e.to || "").trim();
  let s = from && to ? `${verb} from ${from} to ${to}` : to ? `${verb} to ${to}` : from ? `${verb} from ${from}` : TYPE_LABELS[t] || verb;
  const d = fmtDuration(e);
  if (d) s += ` (${d})`;
  return [sentence(s), sentence(e.note), sentence(overnightLabel(e))].filter(Boolean).join(" ");
}

function posterJournal(trip) {
  const days = trip.days || [];
  const body = days.map((day, i) => {
    const paras = SLOTS.map(([slot, slotLabel]) => {
      const list = slotEntries(day, slot);
      return list.length ? `<p><span class="sl">${esc(slotLabel)}</span>${esc(list.map(journalLine).join(" "))}</p>` : "";
    }).join("");
    return `<div class="jd" data-break><div class="n">${i + 1}</div><div><h2>${esc(dayLabel(day, i))}</h2><div class="when">${esc(fmtFull(day.date) || "No date set")}</div>${paras || `<p class="none">Nothing planned yet.</p>`}</div></div>`;
  }).join("");
  return `<div class="poster journal">
    <div class="p-title">${esc(trip.title || "Untitled trip")}</div>
    ${trip.subtitle ? `<div class="p-sub">${esc(trip.subtitle)}</div>` : ""}
    <div class="p-meta">${esc(tripMeta(days))}</div>
    ${trip.notes ? `<div class="epi">${esc(trip.notes)}</div>` : ""}
    ${days.length ? `<div class="jdays">${body}</div>` : emptyNote}
    <div class="end" data-break><span>${esc(days.length ? tripSummary(days) : "")}</span><span>Wayfarer</span></div></div>`;
}

// Week planner --------------------------------------------------------------------------------
function planItem(e) {
  const t = e.type || "note";
  const night = overnightLabel(e);
  const title = entryTitle(e) || TYPE_LABELS[t];
  const sub = t !== "note" && e.note ? `<p>${esc(e.note)}</p>` : "";
  return `<div class="it" style="border-left-color:${typeVar(t)}"><div class="ih">${icon(t)}<span>${esc(fmtDuration(e))}</span></div><b>${esc(title)}</b>${sub}${night ? `<span class="tag">${esc(night)}</span>` : ""}</div>`;
}

function posterPlanner(trip) {
  const days = trip.days || [];
  const per = Math.min(7, Math.max(1, days.length));
  const cols = `grid-template-columns:72px repeat(${per},minmax(0,1fr))`;
  let blocks = "";
  for (let b = 0; b < days.length; b += 7) {
    const chunk = days.slice(b, b + 7);
    const head = chunk.map((d, j) => `<div class="dh"><span>Day ${b + j + 1}</span>${d.date ? `<span>${esc(fmtShort(d.date))}</span>` : ""}<b>${esc(dayLabel(d, b + j))}</b></div>`).join("");
    let rows = `<div class="prow" style="${cols}" data-break><span></span>${head}</div>`;
    SLOTS.forEach(([slot, slotLabel]) => {
      rows += `<div class="prow" style="${cols}" data-break><span class="sl">${esc(slotLabel)}</span>${chunk.map(d => `<div class="cell">${slotEntries(d, slot).map(planItem).join("")}</div>`).join("")}</div>`;
    });
    blocks += `<div class="pblk">${rows}</div>`;
  }
  const key = typesUsed(days).map(t => `<span><i style="background:${typeVar(t)}"></i>${esc(TYPE_LABELS[t])}</span>`).join("");
  return `<div class="poster planner">
    <div class="ph"><div><div class="p-title">${esc(trip.title || "Untitled trip")}</div>${trip.subtitle ? `<div class="p-sub">${esc(trip.subtitle)}</div>` : ""}</div><div class="p-meta">${esc(tripMeta(days))}</div></div>
    ${trip.notes ? `<div class="p-notes">${esc(trip.notes)}</div>` : ""}
    ${days.length ? blocks : emptyNote}
    <div class="pfoot" data-break><div class="pkey">${key}</div><span>Wayfarer</span></div></div>`;
}

// Metro map -----------------------------------------------------------------------------------
// The places of the trip in order, as stations. `via` is the type of the line into a station:
// null for the first, "note" (a faint line) where an entry starts somewhere the last one did not end.
function metroStations(days) {
  const st = [];
  const same = (a, b) => a.toLowerCase() === b.toLowerCase();
  days.forEach((day, di) => {
    let started = false;
    SLOTS.forEach(([slot]) => slotEntries(day, slot).forEach(e => {
      const t = e.type || "note";
      if (t === "note") return;
      const from = (e.from || "").trim(), to = (e.to || "").trim();
      if (!from && !to) return;
      const last = st[st.length - 1];
      const startDay = s => { if (!started) { started = true; if (s.day < 0) s.day = di; } };
      if (from) {
        if (last && same(last.name, from)) startDay(last);
        else { st.push({ name: from, day: -1, via: last ? "note" : null }); startDay(st[st.length - 1]); }
      }
      if (to) { st.push({ name: to, day: -1, via: st.length ? t : null }); startDay(st[st.length - 1]); }
    }));
  });
  return st;
}

// The stations snake left to right, then right to left, six to a row. A line that turns a row end
// goes out past the end station, down and back, so it never crosses a station's name.
function metroMap(stations, scope) {
  // E, how far a turn goes out past the end station, is just more than half a name's width.
  const W = 820, M = 24, C = 6, ROW = 116, TOP = 40;
  const E = ((W - 2 * M) / (C - 1) + 12) / (2 + 2 / (C - 1));
  const L = M + E, gap = (W - 2 * M - 2 * E) / (C - 1);
  const bg = cssVar(scope, "--page"), ink = cssVar(scope, "--t1");
  const colour = t => cssVar(scope, `--${LINE[t] ? t : "note"}`);
  const pos = i => {
    const row = Math.floor(i / C), k = i % C;
    return { row, x: L + (row % 2 ? C - 1 - k : k) * gap, y: TOP + row * ROW };
  };
  const rows = Math.ceil(stations.length / C);
  const H = TOP + (rows - 1) * ROW + 72;
  const h = (t, x1, x2, y) => `<g transform="translate(${Math.min(x1, x2).toFixed(1)} ${y})">${lineShapes(t, Math.abs(x2 - x1), { vertical: false, cross: 0 }, colour(t), bg)}</g>`;
  const v = (t, x, y1, y2) => `<g transform="translate(${x.toFixed(1)} ${Math.min(y1, y2)})">${lineShapes(t, Math.abs(y2 - y1), { vertical: true, cross: 0 }, colour(t), bg)}</g>`;
  let lines = "", dots = "", html = "";
  stations.forEach((s, i) => {
    const p = pos(i);
    if (i) {
      const a = pos(i - 1), t = s.via || "note";
      if (a.row === p.row) lines += h(t, a.x, p.x, p.y);
      else {
        const x2 = a.x + (a.row % 2 ? -E : E);
        lines += h(t, a.x, x2, a.y) + v(t, x2, a.y, p.y) + h(t, x2, p.x, p.y);
      }
    }
    if (s.day >= 0) html += `<span class="mn" style="left:${(p.x - 12).toFixed(1)}px;top:${p.y - 12}px">${s.day + 1}</span>`;
    else dots += `<circle cx="${p.x.toFixed(1)}" cy="${p.y}" r="5" fill="${bg}" stroke="${ink}" stroke-width="2"/>`;
    html += `<span class="ml" style="left:${(p.x - gap / 2 + 4).toFixed(1)}px;top:${p.y + 16}px;width:${(gap - 8).toFixed(1)}px">${esc(s.name)}</span>`;
    // A place to cut PDF pages between rows of the map.
    if (i % C === 0 && p.row) html += `<span class="mb" data-break style="top:${p.y - 26}px"></span>`;
  });
  return `<div class="mmap" style="height:${H}px"><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true">${lines}${dots}</svg>${html}</div>`;
}

function posterMetro(trip, scope) {
  const days = trip.days || [];
  const bg = cssVar(scope, "--page");
  const colour = t => cssVar(scope, `--${LINE[t] ? t : "note"}`);
  const stations = metroStations(days);
  const map = stations.length ? metroMap(stations, scope) : days.length ? `<div class="p-empty">Add From and To places to draw the map</div>` : "";
  const card = (day, i) => {
    let r = "";
    SLOTS.forEach(([slot]) => slotEntries(day, slot).forEach(e => {
      const t = e.type || "note";
      const night = overnightLabel(e);
      r += `<div class="me">${keySvg(t, colour(t), bg)}<div><span>${esc(entryTitle(e) || TYPE_LABELS[t])}</span>${t !== "note" && e.note ? `<p>${esc(e.note)}</p>` : ""}${night ? `<p class="tag">${esc(night)}</p>` : ""}</div><small>${esc(fmtDuration(e))}</small></div>`;
    }));
    return `<div class="md"><div class="mdh"><span class="mn">${i + 1}</span><div><b>${esc(dayLabel(day, i))}</b><small>${esc(fmtShort(day.date) || "No date set")}</small></div></div>${r}</div>`;
  };
  let grid = "";
  for (let i = 0; i < days.length; i += 3) grid += `<div class="mrow" data-break>${days.slice(i, i + 3).map((d, j) => card(d, i + j)).join("")}</div>`;
  const key = typesUsed(days).map(t => `<span>${keySvg(t, colour(t), bg)}${esc(TYPE_LABELS[t])}</span>`).join("");
  return `<div class="poster metro">
    <div class="mh"><div class="p-title">${esc(trip.title || "Untitled trip")}</div>
    ${trip.subtitle ? `<div class="p-sub">${esc(trip.subtitle)}</div>` : ""}
    <div class="p-meta">${esc(tripMeta(days))}</div>
    ${trip.notes ? `<div class="p-notes">${esc(trip.notes)}</div>` : ""}</div>
    ${map}
    ${days.length ? grid : emptyNote}
    <div class="mfoot" data-break><div class="key">${key}</div><span>Wayfarer</span></div></div>`;
}

const POSTER_RENDERERS = { route: posterRoute, survey: posterSurvey, tickets: posterTickets, board: posterBoard, journal: posterJournal, planner: posterPlanner, metro: posterMetro };

// `scope` must already carry the chosen appearance, because SVG lines use literal colours read from it.
function renderPoster(trip, style, scope) {
  // Some styles scope their colours under their own class, so read them from a probe of that class.
  const probe = document.createElement("div");
  probe.className = `poster ${style}`;
  probe.style.cssText = "position:absolute;visibility:hidden;width:0;height:0;padding:0;overflow:hidden";
  scope.appendChild(probe);
  const html = (POSTER_RENDERERS[style] || posterRoute)(trip, probe);
  probe.remove();
  return html;
}

// Choose page cuts at row boundaries. Offsets are in CSS pixels from the poster's top.
// Returns [start, end] pairs, each no taller than pageHeight. A row taller than a page is cut where it must be.
function pageSlices(total, pageHeight, breaks, topPad = 0) {
  const cuts = [...new Set(breaks)].filter(b => b > 0 && b < total).sort((a, b) => a - b);
  const slices = [];
  let start = 0;
  while (total - start > (slices.length ? pageHeight - topPad : pageHeight)) {
    const room = slices.length ? pageHeight - topPad : pageHeight;
    const limit = start + room;
    let end = limit;
    for (const c of cuts) if (c > start && c <= limit) end = c;
    slices.push([start, end]);
    start = end;
  }
  slices.push([start, total]);
  return slices;
}

async function capturePoster(trip, style, appearance, scale) {
  const host = document.getElementById("export-host");
  host.dataset.theme = appearance;
  host.className = "export-render";
  host.innerHTML = renderPoster(trip, style, host);
  try {
    await document.fonts.ready;
    await Promise.all([...new Set([...host.querySelectorAll("*")].slice(0, 400).map(el => getComputedStyle(el).font))].map(f => document.fonts.load(f).catch(() => null)));
    const el = host.querySelector(".poster");
    const top = el.getBoundingClientRect().top;
    const breaks = [...el.querySelectorAll("[data-break]")].map(n => n.getBoundingClientRect().top - top);
    const background = getComputedStyle(el).backgroundColor;
    const canvas = await html2canvas(el, { backgroundColor: background, scale, logging: false, useCORS: false, windowWidth: 1400 });
    return { canvas, breaks, background, cssWidth: el.offsetWidth, cssHeight: el.offsetHeight };
  } finally {
    host.innerHTML = "";
  }
}

const canvasBase64 = (canvas, type, quality) => canvas.toDataURL(type, quality).split(",")[1];

async function posterToPng(trip, style, appearance) {
  const { canvas } = await capturePoster(trip, style, appearance, 2);
  return canvasBase64(canvas, "image/png");
}

// Returns one base64 JPEG per A4 page. Pages after the first start with a small top margin.
async function posterToPdfPages(trip, style, appearance) {
  const scale = 2.5;
  const { canvas, breaks, background, cssWidth, cssHeight } = await capturePoster(trip, style, appearance, scale);
  const pageCss = cssWidth * A4_RATIO;
  const topPad = 32;
  return pageSlices(cssHeight, pageCss, breaks, topPad).map(([start, end], i) => {
    const page = document.createElement("canvas");
    page.width = Math.round(cssWidth * scale);
    page.height = Math.round(pageCss * scale);
    const ctx = page.getContext("2d");
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, page.width, page.height);
    const offset = i ? topPad * scale : 0;
    const srcY = Math.round(start * scale);
    const srcH = Math.min(Math.round((end - start) * scale), canvas.height - srcY);
    ctx.drawImage(canvas, 0, srcY, canvas.width, srcH, 0, offset, page.width, srcH * (page.width / canvas.width));
    return canvasBase64(page, "image/jpeg", 0.92);
  });
}
