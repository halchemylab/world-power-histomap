const civilizations = HISTOMAP_DATA;

const Y0 = -2000,
  Y1 = 2020,
  TOP = 30,
  SEG = [
    [-2000, 0.8],
    [1700, 1.6],
    [1900, 3.2],
  ],
  INK = "#2b1d12";
const yOf = (y) => {
    let p = TOP;
    SEG.forEach(([a, k], i) => {
      const b = i < SEG.length - 1 ? SEG[i + 1][0] : 1e9;
      p += Math.max(0, Math.min(y, b) - a) * k;
    });
    return p;
  },
  H = Math.round(yOf(Y1) + TOP),
  inv = (p) => {
    let lo = Y0,
      hi = Y1;
    for (let n = 0; n < 30; n++) {
      const m = (lo + hi) / 2;
      yOf(m) < p ? (lo = m) : (hi = m);
    }
    return lo;
  },
  fmt = (y) => (y < 0 ? -y + " B.C." : y + " A.D.");
const pw = (c, y) => {
  const k = c.power;
  if (y < k[0][0] || y > k[k.length - 1][0]) return 0;
  for (let i = 1; i < k.length; i++)
    if (y <= k[i][0]) {
      const a = k[i - 1],
        b = k[i],
        t = (y - a[0]) / (b[0] - a[0] || 1);
      return a[1] + ((b[1] - a[1]) * (1 - Math.cos(Math.PI * t))) / 2;
    }
  return 0;
};
const lay = (y) => {
  const p = civilizations.map((c) => pw(c, y)),
    t = p.reduce((a, b) => a + b, 0) || 1;
  let a = 0;
  return p.map((v) => {
    const l = a;
    a += v / t;
    return [l, a, v];
  });
};
const wrap = (t, m) => {
  const o = [];
  let l = "";
  t.split(" ").forEach((w) => {
    if ((l + " " + w).trim().length > m && l) {
      o.push(l);
      l = w;
    } else l = (l + " " + w).trim();
  });
  o.push(l);
  return o;
};
const sv = document.getElementById("sv"),
  tip = document.getElementById("tip"),
  box = document.getElementById("box"),
  details = document.getElementById("details"),
  phone = matchMedia("(max-width:767px)");
const yearBadge = document.getElementById("year-badge");
let W = 900,
  g = null,
  selection = null;
function build() {
  const mobile = phone.matches,
    width = mobile
      ? box.clientWidth
      : Math.max(document.documentElement.clientWidth, 900);
  W = width;
  sv.setAttribute("width", width);
  sv.setAttribute("height", H);
  tip.style.display = "none";
  const rows = [];
  for (let y = Y0; y <= Y1; y += 5) rows.push([y, lay(y)]);
  let s = "";
  civilizations.forEach((c, i) => {
    const L = [],
      R = [];
    rows.forEach(([y, l]) => {
      const Y = yOf(y).toFixed(1);
      L.push((l[i][0] * W).toFixed(1) + "," + Y);
      R.push((l[i][1] * W).toFixed(1) + "," + Y);
    });
    s += `<polygon class="band" data-i="${i}" points="${L.join(" ")} ${R.reverse().join(" ")}" fill="${c.color}" stroke="#3b2a18" stroke-width=".7" stroke-linejoin="round"/>`;
  });
  for (let y = -2000; y <= 2020; y += y >= 1900 ? 10 : y >= 1700 ? 50 : 100) {
    const b = y % 500 == 0 || y == 1950 || y == 2020,
      Y = yOf(y);
    s += `<line x1="0" x2="${W}" y1="${Y}" y2="${Y}" stroke="#2b1d12" stroke-opacity="${b ? 0.35 : 0.12}" stroke-dasharray="${b ? "" : "3 5"}"/>`;
  }

  civilizations.forEach((c, i) => {
    const k = c.power,
      f = k[0][0],
      e = k[k.length - 1][0];
    // Give modern names deliberate positions, reserving room around them for readability.
    const labelYear = { rus: 1961, eu: 1993, jap: 1972 }[c.id];
    const one = c.id == "usa";
    let by = 0,
      bf = 0;
    if (one)
      for (let y = f; y <= e; y += 5) {
        const py = yOf(y);
        if (c.events.some((n) => Math.abs(yOf(n[0]) - py) < 64)) continue;
        const l = lay(y)[i],
          f2 = Math.min(26, ((l[1] - l[0]) * W * 0.9) / (c.name.length * 0.56));
        if (f2 > bf) {
          bf = f2;
          by = y;
        }
      }
    let last = -1e9;
    for (let y = f; y <= e; y += 5) {
      if (labelYear != null && (c.id != "rus" || y >= 1920)) continue;
      const py = yOf(y);
      if (
        py - last < 220 ||
        (one && y != by) ||
        c.events.some((n) => Math.abs(yOf(n[0]) - py) < 64)
      )
        continue;
      const l = lay(y)[i],
        w = (l[1] - l[0]) * W,
        nt = c.id == "rus" && (y >= 1991 || y < 1917) ? "Russia" : c.name,
        fs = Math.min(26, (w * 0.9) / (nt.length * 0.56));
      if (fs >= 11 && ((last = py), 1))
        s += `<text class="nm" data-i="${i}" x="${((l[0] + l[1]) * W) / 2}" y="${yOf(y) + fs / 3}" font-size="${fs}" text-anchor="middle">${nt.toUpperCase()}</text>`;
    }
    if (labelYear != null) {
      const l = lay(labelYear)[i],
        w = (l[1] - l[0]) * W,
        nt = c.id == "rus" ? "Russia" : c.name,
        fs = Math.min(26, (w * 0.9) / (nt.length * 0.56));
      if (fs >= 11)
        s += `<text class="nm" data-i="${i}" x="${((l[0] + l[1]) * W) / 2}" y="${yOf(labelYear) + fs / 3}" font-size="${fs}" text-anchor="middle">${nt.toUpperCase()}</text>`;
    }
    c.events.forEach((n, j) => {
      if (labelYear != null && Math.abs(yOf(n[0]) - yOf(labelYear)) < 32)
        return;
      const l = lay(n[0])[i],
        w = (l[1] - l[0]) * W,
        m = Math.floor((w * 0.88) / 6.6);
      if (m < 9) return;
      const ls = wrap(n[1], m);
      if (ls.length > 4) return;
      const x = ((l[0] + l[1]) * W) / 2;
      s += `<text class="nt" data-i="${i}" data-n="${j}" x="${x}" y="${yOf(n[0]) - (ls.length - 1) * 8.5 + 5}" text-anchor="middle">${ls.map((t, q) => `<tspan x="${x}" dy="${q ? 17 : 0}">${t}</tspan>`).join("")}</text>`;
    });
  });
  s += `<line id="gl" x1="0" x2="${W}" y1="-9" y2="-9" stroke="#c0392b" stroke-width="1.5" pointer-events="none"/>`;
  sv.innerHTML = s;
  g = document.getElementById("gl");
  updateYearBadge();
  if (mobile) {
    fitMobileLabels();
    if (selection) selectMobile(selection.i, selection.y, selection.nIndex);
  }
}
function updateYearBadge(year) {
  const r = sv.getBoundingClientRect(),
    b = box.getBoundingClientRect();
  const safeTop =
    parseFloat(getComputedStyle(document.documentElement).paddingTop) || 0;
  const top = Math.max(safeTop, b.top + box.clientTop, r.top),
    bottom = Math.min(
      innerHeight,
      b.top + box.clientTop + box.clientHeight,
      r.bottom,
    );
  if (bottom - top < 54) {
    yearBadge.hidden = true;
    return;
  }
  yearBadge.hidden = false;
  const half = yearBadge.offsetHeight / 2,
    anchor = Math.max(top + half + 8, Math.min(r.top + TOP, bottom - half - 8));
  yearBadge.style.top = anchor - half + "px";
  yearBadge.style.left = Math.max(0, b.left) + 12 + "px";
  const y = year == null ? inv(anchor - r.top) : year;
  yearBadge.textContent = fmt(Math.round(y));
  g.setAttribute("y1", yOf(y));
  g.setAttribute("y2", yOf(y));
}
function fitMobileLabels() {
  if (!phone.matches) return;
  sv.querySelectorAll(".nm,.nt").forEach((label) => {
    label.style.display = "";
    const b = label.getBBox(),
      i = +label.dataset.i;
    for (
      let py = b.y;
      py <= b.y + b.height;
      py += Math.min(4, b.y + b.height - py) || 1
    ) {
      const l = lay(inv(py))[i];
      if (b.x < l[0] * W + 3 || b.x + b.width > l[1] * W - 3) {
        label.style.display = "none";
        break;
      }
    }
  });
}
function selectMobile(i, y, nIndex) {
  selection = { i, y, nIndex };
  const c = civilizations[i],
    l = lay(y)[i],
    n =
      nIndex == null
        ? c.events
            .filter((a) => Math.abs(a[0] - y) <= 70)
            .sort((a, b) => Math.abs(a[0] - y) - Math.abs(b[0] - y))[0]
        : c.events[nIndex];
  details.innerHTML = `<h2 style="border-color:${c.color}">${c.name}</h2><small>${fmt(Math.round(y))} · about ${Math.round((l[1] - l[0]) * 100)}% of world power</small><p>${c.description}</p>${n ? `<p><b>${n[1]}</b> (${fmt(n[0])})<br>${n[2]}</p>` : ""}`;
  sv.querySelectorAll(".band").forEach((b) =>
    b.classList.toggle("is-selected", +b.dataset.i === i),
  );
  updateYearBadge(y);
}
function show(e) {
  const mobile = phone.matches;
  if (mobile && e.type !== "click") return;
  const r = sv.getBoundingClientRect(),
    x = e.clientX - r.left,
    py = e.clientY - r.top;
  if (x < 0 || x > W || py < TOP || py > yOf(Y1)) {
    tip.style.display = "none";
    updateYearBadge();
    return;
  }
  const y = inv(py);
  if (y < Y0 || y > Y1) {
    tip.style.display = "none";
    return;
  }
  updateYearBadge(y);
  const L = lay(y);
  let i = L.findIndex((v) => v[2] > 0 && x / W >= v[0] && x / W <= v[1]);
  const t = e.target.closest && e.target.closest("[data-n]");
  if (t) i = +t.dataset.i;
  if (i < 0) {
    tip.style.display = "none";
    return;
  }
  if (mobile) {
    selectMobile(
      i,
      t ? civilizations[i].events[+t.dataset.n][0] : y,
      t ? +t.dataset.n : null,
    );
    return;
  }
  const c = civilizations[i];
  let n = t
    ? c.events[+t.dataset.n]
    : c.events
        .filter((a) => Math.abs(a[0] - y) <= 70)
        .sort((a, b) => Math.abs(a[0] - y) - Math.abs(b[0] - y))[0];
  tip.innerHTML = `<h3 style="border-color:${c.color}">${c.name}</h3><small>${fmt(Math.round(y))} · about ${Math.round((L[i][1] - L[i][0]) * 100)}% of world power</small>${n ? `<b>${n[1]}</b> (${fmt(n[0])})<br>${n[2]}` : c.description}`;
  tip.style.display = "block";
  const w = tip.offsetWidth,
    h = tip.offsetHeight;
  tip.style.left =
    Math.max(
      6,
      e.clientX + 18 + w > innerWidth ? e.clientX - 18 - w : e.clientX + 18,
    ) + "px";
  tip.style.top =
    Math.max(
      6,
      e.clientY + 18 + h > innerHeight ? e.clientY - 18 - h : e.clientY + 18,
    ) + "px";
}
sv.addEventListener("mousemove", show);
sv.addEventListener("click", show);
sv.addEventListener("mouseleave", () => {
  tip.style.display = "none";
  updateYearBadge();
});
const backTop = document.getElementById("back-top");
let jumpFrame = null;
function cancelJump() {
  cancelAnimationFrame(jumpFrame);
  jumpFrame = null;
}
// Let a wheel, touch, or keyboard gesture take over immediately.
addEventListener("wheel", cancelJump, { passive: true });
addEventListener("touchstart", cancelJump, { passive: true });
addEventListener("pointerdown", cancelJump, { passive: true });
addEventListener("keydown", (e) => {
  if (
    [
      "ArrowUp",
      "ArrowDown",
      "PageUp",
      "PageDown",
      "Home",
      "End",
      " ",
      "Escape",
      "Tab",
    ].includes(e.key)
  )
    cancelJump();
});
addEventListener("resize", cancelJump);
function glideTo(pageTop, chartTop = box.scrollTop) {
  cancelJump();
  tip.style.display = "none";
  const pageStart = scrollY,
    chartStart = box.scrollTop;
  const pageEnd = Math.max(
    0,
    Math.min(pageTop, document.documentElement.scrollHeight - innerHeight),
  );
  const chartEnd = Math.max(
    0,
    Math.min(chartTop, box.scrollHeight - box.clientHeight),
  );
  const distance = Math.max(
    Math.abs(pageEnd - pageStart),
    Math.abs(chartEnd - chartStart),
  );
  const move = (t) => {
    scrollTo({
      top: pageStart + (pageEnd - pageStart) * t,
      behavior: "instant",
    });
    box.scrollTo({
      top: chartStart + (chartEnd - chartStart) * t,
      behavior: "instant",
    });
  };
  if (matchMedia("(prefers-reduced-motion:reduce)").matches || distance < 1) {
    move(1);
    return;
  }
  // Longer journeys get more time, with a gentle acceleration and landing.
  const duration = Math.min(1500, 550 + Math.sqrt(distance) * 16);
  let started;
  function frame(now) {
    if (started == null) started = now;
    const t = Math.min(1, (now - started) / duration),
      ease = t * t * t * (t * (t * 6 - 15) + 10);
    move(ease);
    jumpFrame = t < 1 ? requestAnimationFrame(frame) : null;
  }
  jumpFrame = requestAnimationFrame(frame);
}
function updateBackTop() {
  backTop.hidden = scrollY < 250 && (!phone.matches || box.scrollTop < 200);
}
backTop.onclick = () => {
  if (linkedIndex() >= 0)
    history.replaceState(null, "", location.href.split("#")[0]);
  glideTo(0, 0);
  document.querySelector("#leg button").focus({ preventScroll: true });
};
updateBackTop();
let scrollFrame;
function onChartScroll() {
  tip.style.display = "none";
  if (scrollFrame) return;
  scrollFrame = requestAnimationFrame(() => {
    scrollFrame = null;
    updateYearBadge();
    updateBackTop();
  });
}
addEventListener("scroll", onChartScroll, { passive: true });
box.addEventListener("scroll", onChartScroll, { passive: true });
const leg = document.getElementById("leg");
function jumpToPeak(i) {
  const c = civilizations[i];
  const pk = c.power.reduce((m, a) => (a[1] > m[1] ? a : m));
  if (phone.matches) {
    selectMobile(i, pk[0], null);
    const safeTop =
      parseFloat(getComputedStyle(document.documentElement).paddingTop) || 0;
    glideTo(
      box.getBoundingClientRect().top + scrollY - safeTop,
      yOf(pk[0]) - box.clientHeight / 3,
    );
  } else
    glideTo(
      sv.getBoundingClientRect().top + scrollY + yOf(pk[0]) - innerHeight / 3,
    );
}
function linkedIndex() {
  const id = location.hash.slice(1).toLowerCase();
  return civilizations.findIndex((c) => c.id === (id === "rome" ? "rom" : id));
}
function followLink() {
  const i = linkedIndex();
  if (i >= 0) jumpToPeak(i);
}
civilizations.forEach((c, i) => {
  const b = document.createElement("button");
  b.textContent = c.name;
  b.style.background = c.color;
  b.onclick = () => {
    if (linkedIndex() === i) jumpToPeak(i);
    else location.hash = c.id === "rom" ? "rome" : c.id;
  };
  leg.appendChild(b);
});
addEventListener("hashchange", followLink);
document.getElementById("th").onclick = () => {
  const { dataset } = document.documentElement;
  const dark = dataset.theme
    ? dataset.theme === "dark"
    : matchMedia("(prefers-color-scheme:dark)").matches;
  dataset.theme = dark ? "light" : "dark";
  try {
    localStorage.setItem("histomap.theme", dataset.theme);
  } catch {} // Keep the change for this page.
};
let rt;
addEventListener("resize", () => {
  clearTimeout(rt);
  rt = setTimeout(build, 150);
});
build();
document.fonts.ready.then(() => {
  fitMobileLabels();
  followLink();
});
