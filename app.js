const navButtons = [...document.querySelectorAll(".nav-item[data-page]")];
const pages = [...document.querySelectorAll(".page-view")];
const crumb = document.getElementById("crumb");
const sidebar = document.getElementById("sidebar");

function showPage(pageName) {
  pages.forEach(page => page.classList.toggle("active", page.id === `page-${pageName}`));
  navButtons.forEach(button => button.classList.toggle("active", button.dataset.page === pageName));
  const active = navButtons.find(button => button.dataset.page === pageName);
  crumb.textContent = active ? active.textContent.trim().toUpperCase() : pageName.toUpperCase();
  sidebar.classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

navButtons.forEach(button => button.addEventListener("click", () => showPage(button.dataset.page)));
document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => showPage(button.dataset.go));
});
document.getElementById("menuToggle").addEventListener("click", () => sidebar.classList.toggle("open"));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") sidebar.classList.remove("open");
});

// StudyLune Phase 2 — persistent Theme Studio
const themePresets = {
  dark: { bg:'#160e0d', accent:'#c7a17d', text:'#f0e4d8' },
  dreamy: { bg:'#f1ebf7', accent:'#8e79b5', text:'#40364d' },
  coquette: { bg:'#f8edf0', accent:'#b8798d', text:'#503b43' },
  minimal: { bg:'#eeeae1', accent:'#82745f', text:'#38352f' },
  forest: { bg:'#101c17', accent:'#b9a16a', text:'#e5eadc' },
  celestial: { bg:'#0e1428', accent:'#b1b4df', text:'#e8e9f7' }
};
const themeNames = {dark:'Dark Academia',dreamy:'Dreamy Academia',coquette:'Coquette',minimal:'Minimal Academia',forest:'Enchanted Forest',celestial:'Celestial Night'};
const defaultIcons = [...document.querySelectorAll('.nav-item[data-page] span')].map(el => el.textContent);
const iconSets = {
  ornate:['⌂','▦','▤','◷','♜','↗','✎','⚙'],
  simple:['⌂','▦','▣','◷','◇','↗','✎','⚙'],
  minimal:['•','•','•','•','•','•','•','•']
};
const $ = id => document.getElementById(id);
const settingsControls = ['bgColor','accentColor','textColor','fontChoice','iconChoice','textureChoice','spacingChoice','decorationChoice'];
let customPresets = [];
let currentTheme = 'dark';
let currentSettings = { ...themePresets.dark, font:'classic', icons:'ornate', texture:'glow', spacing:'comfortable', decorations:'on' };

function setThemeVars(settings) {
  const root = document.body;
  root.style.setProperty('--bg', settings.bg);
  root.style.setProperty('--gold', settings.accent);
  root.style.setProperty('--gold-soft', settings.accent);
  root.style.setProperty('--text', settings.text);
  const preview = document.querySelector('.preview-window');
  if (preview) {
    preview.style.setProperty('--preview-bg', settings.bg);
    preview.style.setProperty('--preview-accent', settings.accent);
    preview.style.setProperty('--preview-text', settings.text);
  }
}
function applySettings(settings, theme = currentTheme) {
  currentSettings = { ...settings };
  currentTheme = theme;
  document.body.dataset.theme = theme;
  document.body.classList.remove('font-modern','font-literary','font-soft','spacing-compact','decorations-off','texture-stars','texture-paper','texture-plain');
  if (settings.font && settings.font !== 'classic') document.body.classList.add(`font-${settings.font}`);
  if (settings.spacing === 'compact') document.body.classList.add('spacing-compact');
  if (settings.decorations === 'off') document.body.classList.add('decorations-off');
  if (settings.texture && settings.texture !== 'glow') document.body.classList.add(`texture-${settings.texture}`);
  setThemeVars(settings);
  settingsControls.forEach(id => { if ($(id)) $(id).value = ({bgColor:settings.bg,accentColor:settings.accent,textColor:settings.text,fontChoice:settings.font,iconChoice:settings.icons,textureChoice:settings.texture,spacingChoice:settings.spacing,decorationChoice:settings.decorations})[id] || $(id).value; });
  document.querySelectorAll('[data-theme-choice]').forEach(card => card.classList.toggle('selected', card.dataset.themeChoice === theme));
  const navIcons = document.querySelectorAll('.nav-item[data-page] span');
  const chosenIcons = iconSets[settings.icons] || iconSets.ornate;
  navIcons.forEach((icon,index) => { icon.textContent = chosenIcons[index] || defaultIcons[index] || '✦'; });
  try { localStorage.setItem('studylune-theme-settings', JSON.stringify({theme,settings})); } catch(e) { console.warn('Theme settings could not be saved.',e); }
}
function loadThemeSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem('studylune-theme-settings') || 'null');
    if (saved?.settings) applySettings(saved.settings, saved.theme || 'dark');
    customPresets = JSON.parse(localStorage.getItem('studylune-custom-presets') || '[]');
  } catch(e) { console.warn('Could not load saved themes.',e); }
  renderPresets();
}
function renderPresets() {
  const host = $('presetList');
  if (!host) return;
  if (!customPresets.length) { host.innerHTML = '<p class="preset-empty">Your custom themes will appear here. Save a look you love to keep it.</p>'; return; }
  host.innerHTML = customPresets.map((preset,index) => `<div class="preset-row"><div><strong>${escapeHTML(preset.name)}</strong><div class="preset-swatches" style="display:flex;gap:4px;margin-top:5px"><i style="width:15px;height:7px;border-radius:8px;background:${preset.settings.bg}"></i><i style="width:15px;height:7px;border-radius:8px;background:${preset.settings.accent}"></i><i style="width:15px;height:7px;border-radius:8px;background:${preset.settings.text}"></i></div></div><div class="preset-actions"><button data-preset-action="apply" data-index="${index}">Apply</button><button data-preset-action="rename" data-index="${index}">Rename</button><button data-preset-action="duplicate" data-index="${index}">Copy</button><button data-preset-action="delete" data-index="${index}">Delete</button></div></div>`).join('');
}
function escapeHTML(value) { return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char])); }
function savePresets() { try { localStorage.setItem('studylune-custom-presets', JSON.stringify(customPresets)); } catch(e) { alert('Your browser could not save this preset.'); } }
function getControlSettings() { return {bg:$('bgColor').value,accent:$('accentColor').value,text:$('textColor').value,font:$('fontChoice').value,icons:$('iconChoice').value,texture:$('textureChoice').value,spacing:$('spacingChoice').value,decorations:$('decorationChoice').value}; }

document.querySelectorAll('[data-theme-choice]').forEach(card => card.addEventListener('click', () => {
  const name = card.dataset.themeChoice;
  applySettings({...themePresets[name],font:currentSettings.font,icons:currentSettings.icons,texture:currentSettings.texture,spacing:currentSettings.spacing,decorations:currentSettings.decorations}, name);
}));
settingsControls.forEach(id => { if ($(id)) $(id).addEventListener('input', () => applySettings(getControlSettings(), currentTheme)); });
$('savePreset')?.addEventListener('click', () => {
  const name = prompt('Give your theme a name:');
  if (!name?.trim()) return;
  customPresets.push({name:name.trim(),settings:getControlSettings()}); savePresets(); renderPresets();
});
$('presetList')?.addEventListener('click', event => {
  const button = event.target.closest('[data-preset-action]'); if (!button) return;
  const index = Number(button.dataset.index), preset = customPresets[index]; if (!preset) return;
  const action = button.dataset.presetAction;
  if (action === 'apply') applySettings(preset.settings, 'custom');
  if (action === 'rename') { const name = prompt('Rename this preset:',preset.name); if (name?.trim()) { preset.name=name.trim(); savePresets(); renderPresets(); } }
  if (action === 'duplicate') { const name = prompt('Name your copied preset:',`${preset.name} copy`); if (name?.trim()) { customPresets.push({name:name.trim(),settings:{...preset.settings}}); savePresets(); renderPresets(); } }
  if (action === 'delete' && confirm(`Delete “${preset.name}”?`)) { customPresets.splice(index,1); savePresets(); renderPresets(); }
});
$('resetTheme')?.addEventListener('click', () => {
  if (!confirm('Reset the appearance to Dark Academia defaults? Your saved custom presets will stay.')) return;
  applySettings({...themePresets.dark,font:'classic',icons:'ornate',texture:'glow',spacing:'comfortable',decorations:'on'},'dark');
});
loadThemeSettings();
