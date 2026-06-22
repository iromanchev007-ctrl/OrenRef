'use strict';

/* ===== NAVBAR ===== */
const navbar   = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
});

navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

/* ===== CAR DATA ===== */
const CAR_MODELS = {
  'КамАЗ':         ['4308', '5320', '5325', '5410', '5490', '5511', '6460', '6520', '43118', '65116', '65117'],
  'МАЗ':           ['4370', '5340', '5336', '5440', '5516', '5551', '6303', '6312', '6430'],
  'ГАЗ':           ['ГАЗель', 'ГАЗель Next', 'ГАЗель Business', 'ГАЗель NN', 'ГАЗон Next', 'Садко Next'],
  'ЗИЛ':           ['130', '131', '4331', '5301 (Бычок)', 'ММЗ-554'],
  'Урал':          ['Next', '4320', '4420', '5557', '6363', '6370'],
  'Volvo':         ['FH', 'FM', 'FMX', 'FL', 'FE', 'B-Series'],
  'Scania':        ['P-Series', 'G-Series', 'R-Series', 'S-Series', 'L-Series', 'XT'],
  'MAN':           ['TGE', 'TGL', 'TGM', 'TGS', 'TGX'],
  'Mercedes-Benz': ['Sprinter', 'Vito', 'Atego', 'Axor', 'Actros', 'Arocs', 'Antos'],
  'DAF':           ['LF', 'CF', 'XF', 'XG', 'XG+'],
  'Renault':       ['Master', 'Traffic', 'D', 'D Wide', 'C', 'K', 'T'],
  'Iveco':         ['Daily', 'EuroCargo', 'Trakker', 'Stralis', 'S-Way', 'Hi-Way'],
  'Ford':          ['Transit', 'Transit Custom', 'Transit Connect', 'Cargo', 'F-Max'],
  'Hyundai':       ['Porter', 'HD35', 'HD72', 'HD78', 'HD120', 'HD170', 'HD260', 'HD320'],
};

const brandSel       = document.getElementById('f-brand');
const modelSel       = document.getElementById('f-model');
const customBrandRow = document.getElementById('customBrandRow');
const customBrandIn  = document.getElementById('f-brand-custom');
const customModelGrp = document.getElementById('customModelGroup');
const customModelIn  = document.getElementById('f-model-custom');

function resetModel() {
  modelSel.innerHTML  = '<option value="">Сначала выберите марку</option>';
  modelSel.disabled   = true;
  customModelGrp.style.display = 'none';
  customModelIn.required = false;
  customModelIn.value    = '';
}

brandSel.addEventListener('change', () => {
  const val = brandSel.value;

  if (val === 'other') {
    customBrandRow.style.display = 'block';
    customBrandIn.required = true;
    resetModel();
    /* allow manual model when custom brand */
    modelSel.innerHTML = '<option value="other">Ввести вручную</option>';
    modelSel.value     = 'other';
    modelSel.disabled  = false;
    customModelGrp.style.display = 'block';
    customModelIn.required = true;
    return;
  }

  customBrandRow.style.display = 'none';
  customBrandIn.required = false;
  customBrandIn.value    = '';

  if (!val) { resetModel(); return; }

  const models = CAR_MODELS[val] || [];
  modelSel.innerHTML = '<option value="">Выберите модель</option>';
  models.forEach(m => {
    const opt = document.createElement('option');
    opt.value = m; opt.textContent = m;
    modelSel.appendChild(opt);
  });
  const other = document.createElement('option');
  other.value = 'other'; other.textContent = 'Другое (ввести вручную)';
  modelSel.appendChild(other);
  modelSel.disabled  = false;
  modelSel.required  = true;

  customModelGrp.style.display = 'none';
  customModelIn.required = false;
  customModelIn.value    = '';
});

modelSel.addEventListener('change', () => {
  if (modelSel.value === 'other') {
    customModelGrp.style.display = 'block';
    customModelIn.required = true;
    modelSel.required = false;
  } else {
    customModelGrp.style.display = 'none';
    customModelIn.required = false;
    customModelIn.value = '';
    modelSel.required = true;
  }
});

/* ===== PHONE MASK ===== */
const phoneIn = document.getElementById('f-phone');

phoneIn.addEventListener('input', e => {
  let raw = e.target.value.replace(/\D/g, '');
  if (raw.startsWith('8')) raw = '7' + raw.slice(1);
  if (!raw.startsWith('7')) raw = '7' + raw;
  raw = raw.slice(0, 11);

  let out = '+7';
  if (raw.length > 1)  out += ' (' + raw.slice(1, 4);
  if (raw.length >= 5) out += ') ' + raw.slice(4, 7);
  if (raw.length >= 8) out += '-' + raw.slice(7, 9);
  if (raw.length >= 10) out += '-' + raw.slice(9, 11);

  e.target.value = out;
});

phoneIn.addEventListener('keydown', e => {
  if (e.key === 'Backspace' && phoneIn.value === '+7') {
    e.preventDefault();
    phoneIn.value = '';
  }
});

/* ===== FORM SUBMIT ===== */
const appForm   = document.getElementById('appForm');
const formSucc  = document.getElementById('formSuccess');

appForm.addEventListener('submit', e => {
  e.preventDefault();
  appForm.style.display = 'none';
  formSucc.style.display = 'block';
  formSucc.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

/* ===== SCROLL ANIMATIONS ===== */
const io = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (!entry.isIntersecting) return;
    /* stagger siblings */
    const siblings = entry.target.parentElement.querySelectorAll('.anim');
    let delay = 0;
    siblings.forEach((sib, idx) => {
      if (sib === entry.target) delay = idx * 70;
    });
    setTimeout(() => entry.target.classList.add('in'), delay);
    io.unobserve(entry.target);
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.anim').forEach(el => io.observe(el));

/* ===== SMOOTH SCROLL OFFSET (fixed nav) ===== */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = navbar.offsetHeight + 8;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
  });
});
