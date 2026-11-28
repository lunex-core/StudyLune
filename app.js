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


// PHASE 2 — Theme Studio
const themePresets = {
  'dark-academia': {bg:'#160e0d',surface:'#211513',surface2:'#2b1b18',line:'#65463a',gold:'#c7a17d',goldSoft:'#e0c3a8',text:'#f0e4d8',muted:'#b49b8b',font:'Cormorant Garamond'},
  'dreamy-academia': {bg:'#f0eaf4',surface:'#fff9fc',surface2:'#e8dced',line:'#d4bfdc',gold:'#9273a7',goldSoft:'#705681',text:'#46384d',muted:'#88758f',font:'Cormorant Garamond'},
  'coquette': {bg:'#f8edf0',surface:'#fff8f8',surface2:'#f1dfe4',line:'#e4c4ce',gold:'#b77e91',goldSoft:'#986477',text:'#573f49',muted:'#9c7f89',font:'Cormorant Garamond'},
  'minimal-academia': {bg:'#eee9df',surface:'#faf7f0',surface2:'#e6dfd2',line:'#d0c5b5',gold:'#88745d',goldSoft:'#655442',text:'#39352f',muted:'#83796b',font:'Georgia'},
  'enchanted-forest': {bg:'#101b16',surface:'#19271f',surface2:'#24372b',line:'#45614c',gold:'#c1a66b',goldSoft:'#dfc991',text:'#e7eadc',muted:'#a2b09b',font:'Cormorant Garamond'},
  'celestial-night': {bg:'#101426',surface:'#191f36',surface2:'#252d4a',line:'#465078',gold:'#b7b4e0',goldSoft:'#ded9f4',text:'#e9e8f6',muted:'#a6a8c7',font:'Cormorant Garamond'}
};
const themeNames = Object.keys(themePresets);
const $ = id => document.getElementById(id);
let currentTheme = 'dark-academia';
let customPresets = JSON.parse(localStorage.getItem('studylune-custom-themes') || '[]');
function applyTheme(name, custom = null) {
  const preset = custom || themePresets[name] || themePresets['dark-academia'];
  currentTheme = name;
  document.body.dataset.theme = themeNames.includes(name) ? name : 'dark-academia';
  const root = document.documentElement;
  root.style.setProperty('--bg', preset.bg); root.style.setProperty('--surface', preset.surface); root.style.setProperty('--surface2', preset.surface2);
  root.style.setProperty('--line', preset.line); root.style.setProperty('--gold', preset.gold); root.style.setProperty('--gold-soft', preset.goldSoft || preset.gold);
  root.style.setProperty('--text', preset.text); root.style.setProperty('--muted', preset.muted); root.style.setProperty('--accent', preset.accent || preset.gold);
  root.style.setProperty('--font-display', `"${preset.font || 'Cormorant Garamond'}",serif`);
  if (preset.background === 'none') document.body.dataset.background = 'none'; else document.body.dataset.background = 'theme';
  document.body.classList.toggle('no-ornaments', preset.decorations === 'off');
  document.querySelector('.sidebar')?.classList.remove('compact','glass');
  if (preset.sidebar === 'compact') document.querySelector('.sidebar')?.classList.add('compact');
  if (preset.sidebar === 'glass') document.querySelector('.sidebar')?.classList.add('glass');
  $('accentColor').value = preset.gold; $('backgroundColor').value = preset.bg; $('textColor').value = preset.text;
  $('fontChoice').value = preset.font || 'Cormorant Garamond'; $('sidebarStyle').value = preset.sidebar || 'solid';
  $('decorChoice').value = preset.decorations || 'on'; $('backgroundChoice').value = preset.background || 'theme';
  document.querySelectorAll('.theme-card').forEach(card => card.classList.toggle('selected', card.dataset.theme === name));
  localStorage.setItem('studylune-theme-settings', JSON.stringify({name,preset}));
}
function readControls() {
  const base = themePresets[currentTheme] || themePresets['dark-academia'];
  return {...base, gold:$('accentColor').value, bg:$('backgroundColor').value, text:$('textColor').value, font:$('fontChoice').value, sidebar:$('sidebarStyle').value, decorations:$('decorChoice').value, background:$('backgroundChoice').value};
}
function refreshPresets() {
  const select = $('presetList'); select.innerHTML = '';
  if (!customPresets.length) { const option=document.createElement('option'); option.value=''; option.textContent='No custom presets yet'; select.append(option); return; }
  customPresets.forEach((p,i)=>{const option=document.createElement('option');option.value=String(i);option.textContent=p.name;select.append(option);});
  localStorage.setItem('studylune-custom-themes',JSON.stringify(customPresets));
}
function liveUpdate(){const p=readControls();applyTheme(currentTheme,p);}
document.querySelectorAll('.theme-card').forEach(card=>card.addEventListener('click',()=>applyTheme(card.dataset.theme)));
['accentColor','backgroundColor','textColor','fontChoice','sidebarStyle','decorChoice','backgroundChoice'].forEach(id=>$(id).addEventListener('input',liveUpdate));
$('savePreset').addEventListener('click',()=>{const name=prompt('Name your theme preset:','My StudyLune Theme');if(!name||!name.trim())return;customPresets.push({name:name.trim(),settings:readControls()});refreshPresets();$('presetList').value=String(customPresets.length-1);alert('Your custom theme has been saved in this browser.');});
$('applyPreset').addEventListener('click',()=>{const p=customPresets[Number($('presetList').value)];if(!p)return alert('Choose a saved preset first.');applyTheme('custom',p.settings);});
$('renamePreset').addEventListener('click',()=>{const i=Number($('presetList').value);if(!customPresets[i])return alert('Choose a saved preset first.');const name=prompt('New preset name:',customPresets[i].name);if(name&&name.trim()){customPresets[i].name=name.trim();refreshPresets();$('presetList').value=String(i);}});
$('duplicatePreset').addEventListener('click',()=>{const p=customPresets[Number($('presetList').value)];if(!p)return alert('Choose a saved preset first.');const name=prompt('Name the duplicated preset:',p.name+' copy');if(name&&name.trim()){customPresets.push({name:name.trim(),settings:{...p.settings}});refreshPresets();$('presetList').value=String(customPresets.length-1);}});
$('deletePreset').addEventListener('click',()=>{const i=Number($('presetList').value);if(!customPresets[i])return alert('Choose a saved preset first.');if(confirm(`Delete “${customPresets[i].name}”?`)){customPresets.splice(i,1);refreshPresets();}});
$('resetTheme').addEventListener('click',()=>{applyTheme('dark-academia');});
refreshPresets();
try { const saved=JSON.parse(localStorage.getItem('studylune-theme-settings')||'null'); if(saved?.preset) applyTheme(saved.name,saved.preset); else applyTheme('dark-academia'); } catch { applyTheme('dark-academia'); }
