"use strict";

const get = id => document.getElementById(id);
const sampleDate = "2026-11-30";
const sampleEnd = "2026-12-06";
const recordKey = "rhythm-journal-v2";
const weekdays = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];
const fullDate = new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", year: "numeric" });
const shortDate = new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long" });
const monthDate = new Intl.DateTimeFormat("ru-RU", { month: "long", year: "numeric" });
const weekDay = new Intl.DateTimeFormat("ru-RU", { weekday: "long" });
const asDate = key => new Date(key + "T12:00:00");
const dateKey = date => [date.getFullYear(), ...[date.getMonth() + 1, date.getDate()].map(n => String(n).padStart(2, "0"))].join("-");
const today = () => dateKey(new Date());
const moveDay = (key, count) => {
  const date = asDate(key);
  date.setDate(date.getDate() + count);
  return dateKey(date);
};
const monday = key => moveDay(key, -((asDate(key).getDay() + 6) % 7));
const firstDay = key => key.slice(0, 7) + "-01";
const idFor = () => globalThis.crypto?.randomUUID?.() ?? Date.now().toString(36) + Math.random().toString(36).slice(2);
const blank = () => ({ days: {}, weeks: {} });
const newTask = (name, time, plan, fact, category, priority, done) => ({
  id: idFor(), name, time, plan, fact, category, priority, done,
});
function example() {
  const data = blank();
  data.days[sampleDate] = {
    tasks: [
      newTask("Практика по программированию", "09:30", "60", "55", "Учёба", true, true),
      newTask("Сверить требования к заданию", "11:00", "25", "20", "Учёба", true, true),
      newTask("Обед и прогулка", "12:30", "45", "45", "Отдых", false, true),
      newTask("Обновить план проекта", "15:00", "45", "", "Проект", true, false),
      newTask("Резерв на переносы", "16:00", "30", "", "Резерв", false, false),
    ],
    reflection: "Проверил две задачи по программированию и нашёл ошибку в цикле. Завтра начну с разбора третьей задачи.",
    sleep: "7.5", movement: "25", energy: "4",
  };
  data.days["2026-12-01"] = {
    tasks: [newTask("Разобрать третью задачу", "10:00", "45", "40", "Учёба", true, true),
      newTask("Собрать примеры для защиты", "16:00", "50", "", "Проект", true, false)],
    reflection: "Записал два варианта решения и выбрал тот, который проще проверить.",
    sleep: "8", movement: "30", energy: "4",
  };
  data.days["2026-12-03"] = {
    tasks: [newTask("Решить задачи 4–6", "15:00", "75", "", "Учёба", true, false)],
  };
  data.days[sampleEnd] = {
    tasks: [newTask("Проверить решения и подвести итог", "17:00", "45", "", "Учёба", true, false)],
  };
  data.weeks[sampleDate] = {
    goal: "К воскресенью решить и проверить 8 задач по программированию.",
    steps: "1. Разобрать первые три задачи.\n2. Решить задачи 4–8.\n3. Проверить решения на примерах.",
    reward: "Вечер для хобби",
    review: "",
  };
  return data;
}
function migrate() {
  const data = blank();
  const old = JSON.parse(localStorage.getItem("rhythm-course-v1") || "null");
  for (const [date, value] of Object.entries(old?.days ?? {})) {
    data.days[date] = {
      tasks: [1, 2, 3].filter(n => value["task" + n]?.trim()).map(n => {
        const raw = value["task" + n];
        const time = raw.match(/^([01]\d|2[0-3]):[0-5]\d/)?.[0] ?? "";
        return newTask(raw, time, value["plan" + n] ?? "", value["fact" + n] ?? "", "Учёба", true, Boolean(value["done" + n]));
      }),
      reflection: [value.win, value.buffer].filter(Boolean).join("\n"),
      sleep: value.sleep, movement: value.walk, energy: value.well,
    };
  }
  for (const [date, value] of Object.entries(old?.weeks ?? {})) {
    data.weeks[date] = { goal: value["week-goal"], steps: value["week-review"] };
  }
  return data;
}
let storageAvailable = true;
let personal = blank();
let showingSample = true;
try {
  const saved = JSON.parse(localStorage.getItem(recordKey) || "null");
  personal = saved?.data ?? migrate();
  showingSample = saved?.showingSample ?? true;
} catch {
  storageAvailable = false;
}
let demo = example();
let selected = showingSample ? sampleDate : today();
let calendarMonth = firstDay(selected);
let view = "day";
let editingId = null;
let editingDate = null;
const data = () => showingSample ? demo : personal;
const days = () => data().days;
const weeks = () => data().weeks;
const dayRecord = (date = selected) => days()[date] ?? { tasks: [] };
const ensureDay = date => days()[date] ??= { tasks: [] };
const weekRecord = () => weeks()[monday(selected)] ?? {};
const weekKeys = () => weekdays.map((_, i) => moveDay(monday(selected), i));
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let entranceAnimations = [];

function cancelEntrance() {
  entranceAnimations.forEach(animation => animation.cancel());
  entranceAnimations = [];
}
function enter(elements, stagger = 0) {
  cancelEntrance();
  if (reducedMotion.matches) return;
  entranceAnimations = [...elements].map((element, index) => element.animate(
    [
      { opacity: 0, transform: "translateY(8px)" },
      { opacity: 1, transform: "translateY(0)" },
    ],
    { duration: 220, delay: stagger * index, easing: "ease-out", fill: "backwards" },
  ));
}
reducedMotion.addEventListener("change", cancelEntrance);

function persist() {
  try {
    localStorage.setItem(recordKey, JSON.stringify({ data: personal, showingSample }));
  } catch {
    storageAvailable = false;
  }
  get("save-label").textContent = showingSample ? "Изменения только в примере" :
    storageAvailable ? "Сохранено в браузере" : "Сохранение недоступно";
}
function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== undefined) node.textContent = content;
  return node;
}
function button(className, content, onClick) {
  const node = element("button", className, content);
  node.type = "button";
  node.addEventListener("click", onClick);
  return node;
}
function selectDate(key, nextView = view, contextChanged = false) {
  const changed = selected !== key || view !== nextView || contextChanged;
  selected = key;
  calendarMonth = firstDay(key);
  view = nextView;
  setMobileCalendar(false);
  render();
  if (changed) enter([get(view + "-view")]);
}
function setMobileCalendar(open) {
  get("calendar-panel").classList.toggle("calendar-open", open);
  get("calendar-toggle").setAttribute("aria-expanded", String(open));
  get("calendar-toggle").textContent = open ? "Закрыть календарь" : "Открыть календарь";
}
function dayButton(key, className, content, nextView = view) {
  const node = button(className, content, () => selectDate(key, nextView));
  node.setAttribute("aria-label", fullDate.format(asDate(key)));
  if (key === selected) node.setAttribute("aria-current", "date");
  return node;
}
function renderCalendar() {
  const month = asDate(calendarMonth);
  get("month-label").textContent = monthDate.format(month).replace(/ г\.$/, "");
  const start = monday(calendarMonth);
  const labels = weekdays.map(label => element("span", "", label));
  const dates = Array.from({ length: 42 }, (_, i) => {
    const key = moveDay(start, i);
    const css = [firstDay(key) !== calendarMonth ? "other-month" : "", days()[key] ? "has-data" : ""].join(" ");
    return dayButton(key, css, asDate(key).getDate());
  });
  get("calendar-grid").replaceChildren(...labels, ...dates);
}
function renderStrip() {
  get("week-strip").replaceChildren(...weekKeys().map((key, i) => {
    const node = dayButton(key, "");
    node.append(element("span", "weekday", weekdays[i]), element("b", "", asDate(key).getDate()));
    return node;
  }));
}
function timeCaption(task) {
  return [
    task.plan !== "" ? "План " + task.plan + " мин" : "",
    task.fact !== "" ? "факт " + task.fact + " мин" : "",
  ].filter(Boolean).join(" · ");
}
function editTask(task, scheduled = false) {
  editingId = task?.id ?? null;
  editingDate = selected;
  get("dialog-title").textContent = task ? "Редактировать задачу" : "Новая задача";
  get("task-name").value = task?.name ?? "";
  get("task-date").value = selected;
  get("task-start").value = task?.time ?? (scheduled ? "09:00" : "");
  get("task-plan").value = task?.plan ?? "";
  get("task-fact").value = task?.fact ?? "";
  get("task-category").value = task?.category ?? "Учёба";
  get("task-priority").checked = task?.priority ?? (!scheduled && dayRecord().tasks.filter(item => item.priority).length < 3);
  get("delete-task").hidden = !task;
  get("task-error").hidden = true;
  get("task-name").setCustomValidity("");
  get("task-dialog").showModal();
  get("task-name").focus();
}
function renderAgenda(tasks) {
  const timed = tasks.filter(task => task.time).sort((a, b) => a.time.localeCompare(b.time));
  const rows = timed.map(task => {
    const row = element("div", "agenda-row");
    const control = button("agenda-item", undefined, () => editTask(task));
    control.dataset.category = task.category;
    const description = element("span");
    description.append(element("strong", "", task.name), element("span", "meta", timeCaption(task) || "Длительность не указана"));
    control.append(description, element("span", "tag", task.category));
    row.append(element("time", "agenda-time", task.time), control);
    return row;
  });
  get("agenda-list").replaceChildren(...(rows.length ? rows : [element("p", "empty", "Добавь задачу с временем, чтобы она появилась в расписании.")]));
}
function updateProgress(tasks) {
  const priorities = tasks.filter(task => task.priority);
  const completed = priorities.filter(task => task.done).length;
  get("task-count").textContent = priorities.length ? "Выполнено " + completed + " из " + priorities.length + " приоритетов" : "Выбери до трёх важных дел";
  const progress = get("day-progress");
  progress.max = priorities.length || 1;
  progress.value = completed;
  get("day-progress-fill").style.width = (completed / progress.max * 100) + "%";
}
function renderTasks(tasks) {
  const sorted = [...tasks].sort((a, b) => Number(b.priority) - Number(a.priority));
  updateProgress(tasks);
  const rows = sorted.map(task => {
    const row = element("div", "task-row" + (task.done ? " completed" : ""));
    const check = element("input", "task-check");
    check.type = "checkbox";
    check.checked = task.done;
    check.setAttribute("aria-label", "Выполнено · " + task.name);
    const control = button("task-title", undefined, () => editTask(task));
    const text = [task.priority ? "Приоритет" : task.category, timeCaption(task)].filter(Boolean).join(" · ");
    control.append(element("strong", "", task.name), element("span", "meta", text));
    check.addEventListener("change", () => {
      task.done = check.checked;
      row.classList.toggle("completed", task.done);
      updateProgress(tasks);
      persist();
    });
    row.append(check, control);
    return row;
  });
  get("task-list").replaceChildren(...(rows.length ? rows : [element("p", "empty", "На этот день пока нет задач.")]));
}
function renderDay() {
  const record = dayRecord();
  renderAgenda(record.tasks);
  renderTasks(record.tasks);
  get("day-goal").value = weekRecord().goal ?? "";
  get("goal-range").textContent = shortDate.format(asDate(monday(selected))) + " — " + shortDate.format(asDate(moveDay(monday(selected), 6)));
  ["reflection", "sleep", "movement", "energy"].forEach(id => { get(id).value = record[id] ?? ""; });
}
function renderWeek() {
  const record = weekRecord();
  ["goal", "steps", "reward", "review"].forEach(id => { get("week-" + id).value = record[id] ?? ""; });
  const keys = weekKeys();
  const tasks = keys.flatMap(key => dayRecord(key).tasks);
  const totalTime = field => tasks.reduce((sum, task) => sum + (Number(task[field]) || 0), 0);
  get("week-stat").textContent = "Выполнено " + tasks.filter(item => item.done).length + " из " + tasks.length + " · план " + totalTime("plan") + " мин · факт " + totalTime("fact") + " мин";
  get("week-overview").replaceChildren(...keys.map((key, i) => {
    const count = dayRecord(key).tasks.length;
    const node = dayButton(key, "week-day", undefined, "day");
    node.append(element("strong", "", weekdays[i] + " · " + asDate(key).getDate()), element("span", "", count ? "Задач: " + count : "Нет задач"));
    return node;
  }));
}
function render() {
  const weekly = view === "week";
  get("date-eyebrow").hidden = weekly;
  get("date-eyebrow").textContent = fullDate.format(asDate(selected));
  get("date-title").textContent = weekly ? shortDate.format(asDate(monday(selected))) + " — " + shortDate.format(asDate(moveDay(monday(selected), 6))) :
    weekDay.format(asDate(selected)).replace(/^./, char => char.toUpperCase());
  get("save-label").textContent = showingSample ? "Изменения только в примере" : storageAvailable ? "Сохраняется в браузере" : "Сохранение недоступно";
  get("sample-toggle").setAttribute("aria-pressed", String(showingSample));
  get("personal-toggle").setAttribute("aria-pressed", String(!showingSample));
  get("period-prev").setAttribute("aria-label", weekly ? "Предыдущая неделя" : "Предыдущий день");
  get("period-next").setAttribute("aria-label", weekly ? "Следующая неделя" : "Следующий день");
  document.querySelectorAll("[data-view]").forEach(item => item.setAttribute("aria-pressed", String(item.dataset.view === view)));
  get("day-view").hidden = weekly;
  get("week-view").hidden = !weekly;
  renderCalendar();
  renderStrip();
  if (weekly) renderWeek();
  else renderDay();
}
function shiftCalendar(delta) {
  const current = asDate(calendarMonth);
  current.setMonth(current.getMonth() + delta);
  calendarMonth = dateKey(current);
  renderCalendar();
}
function switchContext(exampleMode) {
  const contextChanged = showingSample !== exampleMode;
  showingSample = exampleMode;
  if (exampleMode) demo = example();
  persist();
  selectDate(showingSample ? sampleDate : today(), view, contextChanged);
}
get("sample-toggle").addEventListener("click", () => switchContext(true));
get("personal-toggle").addEventListener("click", () => switchContext(false));
get("month-prev").addEventListener("click", () => shiftCalendar(-1));
get("month-next").addEventListener("click", () => shiftCalendar(1));
get("calendar-toggle").addEventListener("click", event => setMobileCalendar(event.currentTarget.getAttribute("aria-expanded") !== "true"));
get("period-prev").addEventListener("click", () => selectDate(moveDay(selected, view === "week" ? -7 : -1)));
get("period-next").addEventListener("click", () => selectDate(moveDay(selected, view === "week" ? 7 : 1)));
get("today").addEventListener("click", () => selectDate(today()));
document.querySelectorAll("[data-view]").forEach(item => item.addEventListener("click", () => selectDate(selected, item.dataset.view)));
get("primary-add").addEventListener("click", () => editTask());
get("add-agenda").addEventListener("click", () => editTask(undefined, true));
get("add-priority").addEventListener("click", () => editTask());
["close-dialog", "cancel-task"].forEach(id => get(id).addEventListener("click", () => get("task-dialog").close()));
get("task-name").addEventListener("input", event => event.target.setCustomValidity(""));
get("task-form").addEventListener("submit", event => {
  event.preventDefault();
  const nameInput = get("task-name");
  const name = nameInput.value.trim();
  if (!name) {
    nameInput.setCustomValidity("Введите название задачи.");
    nameInput.reportValidity();
    return;
  }
  const target = get("task-date").value;
  const existing = dayRecord(editingDate).tasks.find(task => task.id === editingId);
  const priority = get("task-priority").checked;
  if (priority && dayRecord(target).tasks.filter(task => task.priority && task.id !== editingId).length >= 3) {
    get("task-error").textContent = "На выбранную дату уже есть три приоритета. Сними отметку или выбери другой день.";
    get("task-error").hidden = false;
    get("task-priority").focus();
    return;
  }
  const task = {
    id: editingId ?? idFor(), name, time: get("task-start").value,
    plan: get("task-plan").value, fact: get("task-fact").value, category: get("task-category").value,
    priority, done: existing?.done ?? false,
  };
  if (existing && target === editingDate) {
    const tasks = ensureDay(target).tasks;
    tasks.splice(tasks.findIndex(item => item.id === editingId), 1, task);
  } else {
    if (existing) days()[editingDate].tasks = dayRecord(editingDate).tasks.filter(item => item.id !== editingId);
    ensureDay(target).tasks.push(task);
  }
  persist();
  get("task-dialog").close();
  selectDate(target);
});
get("delete-task").addEventListener("click", () => {
  days()[editingDate].tasks = dayRecord(editingDate).tasks.filter(task => task.id !== editingId);
  persist();
  get("task-dialog").close();
  render();
});
["reflection", "sleep", "movement", "energy"].forEach(id => {
  get(id).addEventListener("input", event => {
    if (!event.target.validity.valid) return;
    const first = !days()[selected];
    ensureDay(selected)[id] = event.target.value;
    persist();
    if (first) renderCalendar();
  });
});
["day-goal", "week-goal", "week-steps", "week-reward", "week-review"].forEach(id => {
  get(id).addEventListener("input", event => {
    const field = id.split("-")[1];
    (weeks()[monday(selected)] ??= {})[field] = event.target.value;
    persist();
  });
});
get("download").addEventListener("click", () => {
  const rows = [["Дата","Цель недели","Шаги к цели","Награда","Итог недели","Задача","Категория","Начало","План, мин","Факт, мин","Приоритет","Выполнено","Итог дня","Сон, ч","Движение, мин","Энергия"]];
  const keys = [...new Set([...Object.keys(days()), ...Object.keys(weeks())])].sort();
  keys.forEach(key => {
    const record = dayRecord(key);
    const week = weeks()[monday(key)] ?? {};
    for (const task of record.tasks.length ? record.tasks : [{}]) {
      rows.push([key, week.goal, week.steps, week.reward, week.review, task.name, task.category, task.time,
        task.plan, task.fact, task.priority ? "Да" : "", task.done ? "Да" : "", record.reflection, record.sleep, record.movement, record.energy]);
    }
  });
  const csv = rows.map(row => row.map(value => {
    const content = String(value ?? "");
    return '"' + (/^\s*[=+@-]/.test(content) ? "'" : "") + content.replaceAll('"', '""') + '"';
  }).join(";")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
  const link = element("a");
  link.href = url;
  link.download = showingSample ? "Ритм недели — пример.csv" : "Ритм недели.csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 2500);
});
render();
enter(get("day-view").querySelectorAll(".panel"), 50);
