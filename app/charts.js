// Indonesia in Numbers — Hand-drawn Canvas Charts Engine
// Standard HTML5 Canvas API without external libraries or fonts.

function setupCanvas(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const width = rect.width || canvas.width || 600;
  const height = rect.height || canvas.height || 320;

  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);

  const ctx = canvas.getContext('2d');
  ctx.resetTransform?.();
  ctx.scale(dpr, dpr);
  return { ctx, width, height };
}

export function drawLineChart(canvas, dataPoints, options = {}) {
  if (!canvas || !dataPoints || dataPoints.length === 0) return;
  const { ctx, width, height } = setupCanvas(canvas);

  const padding = { top: 35, right: 35, bottom: 40, left: 70 };
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  ctx.clearRect(0, 0, width, height);

  const values = dataPoints.map(d => d.value);
  let minVal = Math.min(...values);
  let maxVal = Math.max(...values);

  // Extend range slightly for padding
  if (minVal > 0) {
    minVal = options.zeroFloor ? 0 : Math.floor(minVal * 0.95);
  } else {
    minVal = Math.floor(minVal - 1);
  }
  maxVal = Math.ceil(maxVal * 1.05);

  const valRange = maxVal - minVal || 1;

  const getX = (i) => padding.left + (i / (dataPoints.length - 1)) * chartW;
  const getY = (val) => padding.top + chartH - ((val - minVal) / valRange) * chartH;

  // Background subtle grid
  const gridSteps = 5;
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1;
  ctx.font = '11px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillStyle = '#64748b';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';

  for (let s = 0; s <= gridSteps; s++) {
    const gridVal = minVal + (valRange * s) / gridSteps;
    const y = getY(gridVal);

    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(width - padding.right, y);
    ctx.stroke();

    const formattedVal = options.unit === '%' ? `${gridVal.toFixed(1)}%` : gridVal.toFixed(1);
    ctx.fillText(formattedVal, padding.left - 8, y);
  }

  // Zero-line if range spans negative to positive
  if (minVal < 0 && maxVal > 0) {
    const zeroY = getY(0);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(padding.left, zeroY);
    ctx.lineTo(width - padding.right, zeroY);
    ctx.stroke();
  }

  // Draw gradient area under line
  const lineColor = options.lineColor || '#0284c7';
  const fillColor = options.fillColor || 'rgba(2, 132, 199, 0.12)';

  if (minVal >= 0) {
    ctx.beginPath();
    ctx.moveTo(getX(0), getY(dataPoints[0].value));
    for (let i = 1; i < dataPoints.length; i++) {
      ctx.lineTo(getX(i), getY(dataPoints[i].value));
    }
    ctx.lineTo(getX(dataPoints.length - 1), padding.top + chartH);
    ctx.lineTo(getX(0), padding.top + chartH);
    ctx.closePath();
    ctx.fillStyle = fillColor;
    ctx.fill();
  }

  // Draw main data line
  ctx.beginPath();
  ctx.strokeStyle = lineColor;
  ctx.lineWidth = 3;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  for (let i = 0; i < dataPoints.length; i++) {
    const x = getX(i);
    const y = getY(dataPoints[i].value);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Draw points and values
  for (let i = 0; i < dataPoints.length; i++) {
    const pt = dataPoints[i];
    const x = getX(i);
    const y = getY(pt.value);

    // Circle point
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Value label with white text halo to prevent background/grid clashes
    ctx.font = 'bold 11px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    ctx.textAlign = i === 0 ? 'left' : (i === dataPoints.length - 1 ? 'right' : 'center');
    ctx.textBaseline = 'bottom';
    const labelVal = options.unit === '%' ? `${pt.value.toFixed(2)}%` : pt.value.toLocaleString();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#ffffff';
    ctx.strokeText(labelVal, x, y - 8);
    ctx.fillStyle = '#0f172a';
    ctx.fillText(labelVal, x, y - 8);

    // X-axis label (Year)
    ctx.font = '12px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    ctx.fillStyle = '#475569';
    ctx.textBaseline = 'top';
    ctx.fillText(String(pt.label), x, padding.top + chartH + 10);
  }
}

export function drawBarChart(canvas, dataItems, options = {}) {
  if (!canvas || !dataItems || dataItems.length === 0) return;
  const { ctx, width, height } = setupCanvas(canvas);

  const padding = { top: 35, right: 25, bottom: 45, left: 55 };
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  ctx.clearRect(0, 0, width, height);

  const values = dataItems.map(d => d.value);
  const maxVal = Math.ceil(Math.max(...values) * 1.15) || 100;
  const getY = (val) => padding.top + chartH - (val / maxVal) * chartH;

  // Grid
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1;
  ctx.font = '11px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillStyle = '#64748b';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';

  for (let s = 0; s <= 4; s++) {
    const val = (maxVal * s) / 4;
    const y = getY(val);
    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(width - padding.right, y);
    ctx.stroke();
    ctx.fillText(`${val.toFixed(0)}${options.unit || ''}`, padding.left - 8, y);
  }

  const barCount = dataItems.length;
  const totalBarSpace = chartW / barCount;
  const barWidth = Math.min(totalBarSpace * 0.6, 50);

  dataItems.forEach((item, idx) => {
    const barX = padding.left + idx * totalBarSpace + (totalBarSpace - barWidth) / 2;
    const barY = getY(item.value);
    const barH = padding.top + chartH - barY;

    // Draw Bar
    ctx.fillStyle = item.color || options.barColor || '#059669';
    ctx.beginPath();
    ctx.roundRect?.(barX, barY, barWidth, barH, [4, 4, 0, 0]) || ctx.rect(barX, barY, barWidth, barH);
    ctx.fill();

    // Value text
    ctx.font = 'bold 11px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    ctx.fillStyle = '#0f172a';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(`${item.value}${options.unit || ''}`, barX + barWidth / 2, barY - 4);

    // X label
    ctx.font = '11px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    ctx.fillStyle = '#334155';
    ctx.textBaseline = 'top';

    const words = String(item.label).split(' ');
    if (words.length > 2 && barWidth < 40) {
      ctx.fillText(words[0], barX + barWidth / 2, padding.top + chartH + 6);
      ctx.fillText(words.slice(1).join(' '), barX + barWidth / 2, padding.top + chartH + 19);
    } else {
      ctx.fillText(item.label, barX + barWidth / 2, padding.top + chartH + 8);
    }
  });
}

export function drawHorizontalBarChart(canvas, items, options = {}) {
  if (!canvas || !items || items.length === 0) return;
  const { ctx, width, height } = setupCanvas(canvas);

  ctx.font = '12px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  let maxLabelW = 0;
  for (const item of items) {
    const w = ctx.measureText(item.label).width;
    if (w > maxLabelW) maxLabelW = w;
  }
  const leftPad = Math.max(160, Math.ceil(maxLabelW + 28));
  const padding = { top: 20, right: 60, bottom: 20, left: options.paddingLeft || leftPad };
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  ctx.clearRect(0, 0, width, height);

  const values = items.map(d => d.value);
  const maxVal = Math.max(...values, 25);
  const barSpacing = chartH / items.length;
  const barHeight = Math.min(barSpacing * 0.65, 26);

  items.forEach((item, idx) => {
    const y = padding.top + idx * barSpacing + (barSpacing - barHeight) / 2;
    const barW = (item.value / maxVal) * chartW;

    // Label
    ctx.font = '12px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    ctx.fillStyle = '#1e293b';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(item.label, padding.left - 12, y + barHeight / 2);

    // Background track
    ctx.fillStyle = '#f1f5f9';
    ctx.beginPath();
    ctx.roundRect?.(padding.left, y, chartW, barHeight, 4) || ctx.rect(padding.left, y, chartW, barHeight);
    ctx.fill();

    // Bar fill
    ctx.fillStyle = item.color || '#2563eb';
    ctx.beginPath();
    ctx.roundRect?.(padding.left, y, barW, barHeight, 4) || ctx.rect(padding.left, y, barW, barHeight);
    ctx.fill();

    // Value text
    ctx.font = 'bold 12px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    ctx.fillStyle = '#0f172a';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${item.value.toFixed(1)}${options.unit || '%'}`, padding.left + barW + 8, y + barHeight / 2);
  });
}
