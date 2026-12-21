import { useState, useEffect, useRef } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { Analytics } from "@vercel/analytics/react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@300;400;600;700&family=JetBrains+Mono:wght@400;500;700&family=Barlow:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg:        #0e0f11;
    --bg2:       #151619;
    --bg3:       #1c1e23;
    --bg4:       #23262d;
    --border:    #2a2d35;
    --border2:   #353942;
    --text:      #e2e4ea;
    --text2:     #b8bdc9;
    --text3:     #7a8090;
    --accent:    #f0a500;
    --accent2:   #ffbe3d;
    --green:     #4ade80;
    --green2:    #86efac;
    --blue:      #60a5fa;
    --red:       #f87171;
    --cyan:      #22d3ee;
    --purple:    #a78bfa;
    --radius:    6px;
    --shadow:    0 4px 24px rgba(0,0,0,0.4);
  }

  body { background: var(--bg); font-family: 'Barlow', sans-serif; -webkit-text-size-adjust: 100%; }
  * { -webkit-tap-highlight-color: transparent; }
  .app { min-height: 100vh; min-height: 100dvh; background: var(--bg); color: var(--text); }

  /* ── HEADER ── */
  .header {
    background: var(--bg2);
    border-bottom: 1px solid var(--border);
    padding: 0 32px;
    display: flex;
    align-items: stretch;
    gap: 0;
    position: sticky;
    top: 0;
    z-index: 100;
    backdrop-filter: blur(12px);
  }
  .header-brand {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 16px 0;
    border-right: 1px solid var(--border);
    padding-right: 24px;
    margin-right: 24px;
  }
  .header-icon {
    width: 38px; height: 38px;
    background: var(--accent);
    border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    font-size: 20px;
    flex-shrink: 0;
  }
  .header-title {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 22px; font-weight: 700;
    letter-spacing: 1px;
    color: var(--text);
    line-height: 1.1;
  }
  .header-sub {
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px; color: var(--text3);
    letter-spacing: 1px;
    text-transform: uppercase;
    margin-top: 2px;
  }

  /* ── TABS ── */
  .tabs {
    display: flex;
    align-items: stretch;
    gap: 2px;
    flex: 1;
  }
  .tab {
    padding: 0 22px;
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 14px; font-weight: 600;
    letter-spacing: 1px;
    text-transform: uppercase;
    cursor: pointer;
    border: none;
    background: transparent;
    color: var(--text3);
    border-bottom: 2px solid transparent;
    transition: all 0.18s;
    display: flex; align-items: center; gap: 8px;
  }
  .tab:hover { color: var(--text2); background: var(--bg3); }
  .tab.active { color: var(--accent); border-bottom-color: var(--accent); background: var(--bg3); }
  .tab-icon { font-size: 16px; }

  /* ── LAYOUT ── */
  .content { padding: 28px 32px; max-width: 1100px; margin: 0 auto; display: flex; flex-direction: column; gap: 20px; }

  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; }

  /* ── MOBILE ── */
  @media (max-width: 768px) {
    .grid-2, .grid-3 { grid-template-columns: 1fr; }
    .content { padding: 12px; gap: 12px; }

    .header { padding: 0 12px; flex-wrap: nowrap; overflow-x: auto; }
    .header-brand { padding-right: 16px; margin-right: 12px; }
    .header-title { font-size: 18px; }
    .header-sub { display: none; }
    .header-icon { width: 30px; height: 30px; font-size: 16px; }

    .tabs { gap: 0; }
    .tab { padding: 0 14px; font-size: 13px; }
    .tab-icon { font-size: 14px; }

    .card-header { padding: 10px 14px; font-size: 11px; }
    .card-body { padding: 14px; gap: 12px; }

    input, select {
      font-size: 16px !important;
      padding: 12px 14px;
      min-height: 48px;
    }
    select { padding-right: 36px; }

    label { font-size: 10px; }

    .btn-calc { font-size: 16px; padding: 15px; min-height: 52px; }
    .btn-reset { padding: 15px 16px; font-size: 11px; min-height: 52px; }
    .btn-add { padding: 8px 14px; font-size: 12px; min-height: 38px; }
    .btn-remove { min-height: 38px; padding: 8px 12px; }

    .perfil-dims { flex-direction: column; gap: 8px; }
    .perfil-dims select { font-size: 16px !important; }

    .summary-grid { grid-template-columns: 1fr 1fr; }
    .summary-badge-value { font-size: 22px; }

    .corte-table { font-size: 10px; }
    .corte-table th, .corte-table td { padding: 6px 8px; }

    .drawing-box { overflow-x: auto; }
    .drawing-svg { min-width: 320px; }

    .region-body { padding: 12px; }

    .travessa-row { flex-wrap: wrap; gap: 8px; }
  }

  @media (max-width: 400px) {
    .tab span.tab-icon { display: none; }
    .summary-grid { grid-template-columns: 1fr; }
  }

  /* ── CARDS ── */
  .card {
    background: var(--bg2);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    overflow: hidden;
  }
  .card-header {
    padding: 12px 18px;
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 13px; font-weight: 700;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--text2);
    border-bottom: 1px solid var(--border);
    display: flex; align-items: center; justify-content: space-between;
    gap: 8px;
  }
  .card-header-accent { color: var(--accent); }
  .card-body { padding: 18px; display: flex; flex-direction: column; gap: 14px; }

  /* ── FIELDS ── */
  .field { display: flex; flex-direction: column; gap: 5px; }

  label {
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px; font-weight: 500;
    letter-spacing: 1.2px;
    text-transform: uppercase;
    color: var(--text3);
  }

  input, select {
    background: var(--bg);
    border: 1px solid var(--border2);
    border-radius: 5px;
    color: var(--text);
    font-family: 'JetBrains Mono', monospace;
    font-size: 13px;
    padding: 9px 12px;
    outline: none;
    transition: border-color 0.15s, box-shadow 0.15s;
    width: 100%;
    appearance: none;
  }
  input:focus, select:focus {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px rgba(240,165,0,0.12);
  }
  input:hover, select:hover { border-color: var(--border2); }
  select { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%235a5f6e' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 12px center; padding-right: 32px; }
  select option { background: var(--bg3); }

  .unit { font-size: 9px; color: var(--text3); margin-left: 3px; font-family: 'JetBrains Mono', monospace; }

  .checkbox-row { display: flex; align-items: center; gap: 10px; cursor: pointer; }
  .checkbox-row input[type=checkbox] { width: auto; cursor: pointer; accent-color: var(--accent); width: 16px; height: 16px; }
  .checkbox-row label { text-transform: none; font-size: 12px; color: var(--text2); cursor: pointer; letter-spacing: 0; font-family: 'Barlow', sans-serif; font-weight: 500; }

  /* ── BUTTONS ── */
  .btn-calc {
    background: var(--accent);
    color: #111;
    border: none;
    border-radius: 6px;
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 17px; font-weight: 700;
    letter-spacing: 2px;
    text-transform: uppercase;
    padding: 13px 28px;
    cursor: pointer;
    flex: 1;
    transition: background 0.15s, transform 0.1s, box-shadow 0.15s;
    box-shadow: 0 2px 12px rgba(240,165,0,0.25);
  }
  .btn-calc:hover { background: var(--accent2); box-shadow: 0 4px 20px rgba(240,165,0,0.35); }
  .btn-calc:active { transform: scale(0.98); }

  .btn-reset {
    background: transparent;
    color: var(--text3);
    border: 1px solid var(--border2);
    border-radius: 6px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    padding: 13px 20px;
    cursor: pointer;
    transition: all 0.15s;
    white-space: nowrap;
  }
  .btn-reset:hover { color: var(--text); border-color: var(--text3); }

  .btn-add {
    background: rgba(240,165,0,0.1);
    color: var(--accent);
    border: 1px solid rgba(240,165,0,0.3);
    border-radius: 5px;
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 13px; font-weight: 700;
    letter-spacing: 1px;
    padding: 6px 16px;
    cursor: pointer;
    transition: all 0.15s;
  }
  .btn-add:hover { background: rgba(240,165,0,0.2); }

  .btn-remove {
    background: transparent;
    color: var(--red);
    border: 1px solid rgba(248,113,113,0.3);
    border-radius: 5px;
    font-size: 13px;
    padding: 6px 10px;
    cursor: pointer;
    transition: all 0.15s;
    flex-shrink: 0;
  }
  .btn-remove:hover { background: rgba(248,113,113,0.1); }

  /* ── RESULTS ── */
  .results-card {
    background: linear-gradient(135deg, #0a1a0a 0%, #0d1a0d 100%);
    border: 1px solid #1e3a1e;
    border-radius: var(--radius);
    overflow: hidden;
  }
  .results-header {
    padding: 14px 20px;
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 14px; font-weight: 700;
    letter-spacing: 2px; text-transform: uppercase;
    color: var(--green);
    border-bottom: 1px solid #1e3a1e;
    display: flex; align-items: center; gap: 8px;
  }
  .results-body { padding: 16px 20px; display: flex; flex-direction: column; gap: 2px; }
  .result-row {
    display: flex; justify-content: space-between; align-items: center;
    padding: 9px 0;
    border-bottom: 1px solid rgba(255,255,255,0.04);
  }
  .result-row:last-child { border-bottom: none; }
  .result-label { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--text3); }
  .result-value { font-family: 'JetBrains Mono', monospace; font-size: 14px; font-weight: 700; color: var(--green); }
  .result-value.big { font-size: 22px; color: var(--green2); }
  .result-value.warn { color: var(--accent); }
  .result-value.danger { color: var(--red); }

  /* ── SUMMARY BADGES ── */
  .summary-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 12px; }
  .summary-badge {
    background: var(--bg3);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 14px 16px;
    display: flex; flex-direction: column; gap: 4px;
  }
  .summary-badge-label { font-family: 'JetBrains Mono', monospace; font-size: 9px; color: var(--text3); text-transform: uppercase; letter-spacing: 1px; }
  .summary-badge-value { font-family: 'Barlow Condensed', sans-serif; font-size: 26px; font-weight: 700; color: var(--text); line-height: 1; }
  .summary-badge-unit { font-family: 'JetBrains Mono', monospace; font-size: 10px; color: var(--text3); }
  .summary-badge.highlight { background: rgba(240,165,0,0.08); border-color: rgba(240,165,0,0.3); }
  .summary-badge.highlight .summary-badge-value { color: var(--accent); }

  /* ── ALERT ── */
  .alert {
    background: rgba(240,165,0,0.08);
    border: 1px solid rgba(240,165,0,0.3);
    border-radius: 5px;
    padding: 10px 14px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px; color: var(--accent);
    display: flex; align-items: center; gap: 8px;
  }
  .alert.danger { background: rgba(248,113,113,0.08); border-color: rgba(248,113,113,0.3); color: var(--red); }

  /* ── DRAWING ── */
  .drawing-box {
    background: #fafaf8;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    overflow: hidden;
    box-shadow: var(--shadow);
  }
  .drawing-header {
    background: #f0f0eb;
    padding: 10px 18px;
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 13px; font-weight: 700;
    letter-spacing: 2px; text-transform: uppercase;
    color: #444;
    border-bottom: 1px solid #ddd;
    display: flex; align-items: center; gap: 8px;
  }
  .drawing-svg { width: 100%; display: block; }
  .legend-box {
    background: #f5f5f0;
    border-top: 1px solid #e0e0d8;
    padding: 12px 18px;
    display: flex; flex-wrap: wrap; gap: 16px;
  }
  .legend-item { display: flex; align-items: center; gap: 7px; font-family: 'JetBrains Mono', monospace; font-size: 10px; color: #666; }
  .legend-swatch { width: 24px; height: 4px; border-radius: 2px; }

  /* ── CUT LIST TABLE ── */
  .corte-table { width: 100%; border-collapse: collapse; font-family: 'JetBrains Mono', monospace; font-size: 11px; }
  .corte-table th {
    background: var(--bg3);
    color: var(--text3);
    padding: 9px 14px;
    text-align: left;
    letter-spacing: 1px; font-size: 10px;
    border-bottom: 1px solid var(--border2);
    font-weight: 500;
    text-transform: uppercase;
  }
  .corte-table td { padding: 8px 14px; border-bottom: 1px solid var(--border); color: var(--text2); vertical-align: middle; }
  .corte-table tr:last-child td { border-bottom: none; }
  .corte-table tbody tr:hover td { background: var(--bg3); }
  .total-row td { font-weight: 700; color: var(--accent) !important; border-top: 1px solid var(--border2) !important; background: var(--bg3) !important; }

  /* ── REGION BUILDER ── */
  .region-block {
    border-radius: 6px;
    overflow: hidden;
    border: 1px solid var(--border);
  }
  .region-header {
    padding: 10px 16px;
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 13px; font-weight: 700;
    letter-spacing: 1.5px; text-transform: uppercase;
    display: flex; align-items: center; justify-content: space-between;
  }
  .region-body { padding: 16px; display: flex; flex-direction: column; gap: 12px; }

  .travessa-row {
    display: flex; align-items: center; gap: 10px;
    padding: 10px 16px;
    background: rgba(34, 211, 238, 0.05);
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
  }
  .travessa-label {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 12px; font-weight: 700;
    letter-spacing: 1.5px; text-transform: uppercase;
    color: var(--cyan);
    min-width: 130px;
  }

  /* ── PERFIL SELECTOR ── */
  .perfil-dims { display: flex; gap: 6px; }
  .perfil-dims select { font-size: 12px; padding: 8px 28px 8px 10px; }
  .perfil-info {
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px;
    color: var(--accent);
    margin-top: 4px;
    display: flex; align-items: center; gap: 6px;
  }
  .perfil-info strong { font-size: 12px; }

  /* ── TIPO SELECTOR ── */
  .tipo-select { font-size: 12px; }

  /* ── SCROLLBAR ── */
  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: var(--border2); border-radius: 3px; }

  /* ── ANIMATIONS ── */
  @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
  .animate-in { animation: fadeIn 0.25s ease-out; }
  /* ── PDF / impressão ── */
  .print-only { display: none; }
  #print-root { display: none; }
  .btn-pdf {
    background: var(--accent); color: #111; border: none; border-radius: 6px;
    font-family: 'JetBrains Mono', monospace; font-weight: 700; font-size: 12px;
    padding: 12px 22px; cursor: pointer; letter-spacing: .5px;
  }
  .btn-pdf:hover { filter: brightness(1.1); }
  @media print {
    @page { size: A4; margin: 10mm; }
    html, body, #root { background: #fff !important; height: auto !important; overflow: visible !important; }
    #root { display: none !important; }
    #print-root { display: block !important; width: 100%; }
    .no-print { display: none !important; }
    .print-only { display: block !important; }
    .pdf-cabecalho { font-family: 'JetBrains Mono', monospace; color: #000; border-bottom: 2px solid #000; padding-bottom: 6px; margin-bottom: 10px; font-size: 12px; }
    #print-root, .area-pdf, .area-pdf .drawing-box, .area-pdf .results-card, .area-pdf .legend-box { background: #fff !important; color: #000 !important; border-color: #999 !important; box-shadow: none !important; }
    .area-pdf .drawing-header, .area-pdf .results-header { background: #eee !important; color: #000 !important; }
    .area-pdf .drawing-box, .area-pdf .results-card { break-inside: avoid; margin-bottom: 10px; }
    .area-pdf .corte-table th, .area-pdf .corte-table td { background: #fff !important; color: #000 !important; border-bottom: 1px solid #bbb !important; padding: 4px 6px !important; font-size: 10px !important; }
    .area-pdf .corte-table th { background: #eee !important; }
    .area-pdf .corte-table tr { break-inside: avoid; }
    .area-pdf .corte-table td span { background: #fff !important; color: #000 !important; border-color: #888 !important; }
    .area-pdf .result-row, .area-pdf .result-label, .area-pdf .result-value { color: #000 !important; }
    .area-pdf .drawing-svg { width: 100% !important; height: auto !important; }
    * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  }
`;



// Dimensões disponíveis para seleção
const DIMS_A  = [10,12,15,20,25,30,38,40,50,60,70,76,80,90,100,120,150,200];
const DIMS_B  = [10,12,15,20,25,30,38,40,50,60,70,76,80,90,100,120,150,200];
const DIMS_E  = [1,1.5,2,2.5,3,3.5,4,5,6];

// Dimensões para barras maciças
const DIMS_CHATA_L = [12,19,25,30,32,38,40,50,60,75,100];
const DIMS_CHATA_E = [2,3,4,5,6,8,10,12];
const DIMS_QUAD    = [5,6,8,10,12,16,20,25,32,40,50];
const DIMS_RED     = [5,6,8,10,12,16,20,25,32,38,50];

function calcPesoM(A, B, e) {
  return 7.85 * 2 * (A + B - 2 * e) * e * 0.001;
}
function calcPesoChata(L, e) {
  return 7.85 * L * e * 0.001;
}
function calcPesoQuad(L) {
  return 7.85 * L * L * 0.001;
}
function calcPesoRed(D) {
  return 7.85 * Math.PI / 4 * D * D * 0.001;
}

function BarraMacicoSelector({ tipo, L, e, D, onChange, label }) {
  let peso = 0; let desc = "";
  if (tipo === "chata")    { peso = calcPesoChata(L, e); desc = `Chata ${L}×${e}mm`; }
  if (tipo === "quadrada") { peso = calcPesoQuad(L);     desc = `Quadrada ${L}×${L}mm`; }
  if (tipo === "redonda")  { peso = calcPesoRed(D);      desc = `Redonda Ø${D}mm`; }

  const sel = { flex:1, background:"#111", border:"1px solid #333", color:"#e8e0d0", fontFamily:"monospace", fontSize:13, padding:"8px 6px", borderRadius:3 };

  return (
    <div className="field">
      <label>{label || "Barra maciça"}</label>
      <div style={{ display:"flex", gap:6, marginBottom:6 }}>
        <select value={tipo} onChange={ev => { ev.stopPropagation(); onChange(ev.target.value, L, e, D); }} style={sel}>
          <option value="chata">Barra chata</option>
          <option value="quadrada">Quadrada maciça</option>
          <option value="redonda">Redonda maciça</option>
        </select>
      </div>
      {tipo === "chata" && (
        <div className="perfil-dims">
          <select value={L} onChange={ev => { ev.stopPropagation(); onChange(tipo, parseInt(ev.target.value), e, D); }} style={sel}>
            {DIMS_CHATA_L.map(v => <option key={v} value={v}>{v}mm larg.</option>)}
          </select>
          <select value={e} onChange={ev => { ev.stopPropagation(); onChange(tipo, L, parseInt(ev.target.value), D); }} style={sel}>
            {DIMS_CHATA_E.map(v => <option key={v} value={v}>{v}mm esp.</option>)}
          </select>
        </div>
      )}
      {tipo === "quadrada" && (
        <select value={L} onChange={ev => { ev.stopPropagation(); onChange(tipo, parseInt(ev.target.value), e, D); }} style={sel}>
          {DIMS_QUAD.map(v => <option key={v} value={v}>{v}×{v}mm</option>)}
        </select>
      )}
      {tipo === "redonda" && (
        <select value={D} onChange={ev => { ev.stopPropagation(); onChange(tipo, L, e, parseInt(ev.target.value)); }} style={sel}>
          {DIMS_RED.map(v => <option key={v} value={v}>Ø{v}mm</option>)}
        </select>
      )}
      <div className="perfil-info">
        {desc} → <strong>{peso.toFixed(3)} kg/m</strong>
      </div>
    </div>
  );
}

function barraInfo(tipo, L, e, D) {
  if (tipo === "chata")    return { peso: calcPesoChata(L, e), desc: `Barra chata ${L}×${e}mm`, espMm: e };
  if (tipo === "quadrada") return { peso: calcPesoQuad(L),     desc: `Quadrada ${L}×${L}mm`,    espMm: L };
  if (tipo === "redonda")  return { peso: calcPesoRed(D),      desc: `Redonda Ø${D}mm`,          espMm: D };
  return { peso: 0, desc: "", espMm: 0 };
}

function PerfilEstSelector({ A, B, e: espessura, onChange, label }) {
  const maior = Math.max(A, B);
  const menor = Math.min(A, B);
  const peso = calcPesoM(maior, menor, espessura);
  return (
    <div className="field">
      <label>{label || "Perfil"}</label>
      <div className="perfil-dims" style={{display:"flex",gap:6,flexWrap:"wrap"}}>
        <select value={A} onChange={ev => { ev.stopPropagation(); onChange(parseInt(ev.target.value), B, espessura); }}
          style={{ flex:"1 1 80px", background:"var(--bg)", border:"1px solid var(--border2)", color:"var(--text)", fontFamily:"'JetBrains Mono',monospace", fontSize:13, padding:"8px 28px 8px 10px", borderRadius:5, appearance:"none", backgroundImage:"url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%235a5f6e' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E\")", backgroundRepeat:"no-repeat", backgroundPosition:"right 8px center" }}>
          {DIMS_A.map(a => <option key={a} value={a}>{a}mm</option>)}
        </select>
        <select value={B} onChange={ev => { ev.stopPropagation(); onChange(A, parseInt(ev.target.value), espessura); }}
          style={{ flex:"1 1 80px", background:"var(--bg)", border:"1px solid var(--border2)", color:"var(--text)", fontFamily:"'JetBrains Mono',monospace", fontSize:13, padding:"8px 28px 8px 10px", borderRadius:5, appearance:"none", backgroundImage:"url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%235a5f6e' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E\")", backgroundRepeat:"no-repeat", backgroundPosition:"right 8px center" }}>
          {DIMS_B.map(b => <option key={b} value={b}>{b}mm</option>)}
        </select>
        <select value={espessura} onChange={ev => { ev.stopPropagation(); onChange(A, B, parseFloat(ev.target.value)); }}
          style={{ flex:"1 1 80px", background:"var(--bg)", border:"1px solid var(--border2)", color:"var(--text)", fontFamily:"'JetBrains Mono',monospace", fontSize:13, padding:"8px 28px 8px 10px", borderRadius:5, appearance:"none", backgroundImage:"url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%235a5f6e' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E\")", backgroundRepeat:"no-repeat", backgroundPosition:"right 8px center" }}>
          {DIMS_E.filter(ep => ep < Math.min(A,B)/2).map(ep => <option key={ep} value={ep}>e={ep}mm</option>)}
        </select>
      </div>
      <div className="perfil-info"><span>{maior}×{menor} e={espessura}mm</span> → <strong>{peso.toFixed(3)} kg/m</strong>
      </div>
    </div>
  );
}

// ─── SVG helpers ─────────────────────────────────────────────────────────────
function Defs() {
  return (
    <defs>
      <marker id="arr" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
        <path d="M0,0 L0,6 L6,3 z" fill="#e07020" />
      </marker>
      <marker id="arrRev" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto-start-reverse">
        <path d="M0,0 L0,6 L6,3 z" fill="#e07020" />
      </marker>
      <marker id="arrSp" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
        <path d="M0,0 L0,6 L6,3 z" fill="#6060ff" />
      </marker>
      <marker id="arrSpT" markerWidth="6" markerHeight="6" refX="6" refY="3" orient="auto">
        <path d="M0,0 L0,6 L6,3 z" fill="#6060ff" />
      </marker>
      <marker id="arrSpTRev" markerWidth="6" markerHeight="6" refX="6" refY="3" orient="auto-start-reverse">
        <path d="M0,0 L0,6 L6,3 z" fill="#6060ff" />
      </marker>
      <marker id="arrSpRev" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto-start-reverse">
        <path d="M0,0 L0,6 L6,3 z" fill="#6060ff" />
      </marker>
    </defs>
  );
}

function Cota({ x1, y1, x2, y2, label, offset = 18, orient = "h" }) {
  const co = "#e07020"; const ts = 9;
  if (orient === "h") {
    const y = y1 + offset;
    const mx = (x1+x2)/2;
    return (
      <g>
        <line x1={x1} y1={y1} x2={x1} y2={y1+8} stroke={co} strokeWidth="1" />
        <line x1={x2} y1={y1} x2={x2} y2={y1+8} stroke={co} strokeWidth="1" />
        <line x1={x1} y1={y} x2={x2} y2={y} stroke={co} strokeWidth="1" markerStart="url(#arrRev)" markerEnd="url(#arr)" />
        <rect x={mx-20} y={y+1} width={40} height={ts+4} fill="#f5f5f0" opacity="0.92" rx="2" />
        <text x={mx} y={y+ts+2} textAnchor="middle" fill={co} fontSize={ts} fontFamily="monospace" fontWeight="bold">{label}</text>
      </g>
    );
  } else {
    const rx = x2 + offset;
    const my = (y1+y2)/2;
    const lw = label.length * 5.5 + 8;
    return (
      <g>
        <line x1={x2} y1={y1} x2={x2+8} y2={y1} stroke={co} strokeWidth="1" />
        <line x1={x2} y1={y2} x2={x2+8} y2={y2} stroke={co} strokeWidth="1" />
        <line x1={rx} y1={y1} x2={rx} y2={y2} stroke={co} strokeWidth="1" markerStart="url(#arrRev)" markerEnd="url(#arr)" />
        <rect x={rx+3} y={my-7} width={lw} height={ts+5} fill="#f5f5f0" opacity="0.92" rx="2" />
        <text x={rx+5} y={my+4} textAnchor="start" fill={co} fontSize={ts} fontFamily="monospace" fontWeight="bold">{label}</text>
      </g>
    );
  }
}

// ─── LISTA DE CORTE ──────────────────────────────────────────────────────────
const PECA_CORES = {
  "Travessa superior":  { bg: "#0d1a2e", cor: "#4a9eff" },
  "Travessa inferior":  { bg: "#111", cor: "#111111" },
  "Montante vertical":  { bg: "#1a0d2e", cor: "#b47aff" },
  "Travessa horizontal":{ bg: "#0d1e2e", cor: "#40d0ff" },
  "Travessa vertical":  { bg: "#1a0a2e", cor: "#d070ff" },
  "Barra horizontal":   { bg: "#0a160a", cor: "#6fcf6f" },
  "Barra vertical":     { bg: "#0d1a0d", cor: "#a0e0a0" },
  "Barra diagonal":     { bg: "#1a0a1a", cor: "#e879f9" },
  "Diagonal":           { bg: "#1e1408", cor: "#e0a020" },
  "Poste vertical":     { bg: "#1a0d2e", cor: "#b47aff" },
  "Moldura lateral":    { bg: "#0d1a2e", cor: "#4a9eff" },
  "Moldura superior":   { bg: "#0d1a2e", cor: "#74b8ff" },
  "Moldura inferior":   { bg: "#0d1e2e", cor: "#40d0ff" },
};

function getPecaCor(nome) {
  if (nome.startsWith("Diag ")) return PECA_CORES["Barra diagonal"];
  return PECA_CORES[nome] || { bg: "#111", cor: "#aaa" };
}
function ordenarPecas(pecas) {
  return [...pecas].sort((a, b) => {
    const aIsDiag = a.nome.startsWith("Diag ");
    const bIsDiag = b.nome.startsWith("Diag ");
    if (aIsDiag && bIsDiag) {
      const aNum = parseInt(a.nome.match(/#(\d+)/)?.[1] || 0);
      const bNum = parseInt(b.nome.match(/#(\d+)/)?.[1] || 0);
      return aNum - bNum;
    }
    return b.comp - a.comp;
  });
}
// número de cada peça na lista de corte (nome → nº), usado também no desenho
function numerosPecas(pecas) {
  const m = {};
  ordenarPecas(pecas).forEach((p, i) => { if (!(p.nome in m)) m[p.nome] = i + 1; });
  return m;
}
function BadgeNum({ x, y, n }) {
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={6} fill="#ffffff" stroke="#c0392b" strokeWidth="1" />
      <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fill="#c0392b" fontSize={n > 9 ? 6.5 : 7.5} fontFamily="monospace" fontWeight="bold">{n}</text>
    </g>
  );
}
const NOTA_NUM = "Nº vermelho = item da lista de corte (marcado em uma só folha; as demais são iguais)";
function ListaCorte({ pecas }) {
  const sorted = ordenarPecas(pecas);
  const totalPeso = pecas.reduce((s, p) => s + p.peso, 0);
  const totalMetros = pecas.reduce((s, p) => s + p.compTotal, 0);

  return (
    <>
    <div className="drawing-box">
      <div className="drawing-header">✂ LISTA DE CORTE</div>
      <div style={{ overflowX: "auto" }}>
        <table className="corte-table">
          <thead>
            <tr>
              <th>#</th>
              <th>PEÇA</th>
              <th>PERFIL</th>
              <th>COMP. UNIT.</th>
              <th>QTD</th>
              <th>TOTAL (m)</th>
              <th>PESO (kg)</th>
              <th>DESCONTO</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((p, i) => {
              const { bg, cor } = getPecaCor(p.nome);
              const isBlack = cor === "#111111";
              return (
                <tr key={i} style={{ background: bg }}>
                  <td style={{ color: "#fff" }}>{i + 1}</td>
                  <td><span style={{ background: isBlack ? "#1a1a1a" : bg, border: `1px solid ${isBlack ? "#aaa" : cor}`, color: isBlack ? "#fff" : cor, padding: "2px 8px", borderRadius: 2, fontSize: 11, fontWeight: 700, fontFamily: "monospace" }}>{p.nome}</span></td>
                  <td style={{ color: "#ddd" }}>{p.perfil}</td>
                  <td style={{ color: isBlack ? "#fff" : cor, fontWeight: 700, fontSize: 15 }}>{(p.comp * 100).toFixed(2)} cm</td>
                  <td style={{ color: "#e8e0d0" }}>{p.qtd}</td>
                  <td style={{ color: "#ccc" }}>{p.compTotal.toFixed(2)}</td>
                  <td style={{ color: "#ccc" }}>{p.peso.toFixed(2)}</td>
                  <td style={{ color: "#bbb", fontSize: 10 }}>{p.obs || "—"}</td>
                </tr>
              );
            })}
            <tr className="total-row">
              <td colSpan={4} style={{ textAlign: "right", paddingRight: 12 }}>TOTAL</td>
              <td>—</td>
              <td>{totalMetros.toFixed(2)} m</td>
              <td>{totalPeso.toFixed(2)} kg</td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    </>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// PORTÃO
// ══════════════════════════════════════════════════════════════════════════════
function DesenhoPortao({ L, H, folhas, nTravV, travPosRatio, regioes, incluiDiagonal, perfilEst, pecas }) {
  const nums = numerosPecas(pecas || []);
  const maxW = 720; const maxDrawH = 400;
  const padL = 14; const padR = 130; const padT = 14; const padB = 52;
  const availW = maxW - padL - padR;
  const availH = maxDrawH - padT - padB;

  const scaleX = availW / L;
  const scaleY = availH / H;
  const scale  = Math.min(scaleX, scaleY);

  const dw = L * scale;
  const dh = H * scale;
  const W  = dw + padL + padR;
  const SH = dh + padT + padB;
  const ox = padL; const oy = padT;
  const fw = dw / folhas;

  return (
    <div className="drawing-box">
      <div className="drawing-header">📐 VISTA FRONTAL — PORTÃO</div>
      <svg viewBox={`0 0 ${W} ${SH}`} className="drawing-svg">
        <Defs />
        <rect width={W} height={SH} fill="#f5f5f0" />

        {[...Array(folhas)].map((_,fi) => {
          const fx = ox + fi * fw;
          const corTravSup  = PECA_CORES["Travessa superior"].cor;
          const corTravInf  = PECA_CORES["Travessa inferior"].cor;
          const corMontante = PECA_CORES["Montante vertical"].cor;
          const corTravH    = PECA_CORES["Travessa horizontal"].cor;
          const corTravV    = PECA_CORES["Travessa vertical"].cor;
          const travRatios  = travPosRatio || [];
          return (
            <g key={fi}>
              {/* Travessa superior e inferior */}
              <line x1={fx+1} y1={oy} x2={fx+fw-1} y2={oy} stroke={corTravSup} strokeWidth="4" />
              <line x1={fx+1} y1={oy+dh} x2={fx+fw-1} y2={oy+dh} stroke={corTravInf} strokeWidth="4" />
              {/* Montantes laterais */}
              <line x1={fx+2} y1={oy+4} x2={fx+2} y2={oy+dh-4} stroke={corMontante} strokeWidth="4" />
              <line x1={fx+fw-2} y1={oy+4} x2={fx+fw-2} y2={oy+dh-4} stroke={corMontante} strokeWidth="4" />
              {/* Travessas horizontais nas posições configuradas */}
              {travRatios.map((ratio, mi) => {
                const my = oy + ratio * dh;
                return <line key={mi} x1={fx+6} y1={my} x2={fx+fw-6} y2={my} stroke={corTravH} strokeWidth="3" />;
              })}
              {/* Travessas verticais internas */}
              {[...Array(nTravV||0)].map((_,vi) => {
                const vx = fx + ((vi+1)/((nTravV||0)+1)) * fw;
                return <line key={vi} x1={vx} y1={oy+4} x2={vx} y2={oy+dh-4} stroke={corTravV} strokeWidth="3" />;
              })}
              {/* Preenchimento por região */}
              {(regioes||[]).map((reg, ri) => {
                const ratios = [0, ...travRatios, 1];
                const y1r = oy + ratios[ri] * dh + 4;
                const y2r = oy + ratios[ri+1] * dh - 4;
                const altR = y2r - y1r;
                if (altR <= 0) return null;
                const corPre = reg.ori === "horizontal"
                  ? PECA_CORES["Barra horizontal"].cor
                  : PECA_CORES["Barra vertical"].cor;

                const espMetros = parseFloat(reg.esp) / 100;
                const espPxH = (espMetros / H) * dh;
                const espPxV = (espMetros / (L/folhas)) * fw;

                return (
                  <g key={ri}>
                    {reg.ori === "horizontal"
                      ? (() => {
                          const nBars = Math.max(0, Math.ceil(altR / espPxH) - 1);
                          const linhasH = [...Array(Math.min(nBars,60))].map((_,bi) => {
                            const by = y1r + ((bi+1)/(nBars+1)) * altR;
                            return <line key={bi} x1={fx+6} y1={by} x2={fx+fw-6} y2={by} stroke={corPre} strokeWidth="1.5" />;
                          });
                          const nH = nums[`Barra horizontal R${ri+1}`];
                          if (fi === 0 && nH && nBars > 0) linhasH.push(<BadgeNum key="bnh" x={fx+fw*0.8} y={y1r + ((Math.floor((nBars-1)/2)+1)/(nBars+1)) * altR} n={nH} />);
                          return linhasH;
                        })()
                      : reg.ori === "diagonal"
                      ? (() => {
                          const ang = (parseFloat(reg.angulo)||45) * Math.PI / 180;
                          const tanAng = Math.tan(ang);
                          const corD = PECA_CORES["Barra diagonal"].cor;
                          const clipId = `clip-${fi}-${ri}`;
                          const fxInt = fx + 2;
                          const invertido = (fi % 2 !== 0) !== (reg.inverter || false);

                          const largInternaPx = fw - 4;
                          const espPasso = (espMetros / tanAng / (L/folhas)) * fw; // px, passo entre bases
                          const subidaMax = altR / tanAng; // px, quanto a barra avança em x ao subir altR

                          // Interseção da reta (que sobe da base) com o retângulo [0,largInternaPx]x[0,altR]
                          // Parametrização a partir da base (t=0 na base, t=1 no topo ideal):
                          //   x(t) = dxBase ∓ t*subidaMax   (− se sobe p/ esquerda, + se sobe p/ direita)
                          //   y(t) = altR*(1-t)
                          function clipLine(dxBase) {
                            let tMin = 0, tMax = 1;
                            if (!invertido) {
                              // x(t) = dxBase - t*subidaMax
                              const tForX0 = dxBase / subidaMax;        // x=0
                              const tForXL = (dxBase - largInternaPx) / subidaMax; // x=largInternaPx
                              tMax = Math.min(tMax, tForX0);
                              tMin = Math.max(tMin, tForXL);
                            } else {
                              // x(t) = dxBase + t*subidaMax
                              const tForXL = (largInternaPx - dxBase) / subidaMax; // x=largInternaPx
                              const tForX0 = -dxBase / subidaMax;        // x=0
                              tMax = Math.min(tMax, tForXL);
                              tMin = Math.max(tMin, tForX0);
                            }
                            if (tMin >= tMax || tMax < 0 || tMin > 1) return null;
                            const sign = invertido ? 1 : -1;
                            const x1 = dxBase + sign*tMin*subidaMax, y1 = altR*(1-tMin);
                            const x2 = dxBase + sign*tMax*subidaMax, y2 = altR*(1-tMax);
                            return { x1, y1, x2, y2 };
                          }

                          // Gera bases cobrindo todo o intervalo necessário.
                          // Não-invertido: entrada pela esquerda (dxBase de -subidaMax até largInternaPx).
                          // Invertido: entrada pela direita (dxBase de largInternaPx+subidaMax até 0, decrescendo).
                          const dxBaseMax = largInternaPx + subidaMax;
                          const n = Math.ceil(dxBaseMax / espPasso) + 2;
                          const linhas = [];
                          for (let i = 0; i < n; i++) {
                            const dxBase = invertido
                              ? largInternaPx - i * espPasso
                              : i * espPasso;
                            const line = clipLine(dxBase);
                            if (line) linhas.push(line);
                          }

                          return (
                            <g key={`diag-${fi}-${ri}`}>
                              <defs>
                                <clipPath id={clipId}>
                                  <rect x={fxInt} y={y1r} width={fw-4} height={altR} />
                                </clipPath>
                              </defs>
                              <g clipPath={`url(#${clipId})`}>
                                {linhas.map((ln, bi) => {
                                  const x1 = fxInt + ln.x1, y1 = y1r + ln.y1;
                                  const x2 = fxInt + ln.x2, y2 = y1r + ln.y2;
                                  return <line key={bi} x1={x1} y1={y1} x2={x2} y2={y2} stroke={corD} strokeWidth="1.5" />;
                                })}
                              </g>
                              {fi === 0 && (() => {
                                const cand = (pecas||[]).filter(pc => pc.nome.startsWith(`Diag R${ri+1} `));
                                const usados = new Set(); const out = [];
                                linhas.forEach((ln, bi) => {
                                  const comp = Math.hypot(ln.x2-ln.x1, ln.y2-ln.y1) / scale;
                                  let best = null, bd = 1e9;
                                  cand.forEach(pc => { const d = Math.abs(pc.comp - comp); if (d < bd) { bd = d; best = pc; } });
                                  if (!best || usados.has(best.nome)) return;
                                  usados.add(best.nome);
                                  out.push(<BadgeNum key={`bd${bi}`} x={fxInt+(ln.x1+ln.x2)/2} y={y1r+(ln.y1+ln.y2)/2} n={nums[best.nome]} />);
                                });
                                return out;
                              })()}
                              {/* Cota de espaçamento perpendicular — entre 2 barras próximas ao centro */}
                              {(() => {
                                if (linhas.length < 2) return null;
                                const mid = Math.floor(linhas.length / 2);
                                const i4 = Math.max(0, Math.min(mid, linhas.length - 2));
                                const i5 = i4 + 1;
                                const b4 = linhas[i4], b5 = linhas[i5];

                                const m4x = fxInt + (b4.x1 + b4.x2)/2, m4y = y1r + (b4.y1+b4.y2)/2;
                                const m5x = fxInt + (b5.x1 + b5.x2)/2, m5y = y1r + (b5.y1+b5.y2)/2;

                                const mx = (m4x + m5x) / 2;
                                const my = (m4y + m5y) / 2;

                                const ddx = (fxInt+b4.x2) - (fxInt+b4.x1); const ddy = (y1r+b4.y2) - (y1r+b4.y1);
                                const blen = Math.sqrt(ddx*ddx + ddy*ddy) || 1;
                                const nx = -ddy / blen; const ny = ddx / blen;

                                const espPxPerp = espPasso * Math.sin(ang);

                                const p1x = mx - nx * espPxPerp / 2;
                                const p1y = my - ny * espPxPerp / 2;
                                const p2x = mx + nx * espPxPerp / 2;
                                const p2y = my + ny * espPxPerp / 2;

                                const angText = Math.atan2(p2y - p1y, p2x - p1x) * 180 / Math.PI;
                                const lmx = (p1x + p2x) / 2;
                                const lmy = (p1y + p2y) / 2;

                                return (
                                  <g key="cota-esp-diag">
                                    <line x1={p1x} y1={p1y} x2={p2x} y2={p2y}
                                      stroke="#6060ff" strokeWidth="1"
                                      markerStart="url(#arrSpRev)" markerEnd="url(#arrSp)" />
                                    <rect x={lmx - 14} y={lmy - 6} width={28} height={11}
                                      fill="rgba(245,245,240,0.9)" rx="2"
                                      transform={`rotate(${angText},${lmx},${lmy})`} />
                                    <text x={lmx} y={lmy + 3} textAnchor="middle" fill="#6060ff"
                                      fontSize="7" fontFamily="monospace" fontWeight="bold"
                                      transform={`rotate(${angText},${lmx},${lmy})`}>
                                      {parseFloat(reg.esp).toFixed(0)}cm
                                    </text>
                                  </g>
                                );
                              })()}
                            </g>
                          );
                        })()
                      : (() => {
                          const nBars = Math.max(0, Math.ceil((fw-4) / espPxV) - 1);
                          const linhasV = [...Array(Math.min(nBars,60))].map((_,bi) => {
                            const bx = fx + ((bi+1)/(nBars+1)) * fw;
                            return <line key={bi} x1={bx} y1={y1r} x2={bx} y2={y2r} stroke={corPre} strokeWidth="1.5" />;
                          });
                          const nVn = nums[`Barra vertical R${ri+1}`];
                          if (fi === 0 && nVn && nBars > 0) linhasV.push(<BadgeNum key="bnv" x={fx + ((Math.floor((nBars-1)/2)+1)/(nBars+1)) * fw} y={y1r + altR*0.3} n={nVn} />);
                          return linhasV;
                        })()
                    }
                  </g>
                );
              })}
              {/* Cotas por subdivisão — apenas na última folha, lado direito */}
              {fi === folhas-1 && (regioes||[]).map((reg, ri) => {
                const ratios = [0, ...(travPosRatio||[]), 1];
                const y1r = oy + ratios[ri] * dh;
                const y2r = oy + ratios[ri+1] * dh;
                const altR = y2r - y1r;
                if (altR < 4) return null;
                const espMetros = parseFloat(reg.esp) / 100;
                const espPxV = (espMetros / (L/folhas)) * fw;

                return (
                  <g key={`cota-${ri}`}>
                    {ri > 0 && (
                      <>
                        <line x1={fx+fw+4} y1={y1r} x2={fx+fw+10} y2={y1r} stroke="#e07020" strokeWidth="0.8" />
                        <line x1={fx+fw+4} y1={y2r} x2={fx+fw+10} y2={y2r} stroke="#e07020" strokeWidth="0.8" />
                        <line x1={fx+fw+8} y1={y1r+4} x2={fx+fw+8} y2={y2r-4} stroke="#e07020" strokeWidth="1" markerStart="url(#arrRev)" markerEnd="url(#arr)" />
                        <rect x={fx+fw+12} y={(y1r+y2r)/2-7} width={32} height={13} fill="#f5f5f0" rx="2" opacity="0.9" />
                        <text x={fx+fw+14} y={(y1r+y2r)/2+4} fill="#e07020" fontSize="8" fontFamily="monospace" fontWeight="bold">
                          {((ratios[ri+1]-ratios[ri])*H*100).toFixed(0)}cm
                        </text>
                      </>
                    )}

                    {reg.ori === "vertical" && espPxV > 12 && altR > 30 && (() => {
                      const nBars = Math.max(0, Math.ceil((fw-4)/espPxV)-1);
                      if (nBars < 1) return null;
                      const bx1 = fx + (1/(nBars+1)) * fw;
                      const bx2 = fx + (2/(nBars+1)) * fw;
                      const by  = y1r + altR * 0.5;
                      return (
                        <g>
                          <line x1={bx1} y1={by-4} x2={bx1} y2={by+4} stroke="#6060ff" strokeWidth="0.8" />
                          <line x1={bx2} y1={by-4} x2={bx2} y2={by+4} stroke="#6060ff" strokeWidth="0.8" />
                          <line x1={bx1+1} y1={by} x2={bx2-1} y2={by} stroke="#6060ff" strokeWidth="1" markerStart="url(#arrSpRev)" markerEnd="url(#arrSp)" />
                          <rect x={(bx1+bx2)/2-12} y={by+4} width={24} height={11} fill="#f5f5f0" rx="2" opacity="0.9" />
                          <text x={(bx1+bx2)/2} y={by+12} textAnchor="middle" fill="#6060ff" fontSize="8" fontFamily="monospace" fontWeight="bold">
                            {parseFloat(reg.esp).toFixed(0)}cm
                          </text>
                        </g>
                      );
                    })()}

                    {reg.ori === "horizontal" && altR > 30 && (() => {
                      const espPxH = (espMetros / H) * dh;
                      if (espPxH < 10) return null;
                      const y1c = y1r + 4, altC = altR - 8; // mesma área das barras desenhadas
                      const nBars = Math.max(0, Math.ceil(altC/espPxH)-1);
                      if (nBars < 1) return null;
                      const by1 = y1c + ((1)/(nBars+1)) * altC;
                      const by2 = y1c + ((2)/(nBars+1)) * altC;
                      const bx  = fx + fw * 0.5;
                      return (
                        <g>
                          <line x1={bx-4} y1={by1} x2={bx+4} y2={by1} stroke="#6060ff" strokeWidth="0.8" />
                          <line x1={bx-4} y1={by2} x2={bx+4} y2={by2} stroke="#6060ff" strokeWidth="0.8" />
                          <line x1={bx} y1={by1} x2={bx} y2={by2} stroke="#6060ff" strokeWidth="1" markerStart="url(#arrSpTRev)" markerEnd="url(#arrSpT)" />
                          <rect x={bx+5} y={(by1+by2)/2-6} width={26} height={12} fill="#f5f5f0" rx="2" />
                          <text x={bx+18} y={(by1+by2)/2} textAnchor="middle" dominantBaseline="central" fill="#6060ff" fontSize="8" fontFamily="monospace" fontWeight="bold">
                            {parseFloat(reg.esp).toFixed(0)}cm
                          </text>
                        </g>
                      );
                    })()}
                  </g>
                );
              })}
              {fi === 0 && (() => {
                const B = [];
                const add = (nome, x, y) => { if (nums[nome]) B.push(<BadgeNum key={`${nome}-${x}-${y}`} x={x} y={y} n={nums[nome]} />); };
                add("Travessa superior", fx+fw*0.5, oy);
                add("Travessa inferior", fx+fw*0.5, oy+dh);
                add("Montante vertical", fx+2, oy+dh*0.25);
                if (travRatios.length) add("Travessa horizontal", fx+fw*0.2, oy+travRatios[0]*dh);
                if ((nTravV||0) > 0) add("Travessa vertical", fx+fw/((nTravV||0)+1), oy+dh*0.25);
                return B;
              })()}
              {folhas > 1 && <text x={fx+fw/2} y={oy+dh/2} textAnchor="middle" fill="#bbb" fontSize="9" fontFamily="monospace">FOLHA {fi+1}</text>}
            </g>
          );
        })}

        <Cota x1={ox} y1={oy+dh} x2={ox+dw} y2={oy+dh} label={`${L.toFixed(2)} m`} offset={20} orient="h" />
        <Cota x1={ox} y1={oy} x2={ox+dw} y2={oy+dh} label={`${H.toFixed(2)} m`} offset={55} orient="v" />
        {folhas > 1 && <Cota x1={ox} y1={oy+dh} x2={ox+fw} y2={oy+dh} label={`${(L/folhas).toFixed(2)} m`} offset={38} orient="h" />}
      </svg>
      <div className="legend-box">
        <div className="legend-item"><div className="legend-swatch" style={{background: PECA_CORES["Travessa superior"].cor}} />Travessa sup/inf</div>
        <div className="legend-item"><div className="legend-swatch" style={{background: PECA_CORES["Montante vertical"].cor}} />Montante vertical</div>
        {(travPosRatio||[]).length > 0 && <div className="legend-item"><div className="legend-swatch" style={{background: PECA_CORES["Travessa horizontal"].cor}} />Travessa</div>}
        {(nTravV||0) > 0 && <div className="legend-item"><div className="legend-swatch" style={{background: PECA_CORES["Travessa vertical"].cor}} />Travessa vertical</div>}
        <div className="legend-item"><div className="legend-swatch" style={{background: PECA_CORES["Barra vertical"].cor}} />Preenchimento vertical</div>
        <div className="legend-item"><div className="legend-swatch" style={{background: PECA_CORES["Barra horizontal"].cor}} />Preenchimento horizontal</div>
        <div className="legend-item"><div className="legend-swatch" style={{background: PECA_CORES["Barra diagonal"].cor}} />Preenchimento diagonal</div>
        {incluiDiagonal && <div className="legend-item"><div className="legend-swatch" style={{background: PECA_CORES["Diagonal"].cor, height:3}} />Diagonal</div>}
        <div className="legend-item" style={{color:"#c0392b"}}>● {NOTA_NUM}</div>
      </div>
    </div>
  );
}

function RegiaoEspInput({ value, onChange }) {
  return (
    <input type="number" min="3" max="100" step="1"
      defaultValue={value}
      key={value}
      onBlur={ev => onChange(ev.target.value)}
      onKeyDown={ev => { if (ev.key === 'Enter') onChange(ev.target.value); }}
      style={{background:"#111",border:"1px solid #333",color:"#e8e0d0",fontFamily:"monospace",fontSize:13,padding:"8px",borderRadius:3,width:"100%"}} />
  );
}

function TravessaPosInput({ value, max, onChange }) {
  return (
    <input
      type="number"
      min="1"
      max={max}
      step="1"
      defaultValue={value}
      key={value}
      onBlur={ev => onChange(ev.target.value)}
      onKeyDown={ev => { if (ev.key === 'Enter') onChange(ev.target.value); }}
      style={{background:"#111",border:"1px solid #40d0ff",color:"#40d0ff",fontFamily:"monospace",fontSize:13,padding:"6px 10px",borderRadius:3,width:"100%"}}
    />
  );
}
function regiaoDefault(id) {
  return { id, ori:"vertical", esp:"10", angulo:"45", preA:30, preB:30, preE:2 };
}

// ═════════════════════════════════════════════════════════════════════
// REGISTRO DE USO (Google Planilhas via Apps Script)
// Cole abaixo a URL do app da web gerada no Apps Script. Vazio = não registra.
// ═════════════════════════════════════════════════════════════════════
const SHEET_URL = "https://script.google.com/macros/s/AKfycbwAUdap7dTKxudQrKm1U5sQlg3la--lIiCXpeD3nu7l1EA5u1U7PtPNhFHyUPxt0hP5cw/exec";
const IP_KEY = "sercalc_ip_v1";
function registrarUso(tipo, dados) {
  if (!SHEET_URL) return;
  try {
    let email = "", ip = "";
    try { email = localStorage.getItem("sercalc_user_email_v1") || ""; ip = localStorage.getItem(IP_KEY) || ""; } catch (e) { /* sem storage */ }
    const enviar = (ipFinal) => fetch(SHEET_URL, {
      method: "POST", mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ tipo, email, ip: ipFinal, dados }),
    }).catch(() => {});
    if (ip) enviar(ip);
    else fetch("https://api.ipify.org?format=json").then(r => r.json())
      .then(d => { try { localStorage.setItem(IP_KEY, d.ip || ""); } catch (e) { /* ok */ } enviar(d.ip || ""); })
      .catch(() => enviar(""));
  } catch (e) { /* nunca atrapalha o cálculo */ }
}

function AreaPDF({ titulo, children }) {
  const areaRef = useRef(null);
  function gerar() {
    const antigo = document.title;
    document.title = `SerCalc - ${titulo}`;
    // copia só o resultado para fora do app: assim a impressão não reserva o espaço do resto da página
    const alvo = document.createElement("div");
    alvo.id = "print-root";
    alvo.innerHTML = areaRef.current ? areaRef.current.outerHTML : "";
    document.body.appendChild(alvo);
    const volta = () => {
      document.title = antigo;
      if (alvo.parentNode) alvo.parentNode.removeChild(alvo);
      window.removeEventListener("afterprint", volta);
    };
    window.addEventListener("afterprint", volta);
    window.print();
  }
  return (
    <div className="area-pdf" ref={areaRef}>
      <div className="print-only pdf-cabecalho">
        <b>SerCalc Pro — Serralheria Fácil</b> · {titulo} · {new Date().toLocaleDateString("pt-BR")}
        <div style={{fontSize:10,marginTop:2}}>Cálculo estimativo — confira as medidas antes de cortar. serralheriafacil.com.br</div>
      </div>
      <div className="no-print" style={{display:"flex",justifyContent:"flex-end",margin:"4px 0 12px"}}>
        <button type="button" className="btn-pdf" onClick={gerar}>📄 GERAR PDF</button>
      </div>
      {children}
    </div>
  );
}

/* ===== ORÇAMENTO (preço por kg + % de perda) ===== */
const PRECO_KEY = "sercalc_preco_kg_v1";
const PERDA_KEY = "sercalc_perda_v1";
function lerLS(chave, padrao) {
  try { const v = localStorage.getItem(chave); return v === null ? padrao : v; } catch (e) { return padrao; }
}
function gravarLS(chave, valor) {
  try { localStorage.setItem(chave, valor); } catch (e) { /* sem storage */ }
}
function numBR(v) { return parseFloat(String(v).replace(",", ".")) || 0; }
function Orcamento({ pesoKg }) {
  const [preco, setPreco] = useState(() => lerLS(PRECO_KEY, ""));
  const [perda, setPerda] = useState(() => lerLS(PERDA_KEY, "10"));
  const peso = numBR(pesoKg);
  const perdaPct = Math.max(0, numBR(perda));
  const precoKg = numBR(preco);
  const pesoComPerda = peso * (1 + perdaPct / 100);
  const total = pesoComPerda * precoKg;
  const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const kg = (v) => v.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  return (
    <div className="results-card">
      <div className="results-header">💰 Orçamento do material</div>
      <div className="results-body">
        <div className="no-print" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
          <div className="field">
            <label>Preço do aço <span className="unit">(R$ por kg)</span></label>
            <input type="text" inputMode="decimal" value={preco} placeholder="Ex: 9.50"
              onChange={e => { setPreco(e.target.value); gravarLS(PRECO_KEY, e.target.value); }} />
          </div>
          <div className="field">
            <label>Perda / sobra <span className="unit">(% sobre o peso)</span></label>
            <input type="text" inputMode="decimal" value={perda} placeholder="Ex: 10"
              onChange={e => { setPerda(e.target.value); gravarLS(PERDA_KEY, e.target.value); }} />
          </div>
        </div>
        <div className="result-row"><span className="result-label">Peso calculado</span><span className="result-value">{kg(peso)} kg</span></div>
        <div className="result-row"><span className="result-label">Perda adicionada ({perdaPct.toLocaleString("pt-BR")}%)</span><span className="result-value">+ {kg(pesoComPerda - peso)} kg</span></div>
        <div className="result-row"><span className="result-label">Peso a comprar</span><span className="result-value">{kg(pesoComPerda)} kg</span></div>
        <div className="result-row"><span className="result-label">Preço por kg</span><span className="result-value">{precoKg > 0 ? brl(precoKg) : "—"}</span></div>
        <div className="result-row"><span className="result-label">Custo estimado do material</span><span className="result-value big">{precoKg > 0 ? brl(total) : "informe o preço"}</span></div>
      </div>
    </div>
  );
}

/* ===== MODELOS (galeria clicável) ===== */
function ModeloThumb({ tipo, modelo }) {
  const W = 120, H = 80, m = 6;
  const bw = W - 2*m, bh = H - 2*m;
  const asp = (parseFloat(modelo.largura || modelo.comprimento) / parseFloat(modelo.altura)) || (bw / bh);
  let w = bh * asp, h = bh;
  if (w > bw) { w = bw; h = bw / asp; }
  const x0 = (W - w) / 2, y0 = (H - h) / 2;
  const cor = "#40d0ff", cor2 = "#8899aa";
  const els = [];
  const fillRegiao = (ya, yb, ori, key, folhasN, esp) => {
    const fw = w / folhasN;
    for (let fi = 0; fi < folhasN; fi++) {
      const xa = x0 + fi*fw + 3, xb = x0 + (fi+1)*fw - 3;
      const ys = ya + 3, ye = yb - 3;
      if (ori === "vertical") {
        for (let x = xa + esp; x < xb; x += esp) els.push(<line key={`${key}v${fi}-${x}`} x1={x} y1={ys} x2={x} y2={ye} stroke={cor} strokeWidth="1" />);
      } else if (ori === "horizontal") {
        for (let y = ys + esp; y < ye; y += esp) els.push(<line key={`${key}h${fi}-${y}`} x1={xa} y1={y} x2={xb} y2={y} stroke={cor} strokeWidth="1" />);
      } else {
        const hh = ye - ys;
        for (let d = -hh; d < xb - xa; d += esp*1.2) {
          const ax = xa + d, bx = xa + d + hh;
          let x1 = ax, y1 = ye, x2 = bx, y2 = ys;
          if (x1 < xa) { y1 = ye - (xa - x1); x1 = xa; }
          if (x2 > xb) { y2 = ys + (x2 - xb); x2 = xb; }
          if (x1 < xb && y1 >= y2) els.push(<line key={`${key}d${fi}-${d}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={cor} strokeWidth="1" />);
        }
      }
    }
  };
  if (tipo === "portao") {
    const fN = Number(modelo.folhas);
    const regs = modelo.regioes;
    const alt = parseFloat(modelo.altura) * 100;
    const cortes = [0, ...(modelo.travHoriz || []).map(t => t.pos), alt];
    regs.forEach((r, i) => {
      const ya = y0 + (cortes[i] / alt) * h, yb = y0 + (cortes[i+1] / alt) * h;
      fillRegiao(ya, yb, r.ori, `r${i}`, fN, 6);
      if (i > 0) els.push(<line key={`t${i}`} x1={x0} y1={ya} x2={x0+w} y2={ya} stroke={cor2} strokeWidth="2" />);
    });
    for (let fi = 1; fi < fN; fi++) els.push(<line key={`m${fi}`} x1={x0 + fi*w/fN} y1={y0} x2={x0 + fi*w/fN} y2={y0+h} stroke={cor2} strokeWidth="2" />);
  } else if (tipo === "parapeito") {
    const ori = modelo.oriPreenchi;
    if (ori === "horizontal") for (let i = 1; i <= 4; i++) els.push(<line key={`p${i}`} x1={x0} y1={y0 + i*h/5} x2={x0+w} y2={y0 + i*h/5} stroke={cor} strokeWidth="1.2" />);
    else for (let x = x0 + 8; x < x0 + w; x += 8) els.push(<line key={`p${x}`} x1={x} y1={y0} x2={x} y2={y0+h} stroke={cor} strokeWidth="1" />);
    [0, 0.5, 1].forEach((f, i) => els.push(<line key={`po${i}`} x1={x0 + f*w} y1={y0} x2={x0 + f*w} y2={y0+h} stroke={cor2} strokeWidth="3" />));
  } else {
    const n = Number(modelo.nTravH) || 0;
    for (let x = x0 + 7; x < x0 + w; x += 7) els.push(<line key={`g${x}`} x1={x} y1={y0} x2={x} y2={y0+h} stroke={cor} strokeWidth="1" />);
    for (let i = 1; i <= n; i++) els.push(<line key={`gt${i}`} x1={x0} y1={y0 + i*h/(n+1)} x2={x0+w} y2={y0 + i*h/(n+1)} stroke={cor2} strokeWidth="2" />);
  }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{display:"block",background:"rgba(0,0,0,.25)",borderRadius:4}}>
      <rect x={x0} y={y0} width={w} height={h} fill="none" stroke={cor2} strokeWidth="3" />
      {els}
    </svg>
  );
}

function ModelosGaleria({ tipo, modelos, onEscolher, limite, onMais, grade }) {
  const lista = limite ? modelos.slice(0, limite) : modelos;
  return (
    <div className="card" style={{marginBottom:16}}>
      <div className="card-header">🖼 {grade ? "Todos os modelos — clique para montar" : "Escolha o modelo e faça as alterações se necessário"}</div>
      <div className="card-body">
        <div style={grade ? {display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(170px,1fr))",gap:12} : {display:"flex",gap:10,overflowX:"auto",paddingBottom:8}}>
          {lista.map(m => (
            <button key={m.nome} type="button" onClick={()=>onEscolher(m)}
              style={{cursor:"pointer",textAlign:"left",background:"var(--bg)",border:"1px solid var(--accent)",borderRadius:6,padding:8,color:"inherit",font:"inherit",flex:grade ? "initial" : "0 0 160px"}}>
              <ModeloThumb tipo={tipo} modelo={m} />
              <div style={{fontWeight:700,fontSize:13,marginTop:6}}>{m.nome}</div>
              <div style={{fontSize:11,opacity:.8}}>{m.desc}</div>
            </button>
          ))}
          {limite && onMais && modelos.length > limite && (
            <button type="button" onClick={onMais}
              style={{cursor:"pointer",flex:"0 0 160px",background:"transparent",border:"2px dashed var(--accent)",borderRadius:6,padding:8,color:"var(--accent)",font:"inherit",fontWeight:700,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:6,textAlign:"center"}}>
              <span style={{fontSize:26}}>➕</span>
              <span style={{fontSize:13}}>Clique aqui para mais modelos</span>
              <span style={{fontSize:11,opacity:.8}}>+{modelos.length - limite} opções →</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function ModelosPagina({ tipo, modelos, onEscolher, onVoltar }) {
  return (
    <div className="content" style={{padding:0}}>
      <button type="button" className="btn-reset" onClick={onVoltar} style={{marginBottom:14}}>← VOLTAR</button>
      <ModelosGaleria tipo={tipo} modelos={modelos} onEscolher={onEscolher} grade />
      <button type="button" className="btn-reset" onClick={onVoltar} style={{marginTop:4}}>← VOLTAR</button>
    </div>
  );
}

const mkReg = (ori, esp, angulo) => ({ ori, esp: String(esp), angulo: String(angulo || 45), preA:30, preB:30, preE:2 });
const MODELOS_PORTAO = [
  { nome:"Vertical simples", desc:"3,00 × 1,80 m · 2 folhas", largura:"3", altura:"1.8", folhas:"2", estA:50, estB:50, estE:3, travHoriz:[], regioes:[mkReg("vertical",10)] },
  { nome:"Horizontal (ripado)", desc:"3,00 × 1,80 m · 2 folhas", largura:"3", altura:"1.8", folhas:"2", estA:50, estB:50, estE:3, travHoriz:[], regioes:[mkReg("horizontal",8)] },
  { nome:"Diagonal 45°", desc:"4,00 × 2,00 m · 2 folhas", largura:"4", altura:"2", folhas:"2", estA:50, estB:50, estE:3, travHoriz:[], regioes:[mkReg("diagonal",10,45)] },
  { nome:"Vertical + travessa", desc:"4,00 × 2,00 m · travessa a 150 cm", largura:"4", altura:"2", folhas:"2", estA:50, estB:50, estE:3, travHoriz:[{pos:150}], regioes:[mkReg("vertical",10), mkReg("horizontal",8)] },
  { nome:"Social 1 folha", desc:"1,00 × 2,00 m · 1 folha", largura:"1", altura:"2", folhas:"1", estA:40, estB:40, estE:2, travHoriz:[], regioes:[mkReg("vertical",8)] },
  { nome:"Pedestre 2 folhas", desc:"1,60 × 2,00 m · vertical", largura:"1.6", altura:"2", folhas:"2", estA:40, estB:40, estE:2, travHoriz:[], regioes:[mkReg("vertical",9)] },
  { nome:"Garagem 3 m", desc:"3,00 × 2,00 m · vertical 12 cm", largura:"3", altura:"2", folhas:"2", estA:50, estB:50, estE:3, travHoriz:[], regioes:[mkReg("vertical",12)] },
  { nome:"Ripado fechado", desc:"3,50 × 2,10 m · horizontal 5 cm", largura:"3.5", altura:"2.1", folhas:"2", estA:50, estB:50, estE:3, travHoriz:[], regioes:[mkReg("horizontal",5)] },
  { nome:"Diagonal 60°", desc:"4,00 × 2,00 m · 60° a cada 12 cm", largura:"4", altura:"2", folhas:"2", estA:50, estB:50, estE:3, travHoriz:[], regioes:[mkReg("diagonal",12,60)] },
  { nome:"Diagonal + base fechada", desc:"4,00 × 2,00 m · base horizontal", largura:"4", altura:"2", folhas:"2", estA:50, estB:50, estE:3, travHoriz:[{pos:140}], regioes:[mkReg("diagonal",10,45), mkReg("horizontal",6)] },
  { nome:"Vertical + base fechada", desc:"3,00 × 1,80 m · base horizontal", largura:"3", altura:"1.8", folhas:"2", estA:50, estB:50, estE:3, travHoriz:[{pos:110}], regioes:[mkReg("vertical",10), mkReg("horizontal",5)] },
  { nome:"Três faixas", desc:"4,00 × 2,20 m · vert./horiz./vert.", largura:"4", altura:"2.2", folhas:"2", estA:50, estB:50, estE:3, travHoriz:[{pos:70},{pos:150}], regioes:[mkReg("vertical",10), mkReg("horizontal",8), mkReg("vertical",10)] },
  { nome:"Garagem 4 folhas", desc:"5,00 × 2,00 m · 4 folhas", largura:"5", altura:"2", folhas:"4", estA:50, estB:50, estE:3, travHoriz:[], regioes:[mkReg("vertical",12)] },
  { nome:"Sítio 3 fios", desc:"4,00 × 1,40 m · horizontal 25 cm", largura:"4", altura:"1.4", folhas:"2", estA:40, estB:40, estE:2, travHoriz:[], regioes:[mkReg("horizontal",25)] },
  { nome:"Vertical 8 cm", desc:"3,00 × 1,80 m · vão pequeno", largura:"3", altura:"1.8", folhas:"2", estA:50, estB:50, estE:3, travHoriz:[], regioes:[mkReg("vertical",8)] },
  { nome:"Social alto 1 folha", desc:"1,20 × 2,40 m · vertical", largura:"1.2", altura:"2.4", folhas:"1", estA:40, estB:40, estE:2, travHoriz:[], regioes:[mkReg("vertical",9)] },
  { nome:"Diagonal 30°", desc:"3,00 × 2,00 m · 30° a cada 10 cm", largura:"3", altura:"2", folhas:"2", estA:50, estB:50, estE:3, travHoriz:[], regioes:[mkReg("diagonal",10,30)] },
  { nome:"Diagonal 3 m", desc:"3,00 × 2,00 m · 45° a cada 12 cm", largura:"3", altura:"2", folhas:"2", estA:50, estB:50, estE:3, travHoriz:[], regioes:[mkReg("diagonal",12,45)] },
  { nome:"Horizontal + vertical", desc:"3,50 × 2,00 m · em cima horizontal", largura:"3.5", altura:"2", folhas:"2", estA:50, estB:50, estE:3, travHoriz:[{pos:90}], regioes:[mkReg("horizontal",8), mkReg("vertical",10)] },
  { nome:"Meia altura fechada", desc:"3,00 × 2,00 m · base horizontal 5 cm", largura:"3", altura:"2", folhas:"2", estA:50, estB:50, estE:3, travHoriz:[{pos:100}], regioes:[mkReg("vertical",10), mkReg("horizontal",5)] },
  { nome:"Garagem 6 m diagonal", desc:"6,00 × 2,00 m · 4 folhas", largura:"6", altura:"2", folhas:"4", estA:50, estB:50, estE:3, travHoriz:[], regioes:[mkReg("diagonal",12,45)] },
];
const MODELOS_PARAPEITO = [
  { nome:"Horizontal 5 fios", desc:"10 m × 1,10 m", comprimento:"10", altura:"1.1", oriPreenchi:"horizontal", espacamento:"12", qtdVertical:"3", postesEsp:"200" },
  { nome:"Vertical (balaústres)", desc:"10 m × 1,10 m · vão máx. 12 cm", comprimento:"10", altura:"1.1", oriPreenchi:"vertical", espacamento:"12", qtdVertical:"16", postesEsp:"200" },
  { nome:"Escada / sacada", desc:"3 m × 0,90 m · vão máx. 11 cm", comprimento:"3", altura:"0.9", oriPreenchi:"vertical", espacamento:"11", qtdVertical:"13", postesEsp:"150" },
  { nome:"Piscina / criança", desc:"6 m × 1,20 m · vão máx. 9 cm", comprimento:"6", altura:"1.2", oriPreenchi:"vertical", espacamento:"9", qtdVertical:"16", postesEsp:"150" },
  { nome:"Sacada pequena", desc:"2 m × 1,05 m · vão máx. 11 cm", comprimento:"2", altura:"1.05", oriPreenchi:"vertical", espacamento:"11", qtdVertical:"9", postesEsp:"100" },
  { nome:"Horizontal denso", desc:"8 m × 1,10 m · fios a cada 9 cm", comprimento:"8", altura:"1.1", oriPreenchi:"horizontal", espacamento:"9", qtdVertical:"3", postesEsp:"200" },
  { nome:"Mezanino", desc:"4 m × 1,10 m · horizontal", comprimento:"4", altura:"1.1", oriPreenchi:"horizontal", espacamento:"15", qtdVertical:"3", postesEsp:"200" },
  { nome:"Escada longa", desc:"5 m × 0,90 m · vão máx. 11 cm", comprimento:"5", altura:"0.9", oriPreenchi:"vertical", espacamento:"11", qtdVertical:"11", postesEsp:"125" },
];
const MODELOS_GRADE = [
  { nome:"Janela simples", desc:"1,20 × 1,00 m · vão 10 cm", largura:"1.2", altura:"1", espacamentoV:"10", nTravH:"0" },
  { nome:"Janela com travessa", desc:"1,50 × 1,20 m · 1 travessa", largura:"1.5", altura:"1.2", espacamentoV:"10", nTravH:"1" },
  { nome:"Grade de muro", desc:"2,50 × 2,00 m · 2 travessas", largura:"2.5", altura:"2", espacamentoV:"12", nTravH:"2" },
  { nome:"Janela pequena", desc:"0,80 × 0,80 m · vão 10 cm", largura:"0.8", altura:"0.8", espacamentoV:"10", nTravH:"0" },
  { nome:"Basculante", desc:"1,20 × 0,60 m · vão 8 cm", largura:"1.2", altura:"0.6", espacamentoV:"8", nTravH:"0" },
  { nome:"Janela alta", desc:"1,00 × 1,50 m · 2 travessas", largura:"1", altura:"1.5", espacamentoV:"10", nTravH:"2" },
  { nome:"Porta de grade", desc:"0,90 × 2,10 m · 3 travessas", largura:"0.9", altura:"2.1", espacamentoV:"10", nTravH:"3" },
  { nome:"Varanda", desc:"3,00 × 1,20 m · 1 travessa", largura:"3", altura:"1.2", espacamentoV:"11", nTravH:"1" },
];

function PortaoCalc() {
  const [form, setForm] = useState({
    largura:"", altura:"", folhas:"2",
    estA:50, estB:50, estE:3,
    incluiDiagonal:false,
    nTravVert:"0",
    travHoriz:[],
    regioes:[regiaoDefault(0)],
  });
  const [result, setResult] = useState(null);
  const [autoCalc, setAutoCalc] = useState(0);
  const [galeriaAberta, setGaleriaAberta] = useState(false);
  const drawRef = useRef(null);
  const formRef = useRef(null);
  const scrollPend = useRef(false);
  useEffect(() => {
    if (autoCalc > 0) { scrollPend.current = true; calcular(); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoCalc]);
  useEffect(() => {
    if (result && scrollPend.current) {
      scrollPend.current = false;
      setTimeout(() => { if (formRef.current) formRef.current.scrollIntoView({ behavior:"smooth", block:"start" }); }, 50);
    }
  }, [result]);
  const set = (k,v) => setForm(f => ({...f,[k]:v}));
  const setEst = (A,B,e) => setForm(f => ({...f, estA:A, estB:B, estE:e}));

  function aplicarModelo(m) {
    const ts = Date.now();
    setForm(f => ({
      ...f,
      largura:m.largura, altura:m.altura, folhas:m.folhas,
      estA:m.estA, estB:m.estB, estE:m.estE,
      incluiDiagonal:false, nTravVert:"0",
      travHoriz: m.travHoriz.map((t,i)=>({ id: ts+i, pos:String(t.pos) })),
      regioes: m.regioes.map((r,i)=>({ ...r, id: i===0 ? 0 : ts+i-1 })),
    }));
    setResult(null);
    setGaleriaAberta(false);
    setAutoCalc(n => n+1);
  }

  function addTravH() {
    setForm(f => {
      const newId = Date.now();
      const nTrav = f.travHoriz.length;
      const altAtual = (parseFloat(f.altura) || 2) * 100; // altura em m → cm
      // 1ª travessa a 75% da altura (150 cm numa altura de 2 m); as próximas ficam na metade do espaço restante abaixo da última
      const maxPos = Math.max(0, ...f.travHoriz.map(t => parseFloat(t.pos) || 0));
      const pos = Math.round(nTrav === 0 ? altAtual * 0.75 : (maxPos + altAtual) / 2);
      return {
        ...f,
        travHoriz: [...f.travHoriz, { id: newId, pos: String(pos) }],
        regioes: [...f.regioes, regiaoDefault(newId)],
      };
    });
    setResult(null);
  }

  function removeTravH(idx) {
    setForm(f => ({
      ...f,
      travHoriz: f.travHoriz.filter((_,i) => i !== idx),
      regioes: f.regioes.filter((_,i) => i !== idx + 1),
    }));
    setResult(null);
  }

  function setTravPos(idx, val) {
    setForm(f => ({
      ...f,
      travHoriz: f.travHoriz.map((t,i) => i === idx ? {...t, pos: val} : t),
    }));
  }

  function setRegiao(idx, key, val) {
    setForm(f => ({
      ...f,
      regioes: f.regioes.map((r,i) => i === idx ? {...r, [key]: val} : r),
    }));
    setResult(null);
  }

  function setRegiaoPre(idx, A, B, e) {
    setForm(f => ({
      ...f,
      regioes: f.regioes.map((r,i) => i === idx ? {...r, preA:A, preB:B, preE:e} : r),
    }));
  }

  function calcular() {
    const L = parseFloat(form.largura);
    const H = parseFloat(form.altura);
    const folhas = parseInt(form.folhas);
    if (!L||!H||L<=0||H<=0) return;

    const Lf = L / folhas;
    const espEst = Math.max(form.estA, form.estB) / 1000;
    const pEst   = calcPesoM(form.estA, form.estB, form.estE);
    const descEst = `Tubo ${Math.max(form.estA,form.estB)}×${Math.min(form.estA,form.estB)} e=${form.estE}mm`;
    const nTravV = parseInt(form.nTravVert) || 0;

    const travOrdenadas = [...form.travHoriz]
      .map(t => ({ ...t, posCm: parseFloat(t.pos) || 0 }))
      .filter(t => t.posCm > 0 && t.posCm < H * 100)
      .sort((a, b) => a.posCm - b.posCm);

    const nTravH = travOrdenadas.length;

    const compTravSupInf = Lf;
    const compMontante   = H - 2 * espEst;
    const compTravHoriz  = Lf - 2 * espEst;
    const compTravVert   = H - 2 * espEst;
    const diagComp       = form.incluiDiagonal ? Math.sqrt(Lf**2 + H**2) : 0;

    const pecas = [];

    pecas.push({ nome:"Travessa superior",  tipo:"estrutura", perfil:descEst, comp:compTravSupInf, qtd:folhas,      compTotal:folhas*compTravSupInf,       peso:folhas*compTravSupInf*pEst,       obs:`${(compTravSupInf*100).toFixed(1)}cm — por fora` });
    pecas.push({ nome:"Travessa inferior",  tipo:"estrutura", perfil:descEst, comp:compTravSupInf, qtd:folhas,      compTotal:folhas*compTravSupInf,       peso:folhas*compTravSupInf*pEst,       obs:`${(compTravSupInf*100).toFixed(1)}cm — por fora` });
    pecas.push({ nome:"Montante vertical",  tipo:"estrutura", perfil:descEst, comp:compMontante,   qtd:2*folhas,    compTotal:2*folhas*compMontante,       peso:2*folhas*compMontante*pEst,       obs:`H − 2×${(espEst*100).toFixed(1)}cm = ${(compMontante*100).toFixed(1)}cm` });
    if (nTravH > 0) pecas.push({ nome:"Travessa horizontal", tipo:"estrutura", perfil:descEst, comp:compTravHoriz, qtd:nTravH*folhas, compTotal:nTravH*folhas*compTravHoriz, peso:nTravH*folhas*compTravHoriz*pEst, obs:`Lf − 2×${(espEst*100).toFixed(1)}cm = ${(compTravHoriz*100).toFixed(1)}cm` });
    if (nTravV > 0) pecas.push({ nome:"Travessa vertical",   tipo:"estrutura", perfil:descEst, comp:compTravVert,  qtd:nTravV*folhas, compTotal:nTravV*folhas*compTravVert,  peso:nTravV*folhas*compTravVert*pEst,  obs:`H − 2×${(espEst*100).toFixed(1)}cm = ${(compTravVert*100).toFixed(1)}cm` });
    const temDiagFill = form.regioes.some(r => r.ori === "diagonal");
    if (form.incluiDiagonal && diagComp > 0 && !temDiagFill) pecas.push({ nome:"Diagonal", tipo:"diagonal", perfil:descEst, comp:diagComp, qtd:folhas, compTotal:folhas*diagComp, peso:folhas*diagComp*pEst });

    const limites = [0, ...travOrdenadas.map(t => t.posCm / 100), H];

    form.regioes.forEach((reg, ri) => {
      if (ri >= limites.length - 1) return;
      const yTop = limites[ri];
      const yBot = limites[ri + 1];
      const altBruta = yBot - yTop;

      const descontoTop = ri === 0 ? espEst : espEst / 2;
      const descontoBot = ri === limites.length - 2 ? espEst : espEst / 2;
      const altRegiao = altBruta - descontoTop - descontoBot;
      if (altRegiao <= 0) return;

      const esp = parseFloat(reg.esp) / 100;
      const pPre = calcPesoM(reg.preA, reg.preB, reg.preE);
      const descPre = `Tubo ${reg.preA}×${reg.preB} e=${reg.preE}mm`;
      const largInterna = Lf - 2 * espEst;
      const nColunas = nTravV + 1;

      if (reg.ori === "horizontal") {
        const nBarras = Math.max(0, Math.ceil(altBruta / esp) - 1);
        if (nBarras > 0) {
          const compPre = nTravV > 0 ? (largInterna - nTravV*espEst) / nColunas : largInterna;
          const qtd = nBarras * folhas * nColunas;
          pecas.push({ nome:`Barra horizontal R${ri+1}`, tipo:"preenchimento", perfil:descPre, comp:compPre, qtd, compTotal:qtd*compPre, peso:qtd*compPre*pPre, obs:`R${ri+1}: ${nBarras} barras` });
        }
      } else if (reg.ori === "diagonal") {
        const ang = Math.max(10, Math.min(80, parseFloat(reg.angulo) || 45)) * Math.PI / 180;
        const angGraus = Math.round(parseFloat(reg.angulo) || 45);
        const tanAng = Math.tan(ang);
        const Hreg = altRegiao;

        const espPasso = esp / tanAng;
        const subidaMax = Hreg / tanAng;
        const EPS = 1e-6;

        // Mesma função de clip do desenho: intersecção da reta que sobe da base
        // (x=dxBase, y=0) até o topo ideal (x=dxBase-subidaMax, y=Hreg), com o
        // retângulo [0,largInterna] x [0,Hreg]. Direção sempre a mesma (entra à
        // esquerda, decresce à direita) — sem conceito de espelho.
        function clipLine(dxBase) {
          let tMin = 0, tMax = 1;
          const tForX0 = dxBase / subidaMax;
          const tForXL = (dxBase - largInterna) / subidaMax;
          tMax = Math.min(tMax, tForX0);
          tMin = Math.max(tMin, tForXL);
          if (tMin >= tMax || tMax < 0 || tMin > 1) return null;
          const x1 = dxBase - tMin*subidaMax, y1 = Hreg*(1-tMin);
          const x2 = dxBase - tMax*subidaMax, y2 = Hreg*(1-tMax);
          const comp = Math.sqrt((x2-x1)**2 + (y2-y1)**2);
          return { comp };
        }

        const dxBaseMax = largInterna + subidaMax;
        const nBarrasGeradas = Math.ceil((dxBaseMax - EPS) / espPasso) + 2;
        const barras = []; // { comp }

        for (let i = 0; i < nBarrasGeradas; i++) {
          const dxBase = i * espPasso;
          const line = clipLine(dxBase);
          if (line && line.comp > EPS) barras.push(line.comp);
        }

        // Agrupa barras por comprimento
        const grupos = new Map();
        barras.forEach((comp) => {
          const compM = parseFloat(comp.toFixed(4));
          const qtdTotal = folhas; // 1 barra por folha (sem duplicação de espelho)
          const key = compM.toFixed(4);
          if (grupos.has(key)) {
            const g = grupos.get(key);
            g.qtd += qtdTotal;
            g.compTotal += qtdTotal * compM;
            g.peso += qtdTotal * compM * pPre;
          } else {
            grupos.set(key, {
              compM,
              qtd: qtdTotal,
              compTotal: qtdTotal * compM,
              peso: qtdTotal * compM * pPre,
            });
          }
        });

        // Ordena por comprimento crescente e insere na lista
        let diagIdx = 1;
        [...grupos.values()]
          .sort((a, b) => a.compM - b.compM)
          .forEach(g => {
            pecas.push({
              nome: `Diag R${ri+1} #${diagIdx++}`,
              tipo: "preenchimento",
              perfil: descPre,
              comp: g.compM,
              qtd: g.qtd,
              compTotal: g.compTotal,
              peso: g.peso,
              obs: `${angGraus}°`
            });
          });
      } else {
        const nBarras = Math.max(0, Math.ceil(largInterna / esp) - 1);
        if (nBarras > 0) {
          const qtd = nBarras * folhas;
          pecas.push({ nome:`Barra vertical R${ri+1}`, tipo:"preenchimento", perfil:descPre, comp:altRegiao, qtd, compTotal:qtd*altRegiao, peso:qtd*altRegiao*pPre, obs:`R${ri+1}: ${nBarras} barras × ${(altRegiao*100).toFixed(1)}cm` });
        }
      }
    });

    const pesoTotal = pecas.reduce((s,p) => s+p.peso, 0);
    const mTotal = pecas.reduce((s,p) => s+p.compTotal, 0);

    setResult({ pecas, pesoTotal:pesoTotal.toFixed(1), mTotal:mTotal.toFixed(2), L, H, folhas, nMeio:nTravH, nTravV, travOrdenadas, regioes:form.regioes, descEst });
    registrarUso("portao", { largura:form.largura, altura:form.altura, folhas:form.folhas, travessas:form.travHoriz.length,
      subdivisoes:form.regioes.map(r => `${r.ori}/${r.esp}cm${r.ori==="diagonal" ? "/"+r.angulo+"°" : ""}`).join(" | "), pesoKg:pesoTotal.toFixed(1) });
  }

  const altNum = parseFloat(form.altura) || 0;

  if (galeriaAberta) {
    return <ModelosPagina tipo="portao" modelos={MODELOS_PORTAO} onEscolher={aplicarModelo} onVoltar={() => { setGaleriaAberta(false); window.scrollTo(0, 0); }} />;
  }

  return (
    <div className="content" style={{padding:0}}>
      <ModelosGaleria tipo="portao" modelos={MODELOS_PORTAO} onEscolher={aplicarModelo} limite={5} onMais={() => { setGaleriaAberta(true); window.scrollTo(0, 0); }} />
      {autoCalc > 0 && <div className="alert" style={{marginBottom:12,borderColor:"var(--accent)"}}>✔ Formulário preenchido com o modelo. Ajuste o que quiser e clique em CALCULAR para atualizar o desenho (o resultado já está abaixo).</div>}
      <div ref={formRef} style={{scrollMarginTop:190}} />
      <div className="grid-2">
        <div className="card">
          <div className="card-header">⚙ Dimensões</div>
          <div className="card-body">
            <div className="field"><label>Largura total <span className="unit">(m)</span></label><input type="number" min="0.5" step="0.1" value={form.largura} onChange={e=>set("largura",e.target.value)} placeholder="Ex: 4.00" /></div>
            <div className="field"><label>Altura <span className="unit">(m)</span></label><input type="number" min="0.5" step="0.1" value={form.altura} onChange={e=>set("altura",e.target.value)} placeholder="Ex: 2.00" /></div>
            <div className="field"><label>Nº de folhas</label><select value={form.folhas} onChange={e=>set("folhas",e.target.value)}><option value="1">1 folha</option><option value="2">2 folhas</option><option value="4">4 folhas</option></select></div>
          </div>
        </div>
        <div className="card">
          <div className="card-header">🔩 Perfil Estrutural</div>
          <div className="card-body">
            <PerfilEstSelector A={form.estA} B={form.estB} e={form.estE} onChange={setEst} label="Perfil estrutural" />
          </div>
        </div>
      </div>

      {/* ── PARTE INTERNA ── */}
      <div className="card">
        <div className="card-header">
          <span>PARTE INTERNA</span>
          <button onClick={addTravH} className="btn-add">+ Travessa</button>
        </div>
        <div style={{padding:"16px 18px",display:"flex",flexDirection:"column",gap:0}}>

          {form.regioes.map((reg, ri) => {
              const limites = [0, ...form.travHoriz.map(t=>parseFloat(t.pos)||0).sort((a,b)=>a-b), altNum*100];
              const altRegiao = altNum > 0 ? (limites[ri+1] - limites[ri]).toFixed(0) : null;
              const temSubdivisao = form.travHoriz.length > 0;
              const travAcima = ri > 0 ? form.travHoriz[ri-1] : null;
              return (
                <div key={reg.id} style={{marginBottom: temSubdivisao ? 16 : 0}}>
                  <div style={{
                    background:"var(--bg3)",
                    border:"1px solid var(--border)",
                    borderRadius: 8,
                    overflow:"hidden",
                    boxShadow: temSubdivisao ? "0 2px 8px rgba(0,0,0,0.18)" : "none",
                  }}>
                    {/* Cabeçalho da subdivisão */}
                    {temSubdivisao && (
                      <div style={{
                        display:"flex", alignItems:"center", justifyContent:"space-between",
                        padding:"9px 16px",
                        borderBottom:"1px solid var(--border)",
                        background: ri % 2 === 0
                          ? "linear-gradient(90deg,rgba(74,222,128,0.10),rgba(74,222,128,0.04))"
                          : "linear-gradient(90deg,rgba(96,165,250,0.10),rgba(96,165,250,0.04))",
                      }}>
                        <div style={{display:"flex",alignItems:"center",gap:10}}>
                          <div style={{
                            width:22, height:22, borderRadius:"50%",
                            background: ri % 2 === 0 ? "var(--green)" : "var(--blue)",
                            display:"flex", alignItems:"center", justifyContent:"center",
                            fontFamily:"'Barlow Condensed',sans-serif",
                            fontSize:12, fontWeight:700, color:"#111", flexShrink:0,
                          }}>{ri+1}</div>
                          <span style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:14,fontWeight:700,
                            color: ri % 2 === 0 ? "var(--green)" : "var(--blue)",
                            letterSpacing:1.5, textTransform:"uppercase"}}>
                            Subdivisão {ri+1}
                          </span>
                        </div>
                        {altRegiao && (
                          <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:11,
                            color:"var(--accent)",fontWeight:700}}>
                            {altRegiao} cm
                          </span>
                        )}
                      </div>
                    )}

                    {/* Travessa que separa esta subdivisão da anterior — fica aqui dentro */}
                    {temSubdivisao && ri > 0 && travAcima && (
                      <div style={{
                        display:"flex", alignItems:"center", gap:10,
                        padding:"8px 16px",
                        background:"rgba(34,211,238,0.06)",
                        borderBottom:"1px solid rgba(34,211,238,0.2)",
                      }}>
                        <div style={{width:8,height:8,borderRadius:"50%",background:"var(--cyan)",flexShrink:0}} />
                        <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:9,color:"var(--cyan)",
                          fontWeight:700,letterSpacing:1.5,textTransform:"uppercase",whiteSpace:"nowrap"}}>
                          Travessa {ri}
                        </span>
                        <div style={{display:"flex",alignItems:"center",gap:6,flex:1}}>
                          <TravessaPosInput
                            value={travAcima.pos || ""}
                            max={altNum*100-1}
                            onChange={val => setTravPos(ri-1, val)}
                          />
                          <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,
                            color:"var(--text3)",whiteSpace:"nowrap"}}>cm do topo</span>
                        </div>
                        <button onClick={()=>removeTravH(ri-1)} className="btn-remove" title="Remover">✕</button>
                      </div>
                    )}

                    {/* Campos da subdivisão */}
                    <div style={{padding:"14px 16px",display:"flex",flexDirection:"column",gap:10}}>
                      <div className="grid-2" style={{gap:10}}>
                        <div className="field">
                          <label>Orientação</label>
                          <select value={reg.ori} onChange={ev=>setRegiao(ri,"ori",ev.target.value)}>
                            <option value="vertical">↕ Vertical</option>
                            <option value="horizontal">↔ Horizontal</option>
                            <option value="diagonal">╱ Diagonal</option>
                          </select>
                        </div>
                        {reg.ori === "diagonal" ? (
                          <div className="field">
                            <label>Ângulo <span className="unit">(graus)</span></label>
                            <select value={reg.angulo||"45"} onChange={ev=>setRegiao(ri,"angulo",ev.target.value)}>
                              {[30,35,40,45,50,55,60].map(a=><option key={a} value={a}>{a}°</option>)}
                            </select>
                          </div>
                        ) : (
                          <div className="field">
                            <label>Espaçamento <span className="unit">(cm)</span></label>
                            <RegiaoEspInput value={reg.esp} onChange={val=>setRegiao(ri,"esp",val)} />
                          </div>
                        )}
                      </div>
                      {reg.ori === "diagonal" && (
                        <div style={{display:"flex",flexDirection:"column",gap:10}}>
                          <div className="field">
                            <label>Espaçamento entre barras <span className="unit">(cm)</span></label>
                            <RegiaoEspInput value={reg.esp} onChange={val=>setRegiao(ri,"esp",val)} />
                          </div>
                          <div className="checkbox-row">
                            <input type="checkbox" id={`inv-${ri}`} checked={reg.inverter||false} onChange={ev=>setRegiao(ri,"inverter",ev.target.checked)} style={{width:"auto"}} />
                            <label htmlFor={`inv-${ri}`}>Inverter direção das barras</label>
                          </div>
                        </div>
                      )}
                      <PerfilEstSelector A={reg.preA} B={reg.preB} e={reg.preE} onChange={(A,B,esp)=>setRegiaoPre(ri,A,B,esp)} label="Perfil" />
                    </div>
                  </div>
                </div>
              );
            })}

            {form.travHoriz.length > 0 && (
              <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:9,color:"var(--text3)",letterSpacing:1,marginTop:2,textTransform:"uppercase"}}>
                Base{altNum > 0 ? ` — ${(altNum*100).toFixed(0)} cm` : ""}
              </div>
            )}
        </div>
      </div>

      <div style={{display:"flex",gap:10}}>
        <button className="btn-calc" onClick={calcular}>CALCULAR PORTÃO</button>
        <button className="btn-reset" onClick={()=>{setForm(f=>({...f,largura:"",altura:"",travHoriz:[],regioes:[regiaoDefault(0)]}));setResult(null);}}>LIMPAR</button>
      </div>

      <div ref={drawRef} style={{scrollMarginTop:8}} />
      {result && (<AreaPDF titulo={`Portão ${form.largura}x${form.altura}m`}>
        <DesenhoPortao L={result.L} H={result.H} folhas={result.folhas}
          nBarrasH={0} nBarrasV={0}
          nMeio={result.nMeio} nTravV={result.nTravV}
          travPosRatio={result.travOrdenadas.map(t => t.posCm / (result.H*100))}
          regioes={result.regioes}
          oriPreenchi="vertical"
          incluiDiagonal={form.incluiDiagonal}
          pecas={result.pecas}
          perfilEst={`${form.estA}x${form.estB}x${form.estE}`}
          perfilPre={`${form.estA}x${form.estB}x${form.estE}`} />
        <ListaCorte pecas={result.pecas} perfilEst={`${form.estA}x${form.estB}x${form.estE}`} perfilPre={`${form.estA}x${form.estB}x${form.estE}`} />
        <div className="results-card">
          <div className="results-header">✔ Resumo</div>
          <div className="results-body">
            <div className="result-row"><span className="result-label">Total de material</span><span className="result-value">{result.mTotal} m</span></div>
            <div className="result-row"><span className="result-label">Peso total estimado</span><span className="result-value big">{result.pesoTotal} kg</span></div>
          </div>
        </div>
        <Orcamento pesoKg={result.pesoTotal} />
      </AreaPDF>)}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// PARAPEITO
// ══════════════════════════════════════════════════════════════════════════════
/* Cotas de espaçamento entre barras (azul), mesmo estilo do portão */
function CotaEspV({ x, y1, y2, label }) {
  const my = (y1+y2)/2;
  return (
    <g>
      <line x1={x-4} y1={y1} x2={x+4} y2={y1} stroke="#6060ff" strokeWidth="0.8" />
      <line x1={x-4} y1={y2} x2={x+4} y2={y2} stroke="#6060ff" strokeWidth="0.8" />
      <line x1={x} y1={y1} x2={x} y2={y2} stroke="#6060ff" strokeWidth="1" markerStart="url(#arrSpTRev)" markerEnd="url(#arrSpT)" />
      <rect x={x+5} y={my-6} width={34} height={12} fill="#f5f5f0" rx="2" />
      <text x={x+22} y={my} textAnchor="middle" dominantBaseline="central" fill="#6060ff" fontSize="8" fontFamily="monospace" fontWeight="bold">{label}</text>
    </g>
  );
}
function CotaEspH({ y, x1, x2, label }) {
  const mx = (x1+x2)/2;
  return (
    <g>
      <line x1={x1} y1={y-4} x2={x1} y2={y+4} stroke="#6060ff" strokeWidth="0.8" />
      <line x1={x2} y1={y-4} x2={x2} y2={y+4} stroke="#6060ff" strokeWidth="0.8" />
      <line x1={x1} y1={y} x2={x2} y2={y} stroke="#6060ff" strokeWidth="1" markerStart="url(#arrSpTRev)" markerEnd="url(#arrSpT)" />
      <rect x={mx-17} y={y+5} width={34} height={12} fill="#f5f5f0" rx="2" />
      <text x={mx} y={y+11} textAnchor="middle" dominantBaseline="central" fill="#6060ff" fontSize="8" fontFamily="monospace" fontWeight="bold">{label}</text>
    </g>
  );
}

function DesenhoParapeito({ L, H, nPostes, nElementos, oriPreenchi, perfilEst, perfilPre, pecas }) {
  const nums = numerosPecas(pecas || []);
  const maxW = 660; const maxDrawH = 340;
  const padL = 14; const padR = 90; const padT = 14; const padB = 52;
  const availW = maxW - padL - padR;
  const availH = maxDrawH - padT - padB;
  const scale  = Math.min(availW / L, availH / H);
  const dw = L * scale; const dh = H * scale;
  const W  = dw + padL + padR; const SH = dh + padT + padB;
  const ox = padL; const oy = padT;

  const postesX = [];
  for (let i=0;i<nPostes;i++) postesX.push(ox + (i/(nPostes-1||1))*dw);

  const elsY = [];
  if (oriPreenchi === "horizontal") { for(let i=1;i<=nElementos;i++) elsY.push(oy+(i/(nElementos+1))*dh); }

  return (
    <div className="drawing-box">
      <div className="drawing-header">📐 VISTA FRONTAL — PARAPEITO</div>
      <svg viewBox={`0 0 ${W} ${SH}`} className="drawing-svg">
        <Defs />
        <rect width={W} height={SH} fill="#f5f5f0" />
        <line x1={ox} y1={oy} x2={ox+dw} y2={oy} stroke="#4a9eff" strokeWidth="3" />
        <line x1={ox} y1={oy+dh} x2={ox+dw} y2={oy+dh} stroke="#4a9eff" strokeWidth="3" />
        {postesX.map((px,i)=><rect key={i} x={px-3} y={oy} width={6} height={dh} fill="#4a9eff" opacity="0.9" />)}
        {oriPreenchi === "horizontal" && elsY.map((ey,i)=>(
          <line key={i} x1={ox} y1={ey} x2={ox+dw} y2={ey} stroke="#6fcf6f" strokeWidth="1.5" />
        ))}
        {oriPreenchi === "vertical" && nPostes > 1 && postesX.slice(0,-1).map((px1, vi) => {
          const px2 = postesX[vi+1];
          const vaoW = px2 - px1;
          return [...Array(nElementos)].map((_,bi) => {
            const bx = px1 + ((bi+1)/(nElementos+1)) * vaoW;
            return <line key={`${vi}-${bi}`} x1={bx} y1={oy+3} x2={bx} y2={oy+dh-3} stroke="#6fcf6f" strokeWidth="1.5" />;
          });
        })}
        {(() => {
          const B = [];
          const add = (nome, x, y) => { if (nums[nome]) B.push(<BadgeNum key={nome} x={x} y={y} n={nums[nome]} />); };
          const vao = nPostes > 1 ? postesX[1] - postesX[0] : dw;
          add("Poste vertical", postesX[0], oy + dh*0.3);
          add("Travessa superior", ox + dw*0.25, oy);
          add("Travessa inferior", ox + dw*0.25, oy + dh);
          if (oriPreenchi === "horizontal" && elsY.length > 0) add("Barra horizontal", postesX[0] + vao*0.3, elsY[Math.floor((elsY.length-1)/2)]);
          if (oriPreenchi === "vertical" && nElementos > 0) add("Barra vertical", postesX[0] + ((Math.floor((nElementos-1)/2)+1)/(nElementos+1))*vao, oy + dh*0.25);
          return B;
        })()}
        {oriPreenchi === "horizontal" && elsY.length > 0 && (() => {
          const ya = elsY.length > 1 ? elsY[0] : oy, yb = elsY.length > 1 ? elsY[1] : elsY[0];
          return <CotaEspV x={ox+dw*0.5} y1={ya} y2={yb} label={`${((yb-ya)/scale*100).toFixed(1)}cm`} />;
        })()}
        {oriPreenchi === "vertical" && nPostes > 1 && nElementos > 0 && (() => {
          const vaoW = postesX[1] - postesX[0];
          const xa = nElementos > 1 ? postesX[0] + vaoW/(nElementos+1) : postesX[0];
          const xb = nElementos > 1 ? postesX[0] + 2*vaoW/(nElementos+1) : postesX[0] + vaoW/2;
          return <CotaEspH y={oy+dh*0.5} x1={xa} x2={xb} label={`${((xb-xa)/scale*100).toFixed(1)}cm`} />;
        })()}
        <Cota x1={ox} y1={oy+dh} x2={ox+dw} y2={oy+dh} label={`${L.toFixed(2)} m`} offset={20} orient="h" />
        <Cota x1={ox} y1={oy} x2={ox+dw} y2={oy+dh} label={`${H.toFixed(2)} m`} offset={20} orient="v" />
        {nPostes>1 && <Cota x1={postesX[0]} y1={oy+dh} x2={postesX[1]} y2={oy+dh} label={`${(L/(nPostes-1)).toFixed(2)} m`} offset={38} orient="h" />}
      </svg>
      <div className="legend-box">
        <div className="legend-item"><div className="legend-swatch" style={{background:"#4a9eff"}} />Postes e travessas</div>
        <div className="legend-item"><div className="legend-swatch" style={{background:"#6fcf6f"}} />Preenchimento {oriPreenchi}</div>
        <div className="legend-item" style={{color:"#c0392b"}}>● Nº vermelho = item da lista de corte</div>
      </div>
    </div>
  );
}

function ParapeitoCalc() {
  const [form, setForm] = useState({
    comprimento:"", altura:"",
    estA:50, estB:50, estE:3,
    preA:30, preB:30, preE:2,
    oriPreenchi:"horizontal", espacamento:"12",
    qtdVertical:"3",
    postesEsp:"200",
  });
  const [result, setResult] = useState(null);
  const [autoCalc, setAutoCalc] = useState(0);
  const [galeriaAberta, setGaleriaAberta] = useState(false);
  const drawRef = useRef(null);
  const formRef = useRef(null);
  const scrollPend = useRef(false);
  useEffect(() => {
    if (autoCalc > 0) { scrollPend.current = true; calcular(); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoCalc]);
  useEffect(() => {
    if (result && scrollPend.current) {
      scrollPend.current = false;
      setTimeout(() => { if (formRef.current) formRef.current.scrollIntoView({ behavior:"smooth", block:"start" }); }, 50);
    }
  }, [result]);
  const set = (k,v) => setForm(f=>({...f,[k]:v}));
  const setEst = (A,B,e) => setForm(f=>({...f, estA:A, estB:B, estE:e}));
  const setPre = (A,B,e) => setForm(f=>({...f, preA:A, preB:B, preE:e}));

  function calcular() {
    const L = parseFloat(form.comprimento); const H = parseFloat(form.altura);
    if (!L||!H||L<=0||H<=0) return;
    const espPoste = parseFloat(form.postesEsp)/100;
    const nPostes  = Math.ceil(L/espPoste)+1;
    const esp      = parseFloat(form.espacamento)/100;
    const espEst   = Math.max(form.estA, form.estB)/1000;
    const pEst     = calcPesoM(form.estA, form.estB, form.estE);
    const descEst  = `Tubo ${Math.max(form.estA,form.estB)}×${Math.min(form.estA,form.estB)} e=${form.estE}mm`;
    const pPre     = calcPesoM(form.preA, form.preB, form.preE);
    const descPre  = `Tubo ${Math.max(form.preA,form.preB)}×${Math.min(form.preA,form.preB)} e=${form.preE}mm`;

    const vao        = L/(nPostes-1||1);
    const compPoste  = H - 2*espEst;
    const compTravessa = L;
    const largVao    = vao - 2*espEst;
    const compPreH   = largVao;
    const altInterna = H - 2*espEst;
    const compPreV   = altInterna;

    let nEl=0;
    if (form.oriPreenchi==="horizontal") {
      nEl = Math.max(0, Math.ceil(H/esp) - 1);
    } else {
      nEl = parseInt(form.qtdVertical) || 0;
    }

    const pecas=[];
    pecas.push({nome:"Poste vertical",    tipo:"estrutura",    perfil:descEst, comp:compPoste,    qtd:nPostes, compTotal:nPostes*compPoste,  peso:nPostes*compPoste*pEst,  obs:`H − 2×${(espEst*100).toFixed(1)}cm = ${(compPoste*100).toFixed(1)}cm`});
    pecas.push({nome:"Travessa superior", tipo:"estrutura",    perfil:descEst, comp:compTravessa, qtd:1,       compTotal:compTravessa,        peso:compTravessa*pEst,       obs:`${(compTravessa*100).toFixed(1)}cm — por fora`});
    pecas.push({nome:"Travessa inferior", tipo:"estrutura",    perfil:descEst, comp:compTravessa, qtd:1,       compTotal:compTravessa,        peso:compTravessa*pEst,       obs:`${(compTravessa*100).toFixed(1)}cm — por fora`});
    if(nEl>0) {
      if(form.oriPreenchi==="horizontal") {
        const qtd = nEl*(nPostes-1);
        pecas.push({nome:"Barra horizontal",tipo:"preenchimento",perfil:descPre,comp:compPreH,qtd,compTotal:qtd*compPreH,peso:qtd*compPreH*pPre,obs:`vão − postes = ${(compPreH*100).toFixed(1)}cm`});
      } else {
        const qtd = nEl*(nPostes-1);
        const espReal = largVao / (nEl+1);
        pecas.push({nome:"Barra vertical",tipo:"preenchimento",perfil:descPre,comp:compPreV,qtd,compTotal:qtd*compPreV,peso:qtd*compPreV*pPre,obs:`${nEl}/vão, espaç. ${(espReal*100).toFixed(1)}cm`});
      }
    }

    const pesoTotal=pecas.reduce((s,p)=>s+p.peso,0);
    const mTotal=pecas.reduce((s,p)=>s+p.compTotal,0);
    setResult({pecas,pesoTotal:pesoTotal.toFixed(1),mTotal:mTotal.toFixed(2),L,H,nPostes,nEl,descEst,descPre});
    registrarUso("parapeito", { comprimento:form.comprimento, altura:form.altura, preenchimento:form.oriPreenchi, espacamento:form.espacamento, pesoKg:pesoTotal.toFixed(1) });
  }

  function aplicarModelo(m) {
    setForm(f => ({ ...f, ...m }));
    setResult(null);
    setGaleriaAberta(false);
    setAutoCalc(n => n + 1);
  }
  if (galeriaAberta) {
    return <ModelosPagina tipo="parapeito" modelos={MODELOS_PARAPEITO} onEscolher={aplicarModelo} onVoltar={() => { setGaleriaAberta(false); window.scrollTo(0, 0); }} />;
  }

  return (
    <div className="content" style={{padding:0}}>
      <ModelosGaleria tipo="parapeito" modelos={MODELOS_PARAPEITO} onEscolher={aplicarModelo} limite={5} onMais={() => { setGaleriaAberta(true); window.scrollTo(0, 0); }} />
      {autoCalc > 0 && <div className="alert" style={{marginBottom:12,borderColor:"var(--accent)"}}>✔ Formulário preenchido com o modelo. Ajuste o que quiser e clique em CALCULAR para atualizar o desenho (o resultado já está abaixo).</div>}
      <div ref={formRef} style={{scrollMarginTop:190}} />
      <div className="grid-2">
        <div className="card">
          <div className="card-header">⚙ Dimensões</div>
          <div className="card-body">
            <div className="field"><label>Comprimento <span className="unit">(m)</span></label><input type="number" min="0.5" step="0.1" value={form.comprimento} onChange={e=>set("comprimento",e.target.value)} placeholder="Ex: 10.00" /></div>
            <div className="field"><label>Altura <span className="unit">(m)</span></label><input type="number" min="0.8" step="0.05" value={form.altura} onChange={e=>set("altura",e.target.value)} placeholder="Ex: 1.10" /></div>
            <div className="field"><label>Espaçamento entre postes <span className="unit">(cm)</span></label><input type="number" min="50" max="300" step="10" value={form.postesEsp} onChange={e=>set("postesEsp",e.target.value)} /></div>
          </div>
        </div>
        <div className="card">
          <div className="card-header">🔩 Perfis</div>
          <div className="card-body">
            <PerfilEstSelector A={form.estA} B={form.estB} e={form.estE} onChange={setEst} label="Perfil estrutural (postes/travessas)" />
            <PerfilEstSelector A={form.preA} B={form.preB} e={form.preE} onChange={setPre} label="Perfil de preenchimento" />
            <div className="field"><label>Orientação do preenchimento</label><select value={form.oriPreenchi} onChange={e=>{set("oriPreenchi",e.target.value);setResult(null);}}><option value="horizontal">Horizontal</option><option value="vertical">Vertical</option></select></div>
            {form.oriPreenchi === "horizontal"
              ? <div className="field"><label>Espaçamento <span className="unit">(cm)</span></label><input type="number" min="3" max="50" step="1" value={form.espacamento} onChange={e=>set("espacamento",e.target.value)} /></div>
              : <div className="field"><label>Barras verticais por vão</label><select value={form.qtdVertical} onChange={e=>set("qtdVertical",e.target.value)}>{[...Array(20)].map((_,i)=><option key={i+1} value={i+1}>{i+1} barra{i>0?"s":""} por vão</option>)}</select></div>
            }
          </div>
        </div>
      </div>
      <div style={{display:"flex",gap:10}}>
        <button className="btn-calc" onClick={calcular}>CALCULAR PARAPEITO</button>
        <button className="btn-reset" onClick={()=>{setForm(f=>({...f,comprimento:"",altura:""}));setResult(null);}}>LIMPAR</button>
      </div>
      <div ref={drawRef} style={{scrollMarginTop:8}} />
      {result && (<AreaPDF titulo={`Parapeito ${form.comprimento}x${form.altura}m`}>
        <DesenhoParapeito pecas={result.pecas} L={result.L} H={result.H} nPostes={result.nPostes} nElementos={result.nEl} oriPreenchi={form.oriPreenchi} perfilEst={`${form.estA}x${form.estB}x${form.estE}`} perfilPre={`${form.preA}x${form.preB}x${form.preE}`} />
        <ListaCorte pecas={result.pecas} perfilEst={`${form.estA}x${form.estB}x${form.estE}`} perfilPre={`${form.preA}x${form.preB}x${form.preE}`} />
        <div className="results-card">
          <div className="results-header">✔ Resumo</div>
          <div className="results-body">
            <div className="result-row"><span className="result-label">Total de material</span><span className="result-value">{result.mTotal} m</span></div>
            <div className="result-row"><span className="result-label">Peso total estimado</span><span className="result-value big">{result.pesoTotal} kg</span></div>
            {parseFloat(form.altura)<1.05 && <div className="alert">⚠ Altura abaixo de 1,05m. NBR 9050 exige mínimo de 1,05m em locais públicos.</div>}
          </div>
        </div>
        <Orcamento pesoKg={result.pesoTotal} />
      </AreaPDF>)}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// GRADE
// ══════════════════════════════════════════════════════════════════════════════
function DesenhoGrade({ L, H, nV, nH, descMoldura, descBarra, pecas }) {
  const nums = numerosPecas(pecas || []);
  const maxSize = 460;
  const padL = 14; const padR = 90; const padT = 14; const padB = 52;
  const availW = maxSize - padL - padR;
  const availH = maxSize - padT - padB;
  const scale  = Math.min(availW / L, availH / H);
  const dw = L * scale; const dh = H * scale;
  const W  = dw + padL + padR; const SH = dh + padT + padB;
  const ox = padL; const oy = padT;

  const barrasV=[]; for(let i=1;i<=Math.min(nV,30);i++) barrasV.push(ox+(i/(nV+1))*dw);
  const barrasH=[]; for(let i=1;i<=Math.min(nH,25);i++) barrasH.push(oy+(i/(nH+1))*dh);

  const corLateral = PECA_CORES["Moldura lateral"].cor;
  const corTopBot  = PECA_CORES["Moldura superior"].cor;
  const corBarraV  = PECA_CORES["Barra vertical"].cor;
  const corTravH   = PECA_CORES["Travessa horizontal"].cor;

  return (
    <div className="drawing-box">
      <div className="drawing-header">📐 VISTA FRONTAL — GRADE</div>
      <svg viewBox={`0 0 ${W} ${SH}`} style={{display:"block",width:"100%",maxWidth:`${W}px`,height:"auto"}} preserveAspectRatio="xMidYMid meet">
        <Defs />
        <rect width={W} height={SH} fill="#f5f5f0" />
        {barrasV.map((bx,i)=><line key={i} x1={bx} y1={oy+4} x2={bx} y2={oy+dh-4} stroke={corBarraV} strokeWidth="2" />)}
        {barrasH.map((by,i)=><line key={i} x1={ox+4} y1={by} x2={ox+dw-4} y2={by} stroke={corTravH} strokeWidth="1.5" />)}
        <line x1={ox} y1={oy} x2={ox} y2={oy+dh} stroke={corLateral} strokeWidth="5" />
        <line x1={ox+dw} y1={oy} x2={ox+dw} y2={oy+dh} stroke={corLateral} strokeWidth="5" />
        <line x1={ox} y1={oy} x2={ox+dw} y2={oy} stroke={corTopBot} strokeWidth="5" />
        <line x1={ox} y1={oy+dh} x2={ox+dw} y2={oy+dh} stroke={corTopBot} strokeWidth="5" />
        {(() => {
          const B = [];
          const add = (nome, x, y) => { if (nums[nome]) B.push(<BadgeNum key={nome} x={x} y={y} n={nums[nome]} />); };
          add("Moldura lateral", ox, oy + dh*0.3);
          add("Moldura superior", ox + dw*0.3, oy);
          add("Moldura inferior", ox + dw*0.3, oy + dh);
          if (barrasV.length) add("Barra vertical", barrasV[Math.floor((barrasV.length-1)/2)], oy + dh*0.25);
          if (barrasH.length) add("Travessa horizontal", ox + dw*0.7, barrasH[0]);
          return B;
        })()}
        {barrasV.length > 0 && (() => {
          const xa = barrasV.length > 1 ? barrasV[0] : ox, xb = barrasV.length > 1 ? barrasV[1] : barrasV[0];
          return <CotaEspH y={oy+dh*0.5} x1={xa} x2={xb} label={`${((xb-xa)/scale*100).toFixed(1)}cm`} />;
        })()}
        {barrasH.length > 0 && (() => {
          const ya = barrasH.length > 1 ? barrasH[0] : oy, yb = barrasH.length > 1 ? barrasH[1] : barrasH[0];
          return <CotaEspV x={ox+dw*0.25} y1={ya} y2={yb} label={`${((yb-ya)/scale*100).toFixed(1)}cm`} />;
        })()}
        <Cota x1={ox} y1={oy+dh} x2={ox+dw} y2={oy+dh} label={`${L.toFixed(2)} m`} offset={20} orient="h" />
        <Cota x1={ox} y1={oy} x2={ox+dw} y2={oy+dh} label={`${H.toFixed(2)} m`} offset={20} orient="v" />
      </svg>
      <div className="legend-box">
        <div className="legend-item"><div className="legend-swatch" style={{background:corLateral}} />Lateral — {descMoldura}</div>
        <div className="legend-item"><div className="legend-swatch" style={{background:corTopBot}} />Sup/Inf — {descMoldura}</div>
        {nV>0 && <div className="legend-item"><div className="legend-swatch" style={{background:corBarraV}} />Barra vertical — {descBarra}</div>}
        {nH>0 && <div className="legend-item"><div className="legend-swatch" style={{background:corTravH}} />Travessa horizontal — {descBarra}</div>}
        <div className="legend-item" style={{color:"#c0392b"}}>● Nº vermelho = item da lista de corte</div>
      </div>
    </div>
  );
}

function GradeCalc() {
  const [form, setForm] = useState({
    largura:"", altura:"",
    molTipo:"tubo", molA:40, molB:40, molE:3, molL:40, molEsp:3, molD:20,
    barTipo:"chata", barL:25, barE:3, barD:12,
    espacamentoV:"10", nTravH:"0",
  });
  const [result, setResult] = useState(null);
  const [autoCalc, setAutoCalc] = useState(0);
  const [galeriaAberta, setGaleriaAberta] = useState(false);
  const drawRef = useRef(null);
  const formRef = useRef(null);
  const scrollPend = useRef(false);
  useEffect(() => {
    if (autoCalc > 0) { scrollPend.current = true; calcular(); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoCalc]);
  useEffect(() => {
    if (result && scrollPend.current) {
      scrollPend.current = false;
      setTimeout(() => { if (formRef.current) formRef.current.scrollIntoView({ behavior:"smooth", block:"start" }); }, 50);
    }
  }, [result]);
  const set = (k,v) => setForm(f=>({...f,[k]:v}));
  const setMolTubo = (A,B,e) => setForm(f=>({...f, molA:A, molB:B, molE:e}));
  const setMolMac  = (tipo,L,e,D) => setForm(f=>({...f, molTipo:tipo, molL:L, molEsp:e, molD:D}));
  const setBar     = (tipo,L,e,D) => setForm(f=>({...f, barTipo:tipo, barL:L, barE:e, barD:D}));

  function getMolInfo() {
    if (form.molTipo === "tubo") {
      const maior = Math.max(form.molA, form.molB);
      const menor = Math.min(form.molA, form.molB);
      return {
        peso: calcPesoM(maior, menor, form.molE),
        desc: `Tubo ${maior}×${menor} e=${form.molE}mm`,
        espMm: maior,
      };
    }
    return barraInfo(form.molTipo, form.molL, form.molEsp, form.molD);
  }

  function calcular() {
    const L=parseFloat(form.largura); const H=parseFloat(form.altura);
    if (!L||!H||L<=0||H<=0) return;
    const espV=parseFloat(form.espacamentoV)/100;
    const nV=Math.max(0,Math.floor(L/espV)-1);
    const nH=parseInt(form.nTravH)||0;

    const molInfo = getMolInfo();
    const espMol  = molInfo.espMm / 1000;
    const pMol    = molInfo.peso;
    const descMol = molInfo.desc;

    const { peso: pBar, desc: descBar } = barraInfo(form.barTipo, form.barL, form.barE, form.barD);

    const compLateral   = H;
    const compTopBot    = L - 2*espMol;
    const compBarraV    = H - 2*espMol;
    const compTraversaH = L - 2*espMol;
    const aberturaOk    = espV<=0.11;

    const pecas=[];
    pecas.push({nome:"Moldura lateral",    tipo:"estrutura",    perfil:descMol, comp:compLateral,   qtd:2,  compTotal:2*compLateral,     peso:2*compLateral*pMol,     obs:`${(compLateral*100).toFixed(1)}cm — altura total`});
    pecas.push({nome:"Moldura superior",   tipo:"estrutura",    perfil:descMol, comp:compTopBot,    qtd:1,  compTotal:compTopBot,         peso:compTopBot*pMol,         obs:`L − 2×${(espMol*100).toFixed(1)}cm = ${(compTopBot*100).toFixed(1)}cm`});
    pecas.push({nome:"Moldura inferior",   tipo:"estrutura",    perfil:descMol, comp:compTopBot,    qtd:1,  compTotal:compTopBot,         peso:compTopBot*pMol,         obs:`L − 2×${(espMol*100).toFixed(1)}cm = ${(compTopBot*100).toFixed(1)}cm`});
    if(nV>0) pecas.push({nome:"Barra vertical",      tipo:"preenchimento", perfil:descBar, comp:compBarraV,    qtd:nV, compTotal:nV*compBarraV,     peso:nV*compBarraV*pBar,     obs:`H − 2×${(espMol*100).toFixed(1)}cm = ${(compBarraV*100).toFixed(1)}cm`});
    if(nH>0) pecas.push({nome:"Travessa horizontal", tipo:"preenchimento", perfil:descBar, comp:compTraversaH, qtd:nH, compTotal:nH*compTraversaH,  peso:nH*compTraversaH*pBar,  obs:`L − 2×${(espMol*100).toFixed(1)}cm = ${(compTraversaH*100).toFixed(1)}cm`});

    const pesoTotal=pecas.reduce((s,p)=>s+p.peso,0);
    const mTotal=pecas.reduce((s,p)=>s+p.compTotal,0);
    setResult({pecas,pesoTotal:pesoTotal.toFixed(1),mTotal:mTotal.toFixed(2),L,H,nV,nH,aberturaOk,espVcm:(espV*100).toFixed(1),descMol,descBar});
    registrarUso("grade", { largura:form.largura, altura:form.altura, espacamentoV:form.espacamentoV, travessasH:form.nTravH, pesoKg:pesoTotal.toFixed(1) });
  }

  const molInfo = getMolInfo();

  function aplicarModelo(m) {
    setForm(f => ({ ...f, ...m }));
    setResult(null);
    setGaleriaAberta(false);
    setAutoCalc(n => n + 1);
  }
  if (galeriaAberta) {
    return <ModelosPagina tipo="grade" modelos={MODELOS_GRADE} onEscolher={aplicarModelo} onVoltar={() => { setGaleriaAberta(false); window.scrollTo(0, 0); }} />;
  }

  return (
    <div className="content" style={{padding:0}}>
      <ModelosGaleria tipo="grade" modelos={MODELOS_GRADE} onEscolher={aplicarModelo} limite={5} onMais={() => { setGaleriaAberta(true); window.scrollTo(0, 0); }} />
      {autoCalc > 0 && <div className="alert" style={{marginBottom:12,borderColor:"var(--accent)"}}>✔ Formulário preenchido com o modelo. Ajuste o que quiser e clique em CALCULAR para atualizar o desenho (o resultado já está abaixo).</div>}
      <div ref={formRef} style={{scrollMarginTop:190}} />
      <div className="grid-2">
        <div className="card">
          <div className="card-header">⚙ Dimensões</div>
          <div className="card-body">
            <div className="field"><label>Largura <span className="unit">(m)</span></label><input type="number" min="0.2" step="0.05" value={form.largura} onChange={e=>set("largura",e.target.value)} placeholder="Ex: 1.20" /></div>
            <div className="field"><label>Altura <span className="unit">(m)</span></label><input type="number" min="0.2" step="0.05" value={form.altura} onChange={e=>set("altura",e.target.value)} placeholder="Ex: 2.10" /></div>
            <div className="field"><label>Espaçamento barras verticais <span className="unit">(cm)</span></label><input type="number" min="3" max="30" step="0.5" value={form.espacamentoV} onChange={e=>set("espacamentoV",e.target.value)} /></div>
            <div className="field"><label>Travessas horizontais internas</label><select value={form.nTravH} onChange={e=>set("nTravH",e.target.value)}>{[...Array(11)].map((_,i)=><option key={i} value={i}>{i===0?"Nenhuma":`${i} travessa${i>1?"s":""}`}</option>)}</select></div>
          </div>
        </div>
        <div className="card">
          <div className="card-header">🔩 Perfis</div>
          <div className="card-body">
            <div className="field">
              <label>Tipo da moldura</label>
              <select value={form.molTipo} onChange={e=>set("molTipo",e.target.value)}
                style={{background:"#111",border:"1px solid #333",color:"#e8e0d0",fontFamily:"monospace",fontSize:13,padding:"8px 6px",borderRadius:3,width:"100%"}}>
                <option value="tubo">Tubo</option>
                <option value="chata">Barra chata</option>
                <option value="quadrada">Quadrada maciça</option>
                <option value="redonda">Redonda maciça</option>
              </select>
            </div>
            {form.molTipo === "tubo"
              ? <PerfilEstSelector A={form.molA} B={form.molB} e={form.molE} onChange={setMolTubo} label="Dimensões da moldura" />
              : <BarraMacicoSelector tipo={form.molTipo} L={form.molL} e={form.molEsp} D={form.molD} onChange={setMolMac} label="Dimensões da moldura" />
            }
            <div style={{fontFamily:"monospace",fontSize:11,color:"#f5a623",marginTop:-8}}>
              {molInfo.desc} → {molInfo.peso.toFixed(3)} kg/m
            </div>
            <BarraMacicoSelector tipo={form.barTipo} L={form.barL} e={form.barE} D={form.barD} onChange={setBar} label="Barra de preenchimento" />
          </div>
        </div>
      </div>
      <div style={{display:"flex",gap:10}}>
        <button className="btn-calc" onClick={calcular}>CALCULAR GRADE</button>
        <button className="btn-reset" onClick={()=>{setForm(f=>({...f,largura:"",altura:""}));setResult(null);}}>LIMPAR</button>
      </div>
      <div ref={drawRef} style={{scrollMarginTop:8}} />
      {result && (<AreaPDF titulo={`Grade ${form.largura}x${form.altura}m`}>
        <DesenhoGrade pecas={result.pecas} L={result.L} H={result.H} nV={result.nV} nH={result.nH} descMoldura={result.descMol} descBarra={result.descBar} />
        <ListaCorte pecas={result.pecas} perfilEst={`mol_${form.molTipo}`} perfilPre={`bar_${form.barTipo}`} />
        <div className="results-card">
          <div className="results-header">✔ Resumo</div>
          <div className="results-body">
            <div className="result-row"><span className="result-label">Total de material</span><span className="result-value">{result.mTotal} m</span></div>
            <div className="result-row"><span className="result-label">Peso total estimado</span><span className="result-value big">{result.pesoTotal} kg</span></div>
            <div className="result-row"><span className="result-label">Abertura livre entre barras</span><span className={`result-value ${result.aberturaOk?"":"danger"}`}>{result.espVcm} cm {result.aberturaOk?"✔":"✘"}</span></div>
            {!result.aberturaOk && <div className="alert">⚠ Abertura maior que 11cm. NBR 9050 recomenda máx. 11cm para segurança infantil.</div>}
          </div>
        </div>
        <Orcamento pesoKg={result.pesoTotal} />
      </AreaPDF>)}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// ROOT
// ══════════════════════════════════════════════════════════════════════════════

// ══════════════════════════════════════════════════════════════════════════════
// FEEDBACK
// ══════════════════════════════════════════════════════════════════════════════
const FEEDBACK_KEY = "sercalc_feedbacks_v1"; // histórico local, apenas para o próprio usuário ver o que já enviou

function carregarFeedbacks() {
  try {
    const raw = localStorage.getItem(FEEDBACK_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function salvarFeedbacks(lista) {
  try {
    localStorage.setItem(FEEDBACK_KEY, JSON.stringify(lista));
  } catch {
    // ignora erro de storage indisponível
  }
}

const TIPO_INFO = {
  bug:       { label:"🐞 Erro / Bug",      cor:"var(--red)" },
  sugestao:  { label:"💡 Sugestão",        cor:"var(--accent)" },
  melhoria:  { label:"⚙ Melhoria",         cor:"var(--blue)" },
};

function FeedbackTab() {
  const [state, handleSubmit] = useForm("mojoqlye");
  const [lista, setLista] = useState(() => carregarFeedbacks());
  const [tipo, setTipo] = useState("sugestao");
  const [nome, setNome] = useState("");
  const [texto, setTexto] = useState("");
  const ultimoEnvio = useRef(null);

  function onSubmit(ev) {
    ultimoEnvio.current = { tipo, nome: nome.trim() || "Anônimo", texto: texto.trim() };
    handleSubmit(ev);
  }

  // Quando o Formspree confirma o envio, salva no histórico local e limpa o form
  useEffect(() => {
    if (state.succeeded && ultimoEnvio.current) {
      const novo = {
        id: Date.now(),
        ...ultimoEnvio.current,
        data: new Date().toLocaleString("pt-BR"),
      };
      setLista(prev => {
        const novaLista = [novo, ...prev];
        salvarFeedbacks(novaLista);
        return novaLista;
      });
      ultimoEnvio.current = null;
      setTexto("");
      setNome("");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.succeeded]);

  function remover(id) {
    const novaLista = lista.filter(f => f.id !== id);
    setLista(novaLista);
    salvarFeedbacks(novaLista);
  }

  return (
    <div className="content" style={{padding:0}}>
      <div className="card">
        <div className="card-header">💬 Enviar Feedback</div>
        <div className="card-body">
          {state.succeeded ? (
            <div className="alert" style={{borderColor:"rgba(74,222,128,0.3)",background:"rgba(74,222,128,0.08)",color:"var(--green)"}}>
              ✔ Feedback enviado, obrigado pela contribuição!
            </div>
          ) : (
            <form onSubmit={onSubmit} style={{display:"flex",flexDirection:"column",gap:14}}>
              <div className="grid-2">
                <div className="field">
                  <label>Tipo</label>
                  <select name="tipo" value={tipo} onChange={e=>setTipo(e.target.value)}>
                    <option value="bug">🐞 Erro / Bug</option>
                    <option value="sugestao">💡 Sugestão</option>
                    <option value="melhoria">⚙ Melhoria</option>
                  </select>
                </div>
                <div className="field">
                  <label>Seu nome <span className="unit">(opcional)</span></label>
                  <input type="text" name="nome" value={nome} onChange={e=>setNome(e.target.value)} placeholder="Ex: Ricky" />
                </div>
              </div>
              <div className="field">
                <label>Mensagem</label>
                <textarea
                  name="message"
                  value={texto}
                  onChange={e=>setTexto(e.target.value)}
                  placeholder="Descreva o erro encontrado ou sua sugestão de melhoria..."
                  rows={4}
                  required
                  style={{
                    background:"var(--bg)", border:"1px solid var(--border2)", borderRadius:5,
                    color:"var(--text)", fontFamily:"'JetBrains Mono',monospace", fontSize:13,
                    padding:"10px 12px", outline:"none", resize:"vertical", width:"100%",
                  }}
                />
                <ValidationError prefix="Mensagem" field="message" errors={state.errors} />
              </div>
              <div style={{display:"flex",alignItems:"center",gap:12}}>
                <button type="submit" className="btn-calc" style={{flex:"none",padding:"12px 28px"}} disabled={state.submitting}>
                  {state.submitting ? "ENVIANDO..." : "ENVIAR FEEDBACK"}
                </button>
              </div>
              <ValidationError errors={state.errors} />
            </form>
          )}
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <span>📋 Seus Feedbacks Enviados</span>
          <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:11,color:"var(--text3)"}}>{lista.length} total</span>
        </div>
        <div className="card-body" style={{gap:10}}>
          {lista.length === 0 && (
            <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:12,color:"var(--text3)",textAlign:"center",padding:"20px 0"}}>
              Nenhum feedback enviado ainda.
            </div>
          )}
          {lista.map(f => {
            const info = TIPO_INFO[f.tipo] || TIPO_INFO.sugestao;
            return (
              <div key={f.id} style={{
                background:"var(--bg3)", border:"1px solid var(--border)", borderRadius:6,
                padding:"12px 14px", display:"flex", flexDirection:"column", gap:6,
              }}>
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                  <span style={{
                    fontFamily:"'Barlow Condensed',sans-serif", fontSize:12, fontWeight:700,
                    color: info.cor, letterSpacing:1,
                  }}>{info.label}</span>
                  <button onClick={()=>remover(f.id)} className="btn-remove" title="Remover do histórico" style={{padding:"3px 8px",fontSize:11}}>✕</button>
                </div>
                <div style={{fontFamily:"'Barlow',sans-serif",fontSize:13,color:"var(--text)",lineHeight:1.5}}>
                  {f.texto}
                </div>
                <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:"var(--text3)"}}>
                  {f.nome} · {f.data}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="alert">
        ℹ Os feedbacks são enviados diretamente para a equipe responsável. Este histórico abaixo é só uma cópia local para você acompanhar o que já enviou neste navegador.
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// TUTORIAL
// ══════════════════════════════════════════════════════════════════════════════
function TutorialTab() {
  return (
    <div className="content" style={{padding:0}}>
      <div className="card">
        <div className="card-header">🎬 Como usar o SerCalc Pro</div>
        <div className="card-body" style={{gap:0,padding:0}}>
          <div style={{position:"relative",paddingBottom:"56.25%",height:0,overflow:"hidden"}}>
            <iframe
              src="https://www.youtube.com/embed/E9LBrCeFTW0"
              title="SerCalc Pro — Como usar"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{position:"absolute",top:0,left:0,width:"100%",height:"100%",border:"none"}}
            />
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">📋 Resumo rápido</div>
        <div className="card-body">
          {[
            { icon:"🚪", titulo:"Portão", desc:"Informe largura, altura e número de folhas. Escolha o perfil estrutural e configure o preenchimento interno (vertical, horizontal ou diagonal). Clique em Calcular para gerar a lista de corte." },
            { icon:"🏗", titulo:"Parapeito", desc:"Informe comprimento, altura e espaçamento entre postes. Escolha o perfil e a orientação do preenchimento. O cálculo gera automaticamente postes, travessas e barras." },
            { icon:"⊞", titulo:"Grade", desc:"Informe largura e altura. Escolha o perfil da moldura e das barras internas. O cálculo verifica a abertura mínima recomendada pela NBR 9050." },
          ].map((item, i) => (
            <div key={i} style={{
              display:"flex", gap:14, padding:"12px 0",
              borderBottom: i < 2 ? "1px solid var(--border)" : "none",
            }}>
              <div style={{
                fontSize:24, flexShrink:0, width:40, height:40,
                display:"flex", alignItems:"center", justifyContent:"center",
                background:"var(--bg)", borderRadius:8, border:"1px solid var(--border)",
              }}>{item.icon}</div>
              <div style={{display:"flex",flexDirection:"column",gap:4}}>
                <span style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:15,fontWeight:700,color:"var(--text)",letterSpacing:1}}>{item.titulo}</span>
                <span style={{fontFamily:"'Barlow',sans-serif",fontSize:13,color:"var(--text2)",lineHeight:1.5}}>{item.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="alert">
        ℹ Ferramenta em fase de testes — confira sempre as medidas antes de cortar. Dúvidas ou sugestões? Use a aba Sugestões/Erros.
      </div>
    </div>
  );
}

const TABS = [
  { id:"portao",   label:"Portão",   icon:"🚪" },
  { id:"parapeito",label:"Parapeito",icon:"🏗" },
  { id:"grade",    label:"Grade",    icon:"⊞"  },
  { id:"tutorial", label:"Como Usar", icon:"🎬" },
  { id:"feedback", label:"Sugestões/Erros", icon:"💬" },
];

const COMPS = { portao: PortaoCalc, parapeito: ParapeitoCalc, grade: GradeCalc, tutorial: TutorialTab, feedback: FeedbackTab };

const EMAIL_KEY = "sercalc_user_email_v1";

function ModalEmail({ onConfirm }) {
  const [email, setEmail] = useState("");
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function handleSubmit() {
    if (!email.trim() || !email.includes("@")) {
      setErro("Por favor, insira um email válido.");
      return;
    }
    setEnviando(true);

    // Busca IP do visitante
    let ip = "desconhecido";
    try {
      const res = await fetch("https://api.ipify.org?format=json");
      const data = await res.json();
      ip = data.ip || "desconhecido";
    } catch {
      // ignora erro, continua sem IP
    }

    try {
      await fetch("https://formspree.io/f/mojoqlye", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          ip,
          message: `Novo usuário cadastrado\nIP: ${ip}`,
          _subject: `SerCalc Pro — Novo usuário: ${email.trim()}`,
        }),
      });
    } catch {
      // ignora erro de rede, libera mesmo assim
    }
    localStorage.setItem(EMAIL_KEY, email.trim());
    setEnviando(false);
    onConfirm(email.trim());
  }

  return (
    <div style={{
      position:"fixed", inset:0, zIndex:9999,
      background:"rgba(0,0,0,0.75)",
      display:"flex", alignItems:"center", justifyContent:"center",
      padding:16,
      backdropFilter:"blur(4px)",
    }}>
      <div style={{
        background:"var(--bg2)", border:"1px solid var(--border)",
        borderRadius:12, padding:"36px 32px", maxWidth:420, width:"100%",
        boxShadow:"0 20px 60px rgba(0,0,0,0.5)",
        display:"flex", flexDirection:"column", gap:20,
      }}>
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <div style={{
              width:40, height:40, background:"var(--accent)", borderRadius:8,
              display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0,
            }}>⚙</div>
            <div>
              <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:20,fontWeight:700,color:"var(--text)",letterSpacing:1}}>SerCalc Pro</div>
              <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:"var(--text3)",letterSpacing:1,textTransform:"uppercase"}}>Serralheria · Cálculo Estrutural</div>
            </div>
          </div>
          <p style={{fontFamily:"'Barlow',sans-serif",fontSize:14,color:"var(--text2)",lineHeight:1.6,marginTop:8}}>
            Ferramenta gratuita para calcular corte de portões, parapeitos e grades.<br/>
            Insira seu email para acessar — usamos apenas para contato sobre atualizações.
          </p>
        </div>

        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          <label style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:"var(--text3)",letterSpacing:1.2,textTransform:"uppercase"}}>Seu email</label>
          <input
            type="email"
            value={email}
            onChange={e => { setEmail(e.target.value); setErro(""); }}
            onKeyDown={e => e.key === "Enter" && handleSubmit()}
            placeholder="serralheiro@email.com"
            autoFocus
            style={{
              background:"var(--bg)", border:`1px solid ${erro ? "var(--red)" : "var(--border2)"}`,
              borderRadius:5, color:"var(--text)", fontFamily:"'JetBrains Mono',monospace",
              fontSize:14, padding:"12px 14px", outline:"none", width:"100%",
            }}
          />
          {erro && <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:11,color:"var(--red)"}}>{erro}</span>}
        </div>

        <button
          onClick={handleSubmit}
          disabled={enviando}
          style={{
            background:"var(--accent)", color:"#111", border:"none", borderRadius:6,
            fontFamily:"'Barlow Condensed',sans-serif", fontSize:17, fontWeight:700,
            letterSpacing:2, textTransform:"uppercase", padding:"13px 28px",
            cursor: enviando ? "wait" : "pointer",
            boxShadow:"0 2px 12px rgba(240,165,0,0.25)",
            opacity: enviando ? 0.7 : 1,
          }}
        >
          {enviando ? "AGUARDE..." : "ACESSAR FERRAMENTA →"}
        </button>

        <p style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:"var(--text3)",textAlign:"center",lineHeight:1.5}}>
          Ferramenta 100% gratuita · Sem spam · Sem senha necessária
        </p>
      </div>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("portao");
  const [emailConfirmado, setEmailConfirmado] = useState(() => !!localStorage.getItem(EMAIL_KEY));
  const Active = COMPS[tab];

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        {!emailConfirmado && <ModalEmail onConfirm={() => setEmailConfirmado(true)} />}
        <header className="header">
          <div className="header-brand">
            <div className="header-icon">⚙</div>
            <div>
              <div className="header-title">SerCalc Pro</div>
              <div className="header-sub">Serralheria · Cálculo Estrutural</div>
            </div>
          </div>
          <nav className="tabs">
            {TABS.map(t => (
              <button key={t.id} className={`tab ${tab===t.id?"active":""}`} onClick={()=>setTab(t.id)}>
                <span className="tab-icon">{t.icon}</span>{t.label}
              </button>
            ))}
          </nav>
        </header>
        <div style={{
          background:"rgba(240,165,0,0.08)",
          borderBottom:"1px solid rgba(240,165,0,0.25)",
          padding:"8px 32px",
          display:"flex",
          alignItems:"center",
          gap:8,
          fontFamily:"'JetBrains Mono',monospace",
          fontSize:11,
          color:"var(--accent)",
          textAlign:"center",
          justifyContent:"center",
          flexWrap:"wrap",
        }}>
          <span>⚠ Ferramenta em fase de testes. Confira sempre as medidas antes de cortar — não nos responsabilizamos por erros de cálculo.</span>
        </div>
        <main className="content">
          <Active />
        </main>
      </div>
      <Analytics />
    </>
  );
}
