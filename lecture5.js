// ============================================================
// DISCRETE MATHEMATICS – LEC 5 INTERACTIVE JAVASCRIPT
// ============================================================

// ── Sticky Nav highlight ──────────────────────────────────────
const sections = document.querySelectorAll('.content-section[id]');
const navLinks  = document.querySelectorAll('#stickyNav .nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 140) current = s.id;
  });
  navLinks.forEach(a => {
    a.style.background = a.getAttribute('href') === '#' + current
      ? 'rgba(99,102,241,0.2)' : '';
    a.style.color = a.getAttribute('href') === '#' + current
      ? '#fff' : '';
  });
});

// ── Helper: parse comma-separated numbers ────────────────────
function parseArr(str) {
  return str.split(',').map(s => s.trim()).filter(Boolean).map(Number).filter(n => !isNaN(n));
}

// ── Helper: render cell array ────────────────────────────────
function renderCells(container, arr, classes = {}) {
  container.innerHTML = '';
  arr.forEach((val, i) => {
    const cell = document.createElement('div');
    cell.className = 'arr-cell';
    cell.textContent = val;
    cell.id = `${container.id}-cell-${i}`;
    if (classes[i]) cell.classList.add(...classes[i].split(' '));
    container.appendChild(cell);
  });
}

function setCellClass(container, index, cls) {
  const cell = document.getElementById(`${container.id}-cell-${index}`);
  if (cell) {
    cell.className = 'arr-cell';
    if (cls) cell.classList.add(...cls.split(' '));
  }
}

function setInfo(id, text) {
  const el = document.getElementById(id);
  if (el) el.innerHTML = text;
}

// ============================================================
// 1. MAX DEMO
// ============================================================
let maxArr = [], maxI = 0, maxCurrent = null, maxDone = false;

function runMaxDemo() {
  const input = document.getElementById('maxInput').value;
  maxArr = parseArr(input);
  if (maxArr.length === 0) { setInfo('maxInfo', '⚠️ أدخل أرقاماً صحيحة مفصولة بفواصل'); return; }
  maxI = 1;
  maxCurrent = maxArr[0];
  maxDone = false;
  const vis = document.getElementById('maxArray');
  renderCells(vis, maxArr, { 0: 'current' });
  setInfo('maxInfo', `🟣 الحد الأقصى المؤقت = <strong>${maxCurrent}</strong> (العنصر الأول)`);
  setTimeout(stepMax, 800);
}

function stepMax() {
  if (maxDone) return;
  const vis = document.getElementById('maxArray');
  if (maxI >= maxArr.length) {
    const classes = {};
    maxArr.forEach((v, i) => { classes[i] = v === maxCurrent ? 'found' : 'sorted'; });
    renderCells(vis, maxArr, classes);
    setInfo('maxInfo', `✅ انتهى! أكبر عنصر = <strong style="color:#10b981">${maxCurrent}</strong>`);
    maxDone = true;
    return;
  }
  const classes = {};
  maxArr.forEach((v, i) => {
    if (i < maxI) classes[i] = 'sorted';
    if (i === maxI) classes[i] = 'comparing';
  });
  // Mark max element
  const maxIdx = maxArr.indexOf(maxCurrent);
  if (maxIdx >= 0 && maxIdx < maxI) classes[maxIdx] = 'current';
  renderCells(vis, maxArr, classes);

  if (maxArr[maxI] > maxCurrent) {
    const old = maxCurrent;
    maxCurrent = maxArr[maxI];
    const cls2 = {};
    maxArr.forEach((v, i) => { cls2[i] = i < maxI ? 'sorted' : ''; });
    cls2[maxI] = 'found';
    setTimeout(() => {
      renderCells(vis, maxArr, cls2);
      setInfo('maxInfo', `🔄 i=${maxI}: ${maxArr[maxI]} > ${old} → تحديث الحد الأقصى = <strong>${maxCurrent}</strong>`);
    }, 200);
  } else {
    setInfo('maxInfo', `i=${maxI}: ${maxArr[maxI]} ≤ ${maxCurrent} → لا تغيير، الحد الأقصى = <strong>${maxCurrent}</strong>`);
  }
  maxI++;
  setTimeout(stepMax, 900);
}

function resetMaxDemo() {
  document.getElementById('maxArray').innerHTML = '';
  setInfo('maxInfo', 'أدخل أرقاماً ثم اضغط ابدأ');
  maxDone = true;
}

// ============================================================
// 2. LINEAR SEARCH DEMO
// ============================================================
let lsArr = [], lsTarget, lsStep, lsDone;

function startLinearSearch() {
  lsArr = parseArr(document.getElementById('lsArray').value);
  lsTarget = parseInt(document.getElementById('lsTarget').value);
  if (lsArr.length === 0 || isNaN(lsTarget)) { setInfo('lsInfo', '⚠️ أدخل القائمة والعنصر'); return; }
  lsStep = 0; lsDone = false;
  const vis = document.getElementById('lsArray-vis');
  renderCells(vis, lsArr);
  setInfo('lsInfo', `🔍 البحث عن <strong>${lsTarget}</strong> في قائمة من ${lsArr.length} عناصر`);
  document.getElementById('lsControls').style.display = 'flex';
  document.getElementById('lsStepCount').textContent = 'خطوة: 0';
}

function stepLS() {
  if (lsDone) return;
  const vis = document.getElementById('lsArray-vis');
  if (lsStep >= lsArr.length) {
    const cls = {};
    lsArr.forEach((_, i) => cls[i] = 'eliminated');
    renderCells(vis, lsArr, cls);
    setInfo('lsInfo', `❌ لم يُوجد العنصر <strong>${lsTarget}</strong> في القائمة → location = 0`);
    lsDone = true;
    return;
  }
  const cls = {};
  for (let i = 0; i < lsStep; i++) cls[i] = 'sorted';
  cls[lsStep] = 'current';
  renderCells(vis, lsArr, cls);
  document.getElementById('lsStepCount').textContent = `خطوة: ${lsStep + 1}`;

  if (lsArr[lsStep] === lsTarget) {
    const cls2 = {};
    for (let i = 0; i < lsStep; i++) cls2[i] = 'eliminated';
    cls2[lsStep] = 'found';
    setTimeout(() => renderCells(vis, lsArr, cls2), 300);
    setInfo('lsInfo', `✅ وُجد العنصر <strong>${lsTarget}</strong> في الموضع <strong>${lsStep + 1}</strong> (بعد ${lsStep + 1} مقارنة)`);
    lsDone = true;
  } else {
    setInfo('lsInfo', `الخطوة ${lsStep + 1}: a[${lsStep}] = ${lsArr[lsStep]} ≠ ${lsTarget} → استمر`);
    lsStep++;
  }
}

function resetLS() {
  document.getElementById('lsArray-vis').innerHTML = '';
  document.getElementById('lsControls').style.display = 'none';
  setInfo('lsInfo', 'أدخل القائمة والعنصر المطلوب');
  lsDone = true;
}

// ============================================================
// 3. BINARY SEARCH DEMO
// ============================================================
let bsArr = [], bsTarget, bsLow, bsHigh, bsStep, bsDone;

function startBinarySearch() {
  bsArr = parseArr(document.getElementById('bsArray').value).sort((a, b) => a - b);
  bsTarget = parseInt(document.getElementById('bsTarget').value);
  if (bsArr.length === 0 || isNaN(bsTarget)) { setInfo('bsInfo', '⚠️ أدخل القائمة والعنصر'); return; }
  bsLow = 0; bsHigh = bsArr.length - 1; bsStep = 0; bsDone = false;
  const vis = document.getElementById('bsArray-vis');
  renderCells(vis, bsArr, Object.fromEntries(bsArr.map((_, i) => [i, 'range'])));
  setInfo('bsInfo', `🔍 البحث عن <strong>${bsTarget}</strong> (القائمة مرتبة تصاعدياً)`);
  document.getElementById('bsControls').style.display = 'flex';
  document.getElementById('bsStepCount').textContent = 'خطوة: 0';
}

function stepBS() {
  if (bsDone) return;
  bsStep++;
  document.getElementById('bsStepCount').textContent = `خطوة: ${bsStep}`;
  const vis = document.getElementById('bsArray-vis');

  if (bsLow > bsHigh) {
    const cls = Object.fromEntries(bsArr.map((_, i) => [i, 'eliminated']));
    renderCells(vis, bsArr, cls);
    setInfo('bsInfo', `❌ لم يُوجد العنصر <strong>${bsTarget}</strong> → location = 0`);
    bsDone = true;
    return;
  }

  const mid = Math.floor((bsLow + bsHigh) / 2);
  const cls = {};
  bsArr.forEach((_, i) => {
    if (i < bsLow || i > bsHigh) cls[i] = 'eliminated';
    else if (i === mid) cls[i] = 'mid-cell';
    else cls[i] = 'range';
  });
  renderCells(vis, bsArr, cls);

  if (bsArr[mid] === bsTarget) {
    const cls2 = {};
    bsArr.forEach((_, i) => { cls2[i] = i === mid ? 'found' : 'eliminated'; });
    setTimeout(() => renderCells(vis, bsArr, cls2), 300);
    setInfo('bsInfo', `✅ وُجد <strong>${bsTarget}</strong> في الموضع <strong>${mid + 1}</strong> (بعد ${bsStep} خطوة/خطوات)`);
    bsDone = true;
  } else if (bsArr[mid] < bsTarget) {
    setInfo('bsInfo', `الخطوة ${bsStep}: الوسط [${mid+1}]=${bsArr[mid]} < ${bsTarget} → ابحث في النصف الأيمن (i=${mid+2}..${bsHigh+1})`);
    bsLow = mid + 1;
  } else {
    setInfo('bsInfo', `الخطوة ${bsStep}: الوسط [${mid+1}]=${bsArr[mid]} > ${bsTarget} → ابحث في النصف الأيسر (i=${bsLow+1}..${mid+1})`);
    bsHigh = mid - 1;
  }
}

function resetBS() {
  document.getElementById('bsArray-vis').innerHTML = '';
  document.getElementById('bsControls').style.display = 'none';
  setInfo('bsInfo', 'أدخل قائمة مرتبة والعنصر المطلوب');
  bsDone = true;
}

// ============================================================
// 4. BUBBLE SORT DEMO
// ============================================================
let bubArr = [], bubI = 0, bubJ = 0, bubDone = false, bubSortedFrom, bubAutoTimer;

function startBubble() {
  bubArr = parseArr(document.getElementById('bubbleInput').value);
  if (bubArr.length < 2) { setInfo('bubbleInfo', '⚠️ أدخل عنصرين على الأقل'); return; }
  bubI = 0; bubJ = 0; bubDone = false;
  bubSortedFrom = bubArr.length;
  const vis = document.getElementById('bubbleArray');
  renderCells(vis, bubArr);
  setInfo('bubbleInfo', `📊 البداية: [${bubArr.join(', ')}] – اضغط "خطوة" للبدء`);
  document.getElementById('bubbleControls').style.display = 'flex';
  document.getElementById('bubbleStepCount').textContent = 'تمريرة: 0 | خطوة: 0';
}

function stepBubble() {
  if (bubDone) return;
  const n = bubArr.length;
  if (bubI >= n - 1) {
    const vis = document.getElementById('bubbleArray');
    const cls = Object.fromEntries(bubArr.map((_, i) => [i, 'sorted']));
    renderCells(vis, bubArr, cls);
    setInfo('bubbleInfo', `✅ انتهى الفرز! القائمة: [${bubArr.join(', ')}]`);
    bubDone = true;
    clearInterval(bubAutoTimer);
    return;
  }
  if (bubJ >= n - bubI - 1) {
    bubI++;
    bubJ = 0;
  }
  if (bubI >= n - 1) { stepBubble(); return; }

  const vis = document.getElementById('bubbleArray');
  const cls = {};
  bubArr.forEach((_, i) => {
    if (i >= n - bubI) cls[i] = 'sorted';
    else if (i === bubJ || i === bubJ + 1) cls[i] = 'comparing';
  });
  renderCells(vis, bubArr, cls);
  document.getElementById('bubbleStepCount').textContent = `تمريرة: ${bubI + 1} | مقارنة: j=${bubJ + 1}`;

  if (bubArr[bubJ] > bubArr[bubJ + 1]) {
    const a = bubArr[bubJ], b = bubArr[bubJ + 1];
    [bubArr[bubJ], bubArr[bubJ + 1]] = [bubArr[bubJ + 1], bubArr[bubJ]];
    const cls2 = {};
    bubArr.forEach((_, i) => {
      if (i >= n - bubI) cls2[i] = 'sorted';
      else if (i === bubJ || i === bubJ + 1) cls2[i] = 'swapping';
    });
    setTimeout(() => {
      renderCells(vis, bubArr, cls2);
      setInfo('bubbleInfo', `🔄 تمريرة ${bubI + 1}: تبادل a[${bubJ + 1}]=${b} و a[${bubJ + 2}]=${a} → [${bubArr.join(', ')}]`);
    }, 200);
  } else {
    setInfo('bubbleInfo', `✔ تمريرة ${bubI + 1}: a[${bubJ + 1}]=${bubArr[bubJ]} ≤ a[${bubJ + 2}]=${bubArr[bubJ + 1]} → لا تبادل`);
  }
  bubJ++;
}

function autoBubble() {
  const btn = document.getElementById('bubbleAutoBtn');
  if (bubAutoTimer) {
    clearInterval(bubAutoTimer);
    bubAutoTimer = null;
    btn.textContent = 'تشغيل تلقائي ▶▶';
    return;
  }
  btn.textContent = 'إيقاف ⏹';
  bubAutoTimer = setInterval(() => {
    if (bubDone) { clearInterval(bubAutoTimer); btn.textContent = 'تشغيل تلقائي ▶▶'; }
    else stepBubble();
  }, 600);
}

function resetBubble() {
  clearInterval(bubAutoTimer);
  document.getElementById('bubbleArray').innerHTML = '';
  document.getElementById('bubbleControls').style.display = 'none';
  document.getElementById('bubbleAutoBtn').textContent = 'تشغيل تلقائي ▶▶';
  setInfo('bubbleInfo', 'أدخل أرقاماً ثم اضغط ابدأ');
  bubDone = true;
}

// ============================================================
// 5. INSERTION SORT DEMO
// ============================================================
let insArr = [], insJ = 1, insDone = false, insAutoTimer;

function startInsertion() {
  insArr = parseArr(document.getElementById('insertInput').value);
  if (insArr.length < 2) { setInfo('insertInfo', '⚠️ أدخل عنصرين على الأقل'); return; }
  insJ = 1; insDone = false;
  const vis = document.getElementById('insertArray');
  renderCells(vis, insArr, { 0: 'sorted' });
  setInfo('insertInfo', `📊 البداية: [${insArr.join(', ')}] – القائمة المرتبة تبدأ بعنصر واحد`);
  document.getElementById('insertControls').style.display = 'flex';
  document.getElementById('insertStepCount').textContent = `خطوة: j=${insJ}`;
}

function stepInsertion() {
  if (insDone) return;
  const n = insArr.length;
  if (insJ >= n) {
    const vis = document.getElementById('insertArray');
    const cls = Object.fromEntries(insArr.map((_, i) => [i, 'sorted']));
    renderCells(vis, insArr, cls);
    setInfo('insertInfo', `✅ انتهى! القائمة المرتبة: [${insArr.join(', ')}]`);
    insDone = true;
    clearInterval(insAutoTimer);
    return;
  }

  const key = insArr[insJ];
  let i = insJ - 1;
  while (i >= 0 && insArr[i] > key) {
    insArr[i + 1] = insArr[i];
    i--;
  }
  insArr[i + 1] = key;

  const vis = document.getElementById('insertArray');
  const cls = {};
  insArr.forEach((_, idx) => {
    if (idx <= insJ) cls[idx] = 'sorted';
    if (idx === i + 1) cls[idx] = 'inserting';
  });
  renderCells(vis, insArr, cls);
  setInfo('insertInfo', `🃏 j=${insJ}: إدراج <strong>${key}</strong> في موضعه الصحيح (موضع ${i + 2}) → [${insArr.slice(0, insJ + 1).join(', ')}] | ...]`);
  document.getElementById('insertStepCount').textContent = `خطوة: j=${insJ + 1}`;
  insJ++;
}

function autoInsertion() {
  const btn = document.getElementById('insertAutoBtn');
  if (insAutoTimer) {
    clearInterval(insAutoTimer);
    insAutoTimer = null;
    btn.textContent = 'تشغيل تلقائي ▶▶';
    return;
  }
  btn.textContent = 'إيقاف ⏹';
  insAutoTimer = setInterval(() => {
    if (insDone) { clearInterval(insAutoTimer); btn.textContent = 'تشغيل تلقائي ▶▶'; }
    else stepInsertion();
  }, 800);
}

function resetInsertion() {
  clearInterval(insAutoTimer);
  document.getElementById('insertArray').innerHTML = '';
  document.getElementById('insertControls').style.display = 'none';
  document.getElementById('insertAutoBtn').textContent = 'تشغيل تلقائي ▶▶';
  setInfo('insertInfo', 'أدخل أرقاماً ثم اضغط ابدأ');
  insDone = true;
}

// ============================================================
// 6. GROWTH CHART (Big-O)
// ============================================================
function drawGrowthChart() {
  const canvas = document.getElementById('growthChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width = canvas.parentElement.offsetWidth;
  const H = canvas.height = 320;

  const maxN = 12;
  const maxY = 80;
  const pad = { top: 30, right: 30, bottom: 50, left: 60 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  // Background
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.fillRect(0, 0, W, H);

  // Grid lines
  ctx.strokeStyle = 'rgba(255,255,255,0.05)';
  ctx.lineWidth = 1;
  for (let y = 0; y <= maxY; y += 20) {
    const yp = pad.top + plotH - (y / maxY) * plotH;
    ctx.beginPath();
    ctx.moveTo(pad.left, yp);
    ctx.lineTo(pad.left + plotW, yp);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.font = '11px JetBrains Mono, monospace';
    ctx.fillText(y, pad.left - 30, yp + 4);
  }
  for (let n = 0; n <= maxN; n += 2) {
    const xp = pad.left + (n / maxN) * plotW;
    ctx.beginPath();
    ctx.moveTo(xp, pad.top);
    ctx.lineTo(xp, pad.top + plotH);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.font = '11px JetBrains Mono, monospace';
    ctx.fillText('n=' + n, xp - 12, pad.top + plotH + 20);
  }

  // Axes
  ctx.strokeStyle = 'rgba(255,255,255,0.2)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pad.left, pad.top);
  ctx.lineTo(pad.left, pad.top + plotH);
  ctx.lineTo(pad.left + plotW, pad.top + plotH);
  ctx.stroke();

  // Labels
  ctx.fillStyle = 'rgba(255,255,255,0.4)';
  ctx.font = '12px Cairo, sans-serif';
  ctx.fillText('n', pad.left + plotW + 5, pad.top + plotH);
  ctx.save();
  ctx.translate(16, pad.top + plotH / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText('f(n)', -15, 0);
  ctx.restore();

  const funcs = [
    { name: 'O(1)',      color: '#4ade80', fn: n => 1 },
    { name: 'O(log n)', color: '#22d3ee', fn: n => Math.log2(n + 1) },
    { name: 'O(n)',      color: '#60a5fa', fn: n => n },
    { name: 'O(n log n)',color: '#f59e0b', fn: n => n * Math.log2(n + 1) },
    { name: 'O(n²)',     color: '#ef4444', fn: n => n * n },
    { name: 'O(2ⁿ)',     color: '#c084fc', fn: n => Math.pow(2, n) },
  ];

  function toX(n) { return pad.left + (n / maxN) * plotW; }
  function toY(v) { return pad.top + plotH - Math.min(v, maxY) / maxY * plotH; }

  funcs.forEach(f => {
    ctx.beginPath();
    ctx.strokeStyle = f.color;
    ctx.lineWidth = 2.5;
    ctx.shadowBlur = 8;
    ctx.shadowColor = f.color;
    let started = false;
    for (let n = 0; n <= maxN; n += 0.1) {
      const v = f.fn(n);
      const x = toX(n);
      const y = toY(v);
      if (!started) { ctx.moveTo(x, y); started = true; }
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Label at end
    const endN = maxN;
    const endV = f.fn(endN);
    if (endV <= maxY + 5) {
      ctx.fillStyle = f.color;
      ctx.font = 'bold 11px JetBrains Mono, monospace';
      ctx.fillText(f.name, toX(endN) - 60, Math.max(toY(endV) - 4, pad.top + 4));
    }
  });
}

// ── Init chart on load & resize ─────────────────────────────
window.addEventListener('load', () => {
  drawGrowthChart();
});
window.addEventListener('resize', () => {
  drawGrowthChart();
});

// ── Smooth scroll enhancement ────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ── Intersection Observer for subtle entrance animations ─────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.prop-card, .info-card, .eg-card, .theorem-card, .sum-card, .ct-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});
