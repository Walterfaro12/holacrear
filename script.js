const TOTAL_STEPS = 3;
const STORAGE_KEY = 'registro';

const form = document.getElementById('registerForm');
const steps = Array.from(form.querySelectorAll('.step'));
const stepIndicator = document.getElementById('stepIndicator');
const progressFill = document.getElementById('progressFill');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const submitBtn = document.getElementById('submitBtn');
const summary = document.getElementById('summary');
const successMessage = document.getElementById('successMessage');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const FIELDS = {
  1: ['nombre', 'apellido', 'email'],
  2: ['usuario', 'password', 'password2'],
};

const LABELS = {
  nombre: 'Nombre',
  apellido: 'Apellido',
  email: 'Correo electrónico',
  usuario: 'Nombre de usuario',
};

let currentStep = 1;

function setError(name, message) {
  const el = form.querySelector(`[data-error-for="${name}"]`);
  if (el) el.textContent = message;
}

function clearErrors(step) {
  (FIELDS[step] || []).forEach((name) => setError(name, ''));
}

function value(name) {
  return form.elements[name].value.trim();
}

function validateStep(step) {
  clearErrors(step);
  let valid = true;

  const fail = (name, message) => {
    setError(name, message);
    valid = false;
  };

  (FIELDS[step] || []).forEach((name) => {
    if (!value(name)) fail(name, 'Este campo es obligatorio.');
  });

  if (step === 1 && value('email') && !EMAIL_RE.test(value('email'))) {
    fail('email', 'Ingresa un correo electrónico válido.');
  }

  if (step === 2) {
    if (value('password') && value('password').length < 6) {
      fail('password', 'La contraseña debe tener al menos 6 caracteres.');
    }
    if (value('password2') && value('password') !== value('password2')) {
      fail('password2', 'Las contraseñas no coinciden.');
    }
  }

  return valid;
}

function collectData() {
  return {
    nombre: value('nombre'),
    apellido: value('apellido'),
    email: value('email'),
    usuario: value('usuario'),
  };
}

function renderSummary() {
  const data = collectData();
  summary.innerHTML = '';
  Object.entries(data).forEach(([key, val]) => {
    const row = document.createElement('div');
    const dt = document.createElement('dt');
    dt.textContent = LABELS[key];
    const dd = document.createElement('dd');
    dd.textContent = val;
    row.append(dt, dd);
    summary.appendChild(row);
  });

  const passRow = document.createElement('div');
  const passDt = document.createElement('dt');
  passDt.textContent = 'Contraseña';
  const passDd = document.createElement('dd');
  passDd.textContent = '•'.repeat(value('password').length);
  passRow.append(passDt, passDd);
  summary.appendChild(passRow);
}

function render() {
  steps.forEach((section) => {
    section.hidden = Number(section.dataset.step) !== currentStep;
  });

  stepIndicator.textContent = `Paso ${currentStep} de ${TOTAL_STEPS}`;
  progressFill.style.width = `${(currentStep / TOTAL_STEPS) * 100}%`;

  prevBtn.disabled = currentStep === 1;
  const isLast = currentStep === TOTAL_STEPS;
  nextBtn.hidden = isLast;
  submitBtn.hidden = !isLast;

  if (isLast) renderSummary();
}

nextBtn.addEventListener('click', () => {
  if (!validateStep(currentStep)) return;
  successMessage.hidden = true;
  currentStep = Math.min(currentStep + 1, TOTAL_STEPS);
  render();
});

prevBtn.addEventListener('click', () => {
  successMessage.hidden = true;
  currentStep = Math.max(currentStep - 1, 1);
  render();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  for (let step = 1; step < TOTAL_STEPS; step += 1) {
    if (!validateStep(step)) {
      currentStep = step;
      render();
      return;
    }
  }

  const data = { ...collectData(), fecha: new Date().toISOString() };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.warn('No se pudo guardar en localStorage', error);
  }

  successMessage.hidden = false;
  submitBtn.disabled = true;
  prevBtn.disabled = true;
});

render();
