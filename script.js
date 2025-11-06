const pwInput = document.getElementById('pw');
const rulesList = document.getElementById('rulesList');
const factBox = document.getElementById('factBox');

const rules = [
  {
    text: 'Пароль має містити слово "Kruty"',
    check: pw => /kruty/i.test(pw),
    fact: '📍 Бій під Крутами відбувся 29 січня 1918 року біля залізничної станції Крути.'
  },
  {
    text: 'Має містити число 1918',
    check: pw => pw.includes('1918'),
    fact: '📅 Саме у 1918 році українські студенти стали на захист молодої держави УНР.'
  },
  {
    text: 'Додай хоча б одну українську літеру (ї, є, ґ, і)',
    check: pw => /[їєґі]/i.test(pw),
    fact: '🔤 Українська мова — ще одна зброя незалежності.'
  },
  {
    text: 'Вкажи героя: Omelianovych, Shulhyn або Nossov',
    check: pw => /(omelianovych|shulhyn|nossov)/i.test(pw),
    fact: '🎖 Один із командирів студентів — сотник Аверкій Гончаренко.'
  },
  {
    text: 'Має містити "Kyiv" або "Bakhmach"',
    check: pw => /(kyiv|bakhmach)/i.test(pw),
    fact: '🚂 Воїни прямували з Києва, щоб затримати ворога біля Бахмача.'
  },
  {
    text: 'Додай 💙 або 💛 — кольори прапора',
    check: pw => /💙|💛/.test(pw),
    fact: '🇺🇦 Український прапор став символом нескореності від Крут до сьогодні.'
  },
  {
    text: 'Заверши пароль знаком "!" — як символ рішучості',
    check: pw => pw.endsWith('!'),
    fact: '⚔️ Кожен з учасників бою зробив свій вигук "За Україну!"'
  }
];

function update(password) {
  rulesList.innerHTML = '';
  factBox.innerHTML = '';
  let allPassed = true;
  for (let rule of rules) {
    const ok = rule.check(password);
    const li = document.createElement('li');
    li.className = 'rule ' + (ok ? 'pass' : 'fail');
    li.textContent = (ok ? '✅ ' : '❌ ') + rule.text;
    rulesList.appendChild(li);
    if (!ok) allPassed = false;
  }

  const passedRules = rules.filter(r => r.check(password));
  if (passedRules.length > 0) {
    const lastFact = passedRules[passedRules.length - 1].fact;
    factBox.textContent = lastFact;
  }

  if (allPassed && password.length > 0) {
    factBox.innerHTML = '🎉 Вітаємо! Ти створив <strong>Пароль Героїв Крут</strong>. ' +
      'Пам’ятай про тих, хто боронив Україну у 1918 році.';
  }
}

pwInput.addEventListener('input', e => update(e.target.value));
