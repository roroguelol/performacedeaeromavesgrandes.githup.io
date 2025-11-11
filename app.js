const N = v => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
};

const fmt = v => {
  if (!Number.isFinite(v)) return '—';
  return v.toLocaleString('en-US', { minimumFractionDigits: 4, maximumFractionDigits: 4, useGrouping: false });
};


const inputs = {
  bowWeight: document.getElementById('bowWeight'),
  bowArm: document.getElementById('bowArm'),

  paxFwdQty: document.getElementById('paxFwdQty'),
  paxFwdArm: document.getElementById('paxFwdArm'),
  paxAftQty: document.getElementById('paxAftQty'),
  paxAftArm: document.getElementById('paxAftArm'),

  cargoFwdWeight: document.getElementById('cargoFwdWeight'),
  cargoFwdArm: document.getElementById('cargoFwdArm'),
  cargoAftWeight: document.getElementById('cargoAftWeight'),
  cargoAftArm: document.getElementById('cargoAftArm'),

  fuel1Weight: document.getElementById('fuel1Weight'),
  fuel1Arm: document.getElementById('fuel1Arm'),
  fuel3Weight: document.getElementById('fuel3Weight'),
  fuel3Arm: document.getElementById('fuel3Arm'),
  fuel2Weight: document.getElementById('fuel2Weight'),
  fuel2Arm: document.getElementById('fuel2Arm'),
};

const outs = {
  bowMoment: document.getElementById('bowMoment'),
  paxFwdWeight: document.getElementById('paxFwdWeight'),
  paxFwdMoment: document.getElementById('paxFwdMoment'),
  paxAftWeight: document.getElementById('paxAftWeight'),
  paxAftMoment: document.getElementById('paxAftMoment'),
  cargoFwdMoment: document.getElementById('cargoFwdMoment'),
  cargoAftMoment: document.getElementById('cargoAftMoment'),
  fuel1Moment: document.getElementById('fuel1Moment'),
  fuel3Moment: document.getElementById('fuel3Moment'),
  fuel2Moment: document.getElementById('fuel2Moment'),
  totalWeight: document.getElementById('totalWeight'),
  totalMoment: document.getElementById('totalMoment'),
  cgIn: document.getElementById('cgIn'),
  cgIndex: document.getElementById('cgIndex'),
};

const calcBtn = document.getElementById('calcBtn');
const clearBtn = document.getElementById('clearBtn');

const macCards = {
  '727': { cg: document.getElementById('cg727'), lemac: document.getElementById('lemac727'), mac: document.getElementById('mac727'), out: document.getElementById('pct727') },
  'dc9': { cg: document.getElementById('cgdc9'), lemac: document.getElementById('lemacdc9'), mac: document.getElementById('macdc9'), out: document.getElementById('pctdc9') },
  '737': { cg: document.getElementById('cg737'), lemac: document.getElementById('lemac737'), mac: document.getElementById('mac737'), out: document.getElementById('pct737') },
};

const PAX_WEIGHT_PER_PERSON = 170;
const BOW_MOMENT_FIXED = 92837;

function compute() {
  const bowW = N(inputs.bowWeight.value);
  outs.bowMoment.textContent = fmt(BOW_MOMENT_FIXED);

  const paxFwdW = N(inputs.paxFwdQty.value) * PAX_WEIGHT_PER_PERSON;
  outs.paxFwdWeight.textContent = fmt(paxFwdW);
  const paxFwdM = (paxFwdW * N(inputs.paxFwdArm.value || inputs.paxFwdArm.placeholder)) / 1000;
  outs.paxFwdMoment.textContent = fmt(paxFwdM);

  const paxAftW = N(inputs.paxAftQty.value) * PAX_WEIGHT_PER_PERSON;
  outs.paxAftWeight.textContent = fmt(paxAftW);
  const paxAftM = (paxAftW * N(inputs.paxAftArm.value || inputs.paxAftArm.placeholder)) / 1000;
  outs.paxAftMoment.textContent = fmt(paxAftM);

  const cargoFwdW = N(inputs.cargoFwdWeight.value);
  const cargoFwdM = (cargoFwdW * N(inputs.cargoFwdArm.value || inputs.cargoFwdArm.placeholder)) / 1000;
  outs.cargoFwdMoment.textContent = fmt(cargoFwdM);

  const cargoAftW = N(inputs.cargoAftWeight.value);
  const cargoAftM = (cargoAftW * N(inputs.cargoAftArm.value || inputs.cargoAftArm.placeholder)) / 1000;
  outs.cargoAftMoment.textContent = fmt(cargoAftM);

  const fuel1W = N(inputs.fuel1Weight.value);
  const fuel1M = (fuel1W * N(inputs.fuel1Arm.value || inputs.fuel1Arm.placeholder)) / 1000;
  outs.fuel1Moment.textContent = fmt(fuel1M);

  const fuel3W = N(inputs.fuel3Weight.value);
  const fuel3M = (fuel3W * N(inputs.fuel3Arm.value || inputs.fuel3Arm.placeholder)) / 1000;
  outs.fuel3Moment.textContent = fmt(fuel3M);

  const fuel2W = N(inputs.fuel2Weight.value);
  const fuel2M = (fuel2W * N(inputs.fuel2Arm.value || inputs.fuel2Arm.placeholder)) / 1000;
  outs.fuel2Moment.textContent = fmt(fuel2M);

  const totalW = bowW + paxFwdW + paxAftW + cargoFwdW + cargoAftW + fuel1W + fuel3W + fuel2W;
  const totalM = BOW_MOMENT_FIXED + paxFwdM + paxAftM + cargoFwdM + cargoAftM + fuel1M + fuel3M + fuel2M;

  outs.totalWeight.textContent = fmt(totalW);
  outs.totalMoment.textContent = fmt(totalM);

  const cg = totalW > 0 ? (totalM / totalW) : NaN;
  outs.cgIn.textContent = fmt(cg);
  outs.cgIndex.textContent = Number.isFinite(cg) ? (cg * 1000).toFixed(2).replace('.', ',') : '—';

  Object.values(macCards).forEach(card => {
    if (!card.cg.value && Number.isFinite(cg)) {
      card.cg.value = cg.toFixed(2).replace('.', ',');
    }
  });
}

function computePctMAC(cg, lemac, mac) {
  if (!Number.isFinite(cg) || !Number.isFinite(lemac) || !Number.isFinite(mac) || mac === 0) return NaN;
  return ((cg - lemac) / mac) * 100;
}

calcBtn.addEventListener('click', compute);

clearBtn.addEventListener('click', () => {
  Object.values(inputs).forEach(el => { if (el) el.value = ''; });
  Object.values(outs).forEach(el => { if (el) el.textContent = '—'; });
  Object.values(macCards).forEach(card => { card.cg.value = ''; card.out.textContent = '—'; });
});

document.querySelectorAll('button[data-calc="%mac"]').forEach(btn => {
  btn.addEventListener('click', () => {
    const key = btn.getAttribute('data-target');
    const card = macCards[key];
    const cg = N(card.cg.value);
    const lemac = N(card.lemac.value);
    const mac = N(card.mac.value);
    const pct = computePctMAC(cg, lemac, mac);
    card.out.textContent = Number.isFinite(pct) ? pct.toFixed(2).replace('.', ',') + ' %' : '—';
  });
});

document.querySelectorAll('input').forEach(el => {
  el.addEventListener('input', () => {
    if (el.closest('table.wb')) compute();
  });
});

inputs.bowWeight.value = '105500';
outs.bowMoment.textContent = fmt(BOW_MOMENT_FIXED);
inputs.paxFwdArm.value = '582';
inputs.paxAftArm.value = '1028';
inputs.cargoFwdArm.value = '680';
inputs.cargoAftArm.value = '1166';
inputs.fuel1Arm.value = '996.1';
inputs.fuel3Arm.value = '996.1';
inputs.fuel2Arm.value = '914.2';