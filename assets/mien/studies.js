const $ = selector => document.querySelector(selector);
const choices = [...document.querySelectorAll('input[name=mark]')];
const toggles = document.querySelectorAll('nav button');
const dialog = $('dialog');
const frame = $('iframe');
const download = $('a[download]');
let selected = choices[0];
let swapped = false;
let allMarks = false;
let zh = false;

const symbol = choice => choice.parentElement.querySelector('.symbol').src;
function word(choice, kind) {
  const slanted = ['a', 'd'].includes(choice.value) !== swapped;
  return new URL((slanted ? 'stencil-' : 'circuit-') + kind + '.svg', location.href).href;
}

function updatePairings() {
  const language = zh ? 'zh' : 'en';
  document.body.classList.toggle('zh', zh);
  $('#language').textContent = zh ? 'EN' : '繁中';
  $('#language').lang = zh ? 'en' : 'zh-HK';
  for (const button of [$('#swap'), $('#swapLive')]) {
    button.setAttribute('aria-pressed', String(swapped));
  }
  for (const input of choices) {
    const label = input.parentElement;
    const type = label.querySelector('.word');
    if (!type) continue;
    type.src = word(input, language);
    type.alt = zh ? '麵仔開工' : 'NoodleDoStuff';
    type.lang = zh ? 'zh-HK' : 'en';
    label.querySelector('.scene img').src = word(input, 'title');
    label.querySelector('.scene span').textContent = zh ? '技術總監及影像創作人' : 'Technical Director & Filmmaker';
  }
}

// Preview other combinations without changing the main lobby.
function previewHeader() {
  const doc = frame.contentDocument;
  const mark = doc?.querySelector('.noodle-mark');
  if (!mark) return;
  const isChinese = doc.documentElement.lang.startsWith('zh');
  if (!doc.getElementById('study')) {
    const style = doc.createElement('link');
    style.id = 'study';
    style.rel = 'stylesheet';
    style.href = new URL('preview.css?v=type-2', location.href);
    doc.head.append(style);
  }
  mark.src = symbol(selected);
  doc.documentElement.style.setProperty('--study-mark', 'url("' + mark.src + '")');
  doc.querySelector('.commander strong img').src = word(selected, isChinese ? 'zh' : 'en');
  doc.querySelector('.identity h1 img').src = word(selected, 'title');
}

function select(choice) {
  selected = choice;
  choice.checked = true;
  download.href = symbol(choice);
  if (allMarks) {
    for (const row of document.querySelectorAll('.signatures div')) {
      row.querySelector('.symbol').src = download.href;
      row.querySelector('.word').src = word(choice, row.lang ? 'zh' : 'en');
    }
  }
  const name = choice.getAttribute('aria-label');
  const style = word(choice, 'en').includes('stencil-') ? 'Slanted caps' : 'Upright mixed case';
  $('output').style.removeProperty('display');
  $('output').value = allMarks ? name : name + ' / ' + style;
  download.setAttribute('aria-label', allMarks ? 'Save mark as SVG' : 'Save combined logo as SVG');
  toggles.forEach((button,i) => button.setAttribute('aria-pressed', String(choices[i] === choice)));
  history.replaceState(null, '', '#' + [choice.value, allMarks && 'all', swapped && 'swap', zh && 'zh'].filter(Boolean).join('-'));
  if (dialog.open) previewHeader();
}

function showMode(all, choice) {
  allMarks = all;
  document.body.classList.toggle('all', all);
  $('h1').textContent = all ? 'All marks' : 'Logo pairings';
  $('#other').textContent = all ? 'A + C pairings' : 'All four marks';
  $('.signatures').hidden = !all;
  $('#language').hidden = all;
  updatePairings();
  select(choice);
}

function readChoice() {
  const [key, ...options] = (location.hash.slice(1) || 'c-swap').split('-');
  const choice = choices.find(c => c.value === key) || choices[0];
  swapped = options.includes('swap');
  zh = options.includes('zh');
  showMode(['b','d'].includes(key) || options.includes('all'), choice);
}

// Export a self-contained vector file. Keep the aspect ratios in sync with .lockup.
async function savePairing(event) {
  if (allMarks) return;
  event.preventDefault();
  const [logo, type] = selected.parentElement.querySelectorAll('.lockup img');
  const id = selected.value;
  const width = zh ? 560 : 900;
  const name = type.alt;
  const filename = type.src.split('/').pop();
  const onPaper = document.body.classList.contains('paper');
  const pieces = await Promise.all([logo, type].map(async img => {
    const response = await fetch(img.src);
    if (!response.ok) throw new Error('Missing artwork');
    const data = await response.text();
    return new DOMParser().parseFromString(data, 'image/svg+xml').documentElement;
  }));
  if (onPaper) {
    for (const ink of pieces[1].querySelectorAll('[fill]')) ink.setAttribute('fill', '#000');
  }
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 ' + (width + 192) + ' 160');
  svg.setAttribute('aria-label', name);
  for (const [i, part] of pieces.entries()) {
    part.setAttribute('x', i ? 192 : 0);
    part.setAttribute('width', i ? width : 171);
    part.setAttribute('height', 160);
    svg.append(part);
  }
  const file = new Blob([new XMLSerializer().serializeToString(svg)], {type:'image/svg+xml'});
  const link = document.createElement('a');
  link.download = id + (onPaper ? '-light-' : '-') + filename;
  link.href = URL.createObjectURL(file);
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}

choices.forEach(input => input.addEventListener('change', () => select(input)));
toggles.forEach((button,i) => button.addEventListener('click', () => select(choices[i])));
$('#other').addEventListener('click', () => showMode(!allMarks, selected.parentElement.matches('.extra') ? choices[0] : selected));
$('#language').addEventListener('click', () => {
  zh = !zh;
  updatePairings();
  select(selected);
});
for (const button of [$('#swap'), $('#swapLive')]) {
  button.addEventListener('click', () => {
    swapped = !swapped;
    updatePairings();
    select(selected);
  });
}
$('#paper').addEventListener('click', () => {
  const on = document.body.classList.toggle('paper');
  $('#paper').setAttribute('aria-pressed', String(on));
});
download.addEventListener('click', event => {
  savePairing(event).catch(() => {
    $('output').textContent = 'Download failed. Try again.';
    $('output').style.display = 'block';
  });
});
frame.addEventListener('load', previewHeader);
$('#preview').addEventListener('click', () => {
  dialog.showModal();
  frame.src = zh ? '../../zh-hk/index.html' : '../../index.html';
});
dialog.addEventListener('close', () => frame.removeAttribute('src'));
window.addEventListener('hashchange', readChoice);
readChoice();
