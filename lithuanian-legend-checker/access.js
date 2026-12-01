/* A lightweight client-side access screen, as requested. */
'use strict';
(() => {
 const key = 'lt-legend-checker:access:v1';
 const gate = document.getElementById('accessGate');
 const shell = document.getElementById('checkerShell');
 const input = document.getElementById('accessPassword');
 function unlock() {
  gate.hidden = true;
  shell.inert = false;
  document.documentElement.classList.remove('access-locked');
  input.value = '';
 }
 let remembered = false;
 try { remembered = sessionStorage.getItem(key) === 'open'; } catch {}
 if (remembered) { unlock(); return; }
 input.focus();
 document.getElementById('accessForm').addEventListener('submit', event => {
  event.preventDefault();
  if (input.value !== 'laumes2027') {
   document.getElementById('accessError').hidden = false;
   input.setAttribute('aria-invalid', 'true');
   input.select();
   return;
  }
  try { sessionStorage.setItem(key, 'open'); } catch {}
  unlock();
  document.getElementById('searchInput').focus();
 });
 input.addEventListener('input', () => {
  document.getElementById('accessError').hidden = true;
  input.removeAttribute('aria-invalid');
 });
 gate.addEventListener('keydown', event => {
  if (event.key !== 'Tab') return;
  const button = gate.querySelector('button');
  if (event.shiftKey && document.activeElement === input) { event.preventDefault(); button.focus(); }
  else if (!event.shiftKey && document.activeElement === button) { event.preventDefault(); input.focus(); }
 });
})();
