const seedUsers = [
  { _id: 'u1001', username: 'john' },
  { _id: 'u1002', username: 'sara' }
];

const seedExercises = [
  { userId: 'u1001', description: 'Running', duration: 30, date: '2026-03-01' },
  { userId: 'u1001', description: 'Cycling', duration: 45, date: '2026-03-03' },
  { userId: 'u1002', description: 'Yoga', duration: 40, date: '2026-03-02' }
];

let users = [];
let exercises = [];

const responseOutput = document.getElementById('response-output');
const usersOutput = document.getElementById('users-output');
const apiSimulatorOutput = document.getElementById('api-simulator-output');
const simCreateUrl = document.getElementById('sim-create-url');
const simExerciseUrl = document.getElementById('sim-exercise-url');
const simLogsUrl = document.getElementById('sim-logs-url');

const copyCreateUrlButton = document.getElementById('copy-create-url');
const copyExerciseUrlButton = document.getElementById('copy-exercise-url');
const copyLogsUrlButton = document.getElementById('copy-logs-url');
const copyCreateCurlButton = document.getElementById('copy-create-curl');
const copyExerciseCurlButton = document.getElementById('copy-exercise-curl');
const copyLogsCurlButton = document.getElementById('copy-logs-curl');
const themeToggleButton = document.getElementById('theme-toggle');
const themeLabel = document.getElementById('theme-label');
const languageToggleButton = document.getElementById('language-toggle');
const languageLabel = document.getElementById('language-label');

const breakdownCreatePath = document.getElementById('breakdown-create-path');
const breakdownCreateQuery = document.getElementById('breakdown-create-query');
const breakdownExercisePath = document.getElementById('breakdown-exercise-path');
const breakdownExerciseQuery = document.getElementById('breakdown-exercise-query');
const breakdownLogsPath = document.getElementById('breakdown-logs-path');
const breakdownLogsQuery = document.getElementById('breakdown-logs-query');

const createUserForm = document.getElementById('create-user-form');
const exerciseForm = document.getElementById('exercise-form');
const logsForm = document.getElementById('logs-form');

const usernameInput = document.getElementById('uname');
const exerciseUserIdInput = document.getElementById('uid');
const logUserIdInput = document.getElementById('log-uid');
const fromInput = document.getElementById('from');
const toInput = document.getElementById('to');
const limitInput = document.getElementById('limit');
const descriptionInput = document.getElementById('desc');
const durationInput = document.getElementById('dur');
const dateInput = document.getElementById('date');
const createdUserHint = document.getElementById('created-user-hint');
const flowStepCreate = document.getElementById('flow-step-create');
const flowStepExercise = document.getElementById('flow-step-exercise');
const flowStepLogs = document.getElementById('flow-step-logs');
const flowStepCreateStatus = document.getElementById('flow-step-create-status');
const flowStepExerciseStatus = document.getElementById('flow-step-exercise-status');
const flowStepLogsStatus = document.getElementById('flow-step-logs-status');
const flowTip = document.getElementById('flow-tip');
const resetDataButton = document.getElementById('reset-data-btn');

const translations = {
  en: {
    title: 'Exercise Tracker',
    eyebrow: 'Exercise Learning Lab',
    heroTitle: 'Exercise Tracker API Explorer',
    heroSubtitle:
      'Practice creating users, adding workouts, and reading logs with realistic URLs and instant JSON feedback.',
    guideTitle: 'How to track and use URL endpoints',
    guideStep1: 'Create a user first with <code>POST /api/users</code>.',
    guideStep2: 'Use the returned <code>_id</code> in <code>POST /api/users/:_id/exercises</code>.',
    guideStep3:
      'View progress with <code>GET /api/users/:_id/logs</code> and optional <code>from</code>, <code>to</code>, <code>limit</code>.',
    guideNote: '<strong>[ ]</strong> means optional query values.',
    createFormTitle: 'Create User',
    exerciseFormTitle: 'Add Exercise',
    logsFormTitle: 'Read Logs',
    createSubmit: 'Create user',
    exerciseSubmit: 'Add exercise',
    logsSubmit: 'Fetch logs',
    simTitle: 'API Simulator (Frontend Only)',
    responseTitle: 'Response',
    usersTitle: 'Demo Users',
    responsePlaceholder: 'Run any form to see JSON response here.',
    copyUrl: 'Copy URL',
    copyCurl: 'Copy cURL',
    copied: 'Copied',
    failed: 'Failed',
    themeToLight: 'Light mode',
    themeToDark: 'Dark mode',
    languageToggle: 'العربية',
    breakdownTitle: 'Current endpoint breakdown',
    endpointCol: 'Endpoint',
    pathCol: 'Path params',
    queryCol: 'Query params',
    none: 'None',
    pathUserId: ':_id',
    queryFrom: 'from',
    queryTo: 'to',
    queryLimit: 'limit',
    bodyLabel: 'Body',
    usernameRequired: 'username is required',
    userNotFound: 'User not found',
    descriptionDurationRequired: 'description and valid duration are required',
    unamePlaceholder: 'username',
    uidPlaceholder: 'user id (:_id)',
    descPlaceholder: 'description',
    durPlaceholder: 'duration (mins.)',
    datePlaceholder: 'date (yyyy-mm-dd)',
    fromPlaceholder: 'from (yyyy-mm-dd)',
    toPlaceholder: 'to (yyyy-mm-dd)',
    limitPlaceholder: 'limit',
    flowTitle: 'Practice flow',
    flowSubtitle: 'Your data is saved in browser local storage for learning (until you clear browser data).',
    flowStepCreateLabel: '1) Create user',
    flowStepExerciseLabel: '2) Add exercise',
    flowStepLogsLabel: '3) Read logs',
    flowPending: 'Pending',
    flowDone: 'Done',
    flowTipStart: 'Start with step 1: create a user, then use the generated ID in step 2.',
    flowTipExercise: 'Great. Next, add an exercise using that user ID.',
    flowTipLogs: 'Nice. Final step: fetch logs to see tracked progress.',
    flowTipComplete: 'Excellent. You completed the full API learning flow.',
    createdUserHintDefault: 'Create a user to get an ID, then use that ID in Add Exercise and Read Logs.',
    createdUserHintNew: 'Created user <strong>{username}</strong> with ID <strong>{id}</strong>. ID was filled in the next forms.',
    createdUserHintExisting: 'User already exists: <strong>{username}</strong> with ID <strong>{id}</strong>. ID was filled in the next forms.',
    resetDataButton: 'Reset demo data',
    resetDone: 'Demo data was reset. Seed users are restored for a new practice session.',
    simHelpTitle: '<strong>How to use this simulator</strong>',
    simHelpDirect:
      'Opening <code>/api/...</code> in browser directly returns 404 here, because this project is static frontend (no backend routes).',
    simHelpCopyUrl:
      'Copy URL helps learners inspect and understand endpoint structure (path params + query params).',
    simHelpCopyCurl:
      'Copy cURL helps learners test the same request in terminal/Postman later when a real backend exists.'
  },
  ar: {
    title: 'متتبع التمارين',
    eyebrow: 'مختبر تعلم التمارين',
    heroTitle: 'مستكشف واجهة API لمتتبع التمارين',
    heroSubtitle: 'تدرّب على إنشاء مستخدمين وإضافة تمارين وعرض السجل باستخدام روابط URL واقعية مع نتائج JSON فورية.',
    guideTitle: 'كيفية تتبّع واستخدام روابط نقاط النهاية',
    guideStep1: 'ابدأ بإنشاء مستخدم عبر <code>POST /api/users</code>.',
    guideStep2: 'استخدم قيمة <code>_id</code> التي تم إرجاعها في <code>POST /api/users/:_id/exercises</code>.',
    guideStep3:
      'اعرض التقدّم باستخدام <code>GET /api/users/:_id/logs</code> مع القيم الاختيارية <code>from</code> و<code>to</code> و<code>limit</code>.',
    guideNote: '<strong>[ ]</strong> تعني قيم استعلام اختيارية.',
    createFormTitle: 'إنشاء مستخدم',
    exerciseFormTitle: 'إضافة تمرين',
    logsFormTitle: 'قراءة السجل',
    createSubmit: 'إنشاء مستخدم',
    exerciseSubmit: 'إضافة تمرين',
    logsSubmit: 'جلب السجل',
    simTitle: 'محاكي API (واجهة أمامية فقط)',
    responseTitle: 'الاستجابة',
    usersTitle: 'مستخدمو التجربة',
    responsePlaceholder: 'شغّل أي نموذج لرؤية استجابة JSON هنا.',
    copyUrl: 'نسخ الرابط',
    copyCurl: 'نسخ cURL',
    copied: 'تم النسخ',
    failed: 'فشل',
    themeToLight: 'الوضع الفاتح',
    themeToDark: 'الوضع الداكن',
    languageToggle: 'English',
    breakdownTitle: 'تفصيل نقطة النهاية الحالية',
    endpointCol: 'نقطة النهاية',
    pathCol: 'معاملات المسار',
    queryCol: 'معاملات الاستعلام',
    none: 'لا يوجد',
    pathUserId: ':_id',
    queryFrom: 'from',
    queryTo: 'to',
    queryLimit: 'limit',
    bodyLabel: 'المحتوى',
    usernameRequired: 'اسم المستخدم مطلوب',
    userNotFound: 'المستخدم غير موجود',
    descriptionDurationRequired: 'الوصف ومدة صحيحة مطلوبان',
    unamePlaceholder: 'اسم المستخدم',
    uidPlaceholder: 'معرّف المستخدم (:_id)',
    descPlaceholder: 'وصف التمرين',
    durPlaceholder: 'المدة (دقيقة)',
    datePlaceholder: 'التاريخ (yyyy-mm-dd)',
    fromPlaceholder: 'من (yyyy-mm-dd)',
    toPlaceholder: 'إلى (yyyy-mm-dd)',
    limitPlaceholder: 'الحد',
    flowTitle: 'مسار التدرّب',
    flowSubtitle: 'يتم حفظ البيانات في التخزين المحلي للمتصفح لأغراض التعلم (حتى تقوم بمسح بيانات المتصفح).',
    flowStepCreateLabel: '1) إنشاء مستخدم',
    flowStepExerciseLabel: '2) إضافة تمرين',
    flowStepLogsLabel: '3) قراءة السجل',
    flowPending: 'قيد الانتظار',
    flowDone: 'مكتمل',
    flowTipStart: 'ابدأ بالخطوة 1: أنشئ مستخدمًا ثم استخدم المعرّف في الخطوة 2.',
    flowTipExercise: 'ممتاز. الآن أضف تمرينًا باستخدام معرّف المستخدم.',
    flowTipLogs: 'رائع. الخطوة الأخيرة: اعرض السجل لرؤية التقدّم المتتبع.',
    flowTipComplete: 'ممتاز جدًا. أكملت مسار تعلم الـ API بالكامل.',
    createdUserHintDefault: 'أنشئ مستخدمًا للحصول على معرّف ثم استخدم هذا المعرّف في إضافة تمرين وقراءة السجل.',
    createdUserHintNew: 'تم إنشاء المستخدم <strong>{username}</strong> بالمعرّف <strong>{id}</strong>. تم تعبئة المعرّف في النماذج التالية.',
    createdUserHintExisting: 'المستخدم موجود مسبقًا: <strong>{username}</strong> ومعرّفه <strong>{id}</strong>. تم تعبئة المعرّف في النماذج التالية.',
    resetDataButton: 'إعادة تعيين بيانات العرض',
    resetDone: 'تمت إعادة تعيين بيانات العرض. تم استرجاع المستخدمين الأساسيين لجلسة تدريب جديدة.',
    simHelpTitle: '<strong>كيفية استخدام هذا المحاكي</strong>',
    simHelpDirect:
      'فتح <code>/api/...</code> مباشرة في المتصفح يعطي 404 هنا، لأن هذا المشروع واجهة أمامية ثابتة فقط (بدون مسارات خلفية).',
    simHelpCopyUrl:
      'زر نسخ الرابط يساعد المتعلم على فهم شكل نقطة النهاية (معاملات المسار + معاملات الاستعلام).',
    simHelpCopyCurl:
      'زر نسخ cURL يساعد المتعلم على تجربة نفس الطلب في الطرفية أو Postman لاحقًا عند توفر خادم حقيقي.'
  }
};

const themeStorageKey = 'exercise-tracker-theme';
const languageStorageKey = 'exercise-tracker-language';
const dataStorageKey = 'exercise-tracker-data-v1';
let currentLanguage = 'en';
let hasPrintedResponse = false;
let lastCreatedUserInfo = null;
const flowState = {
  create: false,
  exercise: false,
  logs: false
};

function t(key) {
  return translations[currentLanguage][key];
}

function setText(id, value) {
  const element = document.getElementById(id);

  if (element) {
    element.textContent = value;
  }
}

function setHtml(id, value) {
  const element = document.getElementById(id);

  if (element) {
    element.innerHTML = value;
  }
}

function setInputPlaceholder(id, value) {
  const input = document.getElementById(id);

  if (input) {
    input.setAttribute('placeholder', value);
  }
}

function interpolate(template, values) {
  return template.replace(/\{(\w+)\}/g, (_, key) => (values[key] ?? `{${key}}`));
}

function cloneSeedData() {
  users = seedUsers.map((item) => ({ ...item }));
  exercises = seedExercises.map((item) => ({ ...item }));
}

function savePersistedData() {
  localStorage.setItem(
    dataStorageKey,
    JSON.stringify({
      users,
      exercises
    })
  );
}

function loadPersistedData() {
  const rawData = localStorage.getItem(dataStorageKey);

  if (!rawData) {
    cloneSeedData();
    savePersistedData();
    return;
  }

  try {
    const parsed = JSON.parse(rawData);
    const parsedUsers = Array.isArray(parsed?.users) ? parsed.users : null;
    const parsedExercises = Array.isArray(parsed?.exercises) ? parsed.exercises : null;

    if (!parsedUsers || !parsedExercises) {
      cloneSeedData();
      savePersistedData();
      return;
    }

    users = parsedUsers;
    exercises = parsedExercises;
  } catch (error) {
    cloneSeedData();
    savePersistedData();
  }
}

function renderCreatedUserHint() {
  if (!createdUserHint) {
    return;
  }

  if (!lastCreatedUserInfo) {
    createdUserHint.innerHTML = t('createdUserHintDefault');
    return;
  }

  const key = lastCreatedUserInfo.isExisting ? 'createdUserHintExisting' : 'createdUserHintNew';
  createdUserHint.innerHTML = interpolate(t(key), {
    id: lastCreatedUserInfo.id,
    username: lastCreatedUserInfo.username
  });
}

function setFlowStep(stepElement, statusElement, done) {
  if (!stepElement || !statusElement) {
    return;
  }

  stepElement.classList.toggle('is-done', done);
  statusElement.textContent = done ? t('flowDone') : t('flowPending');
}

function refreshFlowPanel() {
  setFlowStep(flowStepCreate, flowStepCreateStatus, flowState.create);
  setFlowStep(flowStepExercise, flowStepExerciseStatus, flowState.exercise);
  setFlowStep(flowStepLogs, flowStepLogsStatus, flowState.logs);

  if (!flowTip) {
    return;
  }

  if (!flowState.create) {
    flowTip.textContent = t('flowTipStart');
    return;
  }

  if (!flowState.exercise) {
    flowTip.textContent = t('flowTipExercise');
    return;
  }

  if (!flowState.logs) {
    flowTip.textContent = t('flowTipLogs');
    return;
  }

  flowTip.textContent = t('flowTipComplete');
}

function updateThemeLabel() {
  if (!themeLabel) {
    return;
  }

  const currentTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  themeLabel.textContent = currentTheme === 'dark' ? t('themeToLight') : t('themeToDark');
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  updateThemeLabel();
}

function initializeTheme() {
  const savedTheme = localStorage.getItem(themeStorageKey);

  if (savedTheme === 'dark' || savedTheme === 'light') {
    applyTheme(savedTheme);
    return;
  }

  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(prefersDark ? 'dark' : 'light');
}

function applyLanguage(language) {
  currentLanguage = language === 'ar' ? 'ar' : 'en';
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
  document.title = t('title');

  setText('eyebrow-text', t('eyebrow'));
  setText('hero-title', t('heroTitle'));
  setText('hero-subtitle', t('heroSubtitle'));
  setText('guide-title', t('guideTitle'));
  setHtml('guide-step-1', t('guideStep1'));
  setHtml('guide-step-2', t('guideStep2'));
  setHtml('guide-step-3', t('guideStep3'));
  setHtml('guide-note', t('guideNote'));

  setText('create-form-title', t('createFormTitle'));
  setText('exercise-form-title', t('exerciseFormTitle'));
  setText('logs-form-title', t('logsFormTitle'));
  setText('sim-title', t('simTitle'));
  setText('response-title', t('responseTitle'));
  setText('flow-title', t('flowTitle'));
  setText('flow-subtitle', t('flowSubtitle'));
  setText('flow-step-create-label', t('flowStepCreateLabel'));
  setText('flow-step-exercise-label', t('flowStepExerciseLabel'));
  setText('flow-step-logs-label', t('flowStepLogsLabel'));
  setText('reset-data-btn', t('resetDataButton'));

  setText('breakdown-title', t('breakdownTitle'));
  setText('breakdown-col-endpoint', t('endpointCol'));
  setText('breakdown-col-path', t('pathCol'));
  setText('breakdown-col-query', t('queryCol'));
  setHtml('sim-help-title', t('simHelpTitle'));
  setHtml('sim-help-direct', t('simHelpDirect'));
  setText('sim-help-copy-url', t('simHelpCopyUrl'));
  setText('sim-help-copy-curl', t('simHelpCopyCurl'));

  if (languageLabel) {
    languageLabel.textContent = t('languageToggle');
  }

  const createSubmit = document.getElementById('create-submit');
  const exerciseSubmit = document.getElementById('exercise-submit');
  const logsSubmit = document.getElementById('logs-submit');

  if (createSubmit) {
    createSubmit.value = t('createSubmit');
  }

  if (exerciseSubmit) {
    exerciseSubmit.value = t('exerciseSubmit');
  }

  if (logsSubmit) {
    logsSubmit.value = t('logsSubmit');
  }

  setInputPlaceholder('uname', t('unamePlaceholder'));
  setInputPlaceholder('uid', t('uidPlaceholder'));
  setInputPlaceholder('desc', t('descPlaceholder'));
  setInputPlaceholder('dur', t('durPlaceholder'));
  setInputPlaceholder('date', t('datePlaceholder'));
  setInputPlaceholder('log-uid', t('uidPlaceholder'));
  setInputPlaceholder('from', t('fromPlaceholder'));
  setInputPlaceholder('to', t('toPlaceholder'));
  setInputPlaceholder('limit', t('limitPlaceholder'));

  [copyCreateUrlButton, copyExerciseUrlButton, copyLogsUrlButton].forEach((button) => {
    button.textContent = t('copyUrl');
  });

  [copyCreateCurlButton, copyExerciseCurlButton, copyLogsCurlButton].forEach((button) => {
    button.textContent = t('copyCurl');
  });

  if (!hasPrintedResponse) {
    responseOutput.textContent = t('responsePlaceholder');
  }

  renderCreatedUserHint();
  updateThemeLabel();
  refreshApiSimulator();
  refreshEndpointBreakdown();
  refreshFlowPanel();
}

function initializeLanguage() {
  const savedLanguage = localStorage.getItem(languageStorageKey);
  applyLanguage(savedLanguage === 'ar' ? 'ar' : 'en');
}

function prettyPrint(data) {
  hasPrintedResponse = true;
  responseOutput.textContent = JSON.stringify(data, null, 2);
}

function refreshUsersPreview() {
  if (!usersOutput) {
    return;
  }

  usersOutput.textContent = JSON.stringify(users, null, 2);
}

function formatDate(value) {
  const locale = currentLanguage === 'ar' ? 'ar-EG' : 'en-US';
  return new Date(value).toLocaleDateString(locale, {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

function findUserById(id) {
  return users.find((item) => item._id === id);
}

function generateUserId() {
  return `u${Date.now().toString().slice(-6)}`;
}

function fillUserIdInNextSteps(userId) {
  exerciseUserIdInput.value = userId;
  logUserIdInput.value = userId;
}

function resetFlowState() {
  flowState.create = false;
  flowState.exercise = false;
  flowState.logs = false;
}

function resetDemoData() {
  cloneSeedData();
  savePersistedData();
  lastCreatedUserInfo = null;
  hasPrintedResponse = false;
  resetFlowState();
  createUserForm.reset();
  exerciseForm.reset();
  logsForm.reset();
  refreshUsersPreview();
  renderCreatedUserHint();
  refreshFlowPanel();
  responseOutput.textContent = t('resetDone');
  refreshApiSimulator();
}

function getPreviewBaseUrl() {
  if (window.location.protocol === 'file:') {
    return 'https://your-exercise-tracker.com';
  }

  return window.location.origin;
}

function buildLogsQueryString() {
  const params = new URLSearchParams();

  if (fromInput.value) {
    params.set('from', fromInput.value);
  }

  if (toInput.value) {
    params.set('to', toInput.value);
  }

  if (limitInput.value) {
    params.set('limit', limitInput.value);
  }

  const query = params.toString();
  return query ? `?${query}` : '';
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const helper = document.createElement('textarea');
  helper.value = text;
  helper.setAttribute('readonly', '');
  helper.style.position = 'fixed';
  helper.style.left = '-9999px';
  document.body.appendChild(helper);
  helper.select();
  document.execCommand('copy');
  document.body.removeChild(helper);
}

function attachCopyHandler(button, getText) {
  button.addEventListener('click', async () => {
    const originalLabel = button.textContent;

    try {
      await copyTextToClipboard(getText());
      button.textContent = t('copied');
    } catch (error) {
      button.textContent = t('failed');
    }

    setTimeout(() => {
      button.textContent = originalLabel;
    }, 1000);
  });
}

function escapeSingleQuotes(value) {
  return value.replace(/'/g, "'\\''");
}

function buildCreateUserCurl(url) {
  const username = usernameInput.value.trim() || '{username}';
  return `curl -X POST '${url}' -H 'Content-Type: application/x-www-form-urlencoded' --data-urlencode 'username=${escapeSingleQuotes(username)}'`;
}

function buildAddExerciseCurl(url) {
  const description = (descriptionInput.value || '{description}').trim();
  const duration = (durationInput.value || '{duration}').trim();
  const date = (dateInput.value || '{yyyy-mm-dd}').trim();

  return `curl -X POST '${url}' -H 'Content-Type: application/x-www-form-urlencoded' --data-urlencode 'description=${escapeSingleQuotes(description)}' --data-urlencode 'duration=${escapeSingleQuotes(duration)}' --data-urlencode 'date=${escapeSingleQuotes(date)}'`;
}

function buildLogsCurl(url) {
  return `curl '${url}'`;
}

function renderCell(element, items) {
  element.textContent = '';

  if (!items.length) {
    const emptyChip = document.createElement('span');
    emptyChip.className = 'chip chip-muted';
    emptyChip.textContent = t('none');
    element.appendChild(emptyChip);
    return;
  }

  items.forEach((item) => {
    const chip = document.createElement('span');
    chip.className = 'chip';
    chip.textContent = item;
    element.appendChild(chip);
  });
}

function refreshEndpointBreakdown() {
  const exerciseUserId = exerciseUserIdInput.value.trim() || `{${t('pathUserId')}}`;
  const logsUserId = logUserIdInput.value.trim() || `{${t('pathUserId')}}`;
  const queryItems = [];

  if (fromInput.value) {
    queryItems.push(`${t('queryFrom')}=${fromInput.value}`);
  }

  if (toInput.value) {
    queryItems.push(`${t('queryTo')}=${toInput.value}`);
  }

  if (limitInput.value) {
    queryItems.push(`${t('queryLimit')}=${limitInput.value}`);
  }

  renderCell(breakdownCreatePath, []);
  renderCell(breakdownCreateQuery, []);
  renderCell(breakdownExercisePath, [`${t('pathUserId')}=${exerciseUserId}`]);
  renderCell(breakdownExerciseQuery, []);
  renderCell(breakdownLogsPath, [`${t('pathUserId')}=${logsUserId}`]);
  renderCell(breakdownLogsQuery, queryItems);
}

function refreshApiSimulator() {
  const base = getPreviewBaseUrl();
  const username = usernameInput.value.trim() || '{username}';
  const exerciseUserId = exerciseUserIdInput.value.trim() || '{_id}';
  const logsUserId = logUserIdInput.value.trim() || '{_id}';
  const logsQuery = buildLogsQueryString();
  const createUrl = `${base}/api/users`;
  const exerciseUrl = `${base}/api/users/${exerciseUserId}/exercises`;
  const logsUrl = `${base}/api/users/${logsUserId}/logs${logsQuery}`;

  simCreateUrl.textContent = createUrl;
  simExerciseUrl.textContent = exerciseUrl;
  simLogsUrl.textContent = logsUrl;

  apiSimulatorOutput.textContent = [
    `POST ${createUrl}`,
    `${t('bodyLabel')}: username=${username}`,
    '',
    `POST ${exerciseUrl}`,
    `${t('bodyLabel')}: description={description}&duration={duration}&date={yyyy-mm-dd}`,
    '',
    `GET ${logsUrl}`
  ].join('\n');

  refreshEndpointBreakdown();
}

createUserForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const username = document.getElementById('uname').value.trim();

  if (!username) {
    prettyPrint({ error: t('usernameRequired') });
    return;
  }

  const foundUser = users.find((item) => item.username.toLowerCase() === username.toLowerCase());

  if (foundUser) {
    fillUserIdInNextSteps(foundUser._id);
    lastCreatedUserInfo = {
      id: foundUser._id,
      username: foundUser.username,
      isExisting: true
    };
    flowState.create = true;
    renderCreatedUserHint();
    refreshFlowPanel();
    prettyPrint(foundUser);
    refreshApiSimulator();
    return;
  }

  const newUser = {
    _id: generateUserId(),
    username
  };

  users.push(newUser);
  savePersistedData();
  fillUserIdInNextSteps(newUser._id);
  lastCreatedUserInfo = {
    id: newUser._id,
    username: newUser.username,
    isExisting: false
  };
  flowState.create = true;
  renderCreatedUserHint();
  refreshFlowPanel();
  prettyPrint(newUser);
  refreshUsersPreview();
  createUserForm.reset();
  refreshApiSimulator();
});

exerciseForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const userId = exerciseUserIdInput.value.trim();
  const description = descriptionInput.value.trim();
  const duration = Number(durationInput.value);
  const dateValue = dateInput.value;

  const foundUser = findUserById(userId);
  if (!foundUser) {
    prettyPrint({ error: t('userNotFound') });
    return;
  }

  if (!description || Number.isNaN(duration) || duration <= 0) {
    prettyPrint({ error: t('descriptionDurationRequired') });
    return;
  }

  const normalizedDate = dateValue || new Date().toISOString().slice(0, 10);

  const newExercise = {
    _id: `e${Date.now().toString().slice(-6)}`,
    username: foundUser.username,
    description,
    duration,
    date: formatDate(normalizedDate),
    userId: foundUser._id
  };

  exercises.push({
    userId: foundUser._id,
    description,
    duration,
    date: normalizedDate
  });
  savePersistedData();
  flowState.exercise = true;
  refreshFlowPanel();

  prettyPrint(newExercise);
  exerciseForm.reset();
  logUserIdInput.value = userId;
  refreshApiSimulator();
});

logsForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const id = logUserIdInput.value.trim();
  const from = fromInput.value;
  const to = toInput.value;
  const limitRaw = limitInput.value;
  const limit = limitRaw ? Number(limitRaw) : undefined;

  const foundUser = findUserById(id);
  if (!foundUser) {
    prettyPrint({ error: t('userNotFound') });
    return;
  }

  let userExercises = exercises.filter((item) => item.userId === id);

  if (from && to) {
    userExercises = userExercises.filter((item) => item.date >= from && item.date <= to);
  }

  if (Number.isFinite(limit) && limit > 0) {
    userExercises = userExercises.slice(0, limit);
  }

  const log = userExercises.map((item) => ({
    description: item.description,
    duration: item.duration,
    date: formatDate(item.date)
  }));

  prettyPrint({
    username: foundUser.username,
    count: log.length,
    _id: foundUser._id,
    log
  });

  flowState.logs = true;
  refreshFlowPanel();

  logsForm.reset();
  refreshApiSimulator();
});

[
  usernameInput,
  exerciseUserIdInput,
  logUserIdInput,
  fromInput,
  toInput,
  limitInput
].forEach((input) => {
  input.addEventListener('input', refreshApiSimulator);
});

attachCopyHandler(copyCreateUrlButton, () => simCreateUrl.textContent || '');
attachCopyHandler(copyExerciseUrlButton, () => simExerciseUrl.textContent || '');
attachCopyHandler(copyLogsUrlButton, () => simLogsUrl.textContent || '');
attachCopyHandler(copyCreateCurlButton, () => buildCreateUserCurl(simCreateUrl.textContent || ''));
attachCopyHandler(copyExerciseCurlButton, () => buildAddExerciseCurl(simExerciseUrl.textContent || ''));
attachCopyHandler(copyLogsCurlButton, () => buildLogsCurl(simLogsUrl.textContent || ''));

if (themeToggleButton) {
  themeToggleButton.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
    localStorage.setItem(themeStorageKey, nextTheme);
  });
}

if (languageToggleButton) {
  languageToggleButton.addEventListener('click', () => {
    const nextLanguage = currentLanguage === 'en' ? 'ar' : 'en';
    applyLanguage(nextLanguage);
    localStorage.setItem(languageStorageKey, nextLanguage);
  });
}

if (resetDataButton) {
  resetDataButton.addEventListener('click', () => {
    resetDemoData();
  });
}

initializeTheme();
loadPersistedData();
initializeLanguage();
refreshUsersPreview();
refreshApiSimulator();
