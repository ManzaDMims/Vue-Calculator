<template>
  <div class="wrap">
    <Calculator />
  </div>
</template>

<script>
import Calculator from './components/Calculator.vue';
export default {
  components: { Calculator }
};
</script>

<style scoped>
:root {
--bg: #0f172a;
--panel: #111827;
--btn: #1f2937;
--btn-alt: #374151;
--accent: #2563eb;
--text: #f8fafc;
--muted: #94a3b8;
--danger: #ef4444;
}
* { box-sizing: border-box; }
html, body, .wrap { height: 100%; }
.wrap { display: grid; place-items: center; min-height: 100vh; background: radial-gradient(1200px 1200px at 20% 20%, #111827 0%, #0f172a 45%, #0b1020 100%); color: var(--text); }
.calc { width: min(92vw, 380px); background: color-mix(in srgb, var(--panel) 85%, #000 15%); border-radius: 20px; box-shadow: 0 10px 30px rgba(0,0,0,.4), inset 0 1px 0 rgba(255,255,255,.04); overflow: hidden; outline: none; }
.display { padding: 24px; min-height: 96px; display: flex; align-items: end; justify-content: end; background: linear-gradient(180deg, rgba(255,255,255,.03), rgba(255,255,255,.00)); border-bottom: 1px solid rgba(255,255,255,.06); }
.screen { width: 100%; text-align: right; word-break: break-all; }
.expr { font-size: clamp(22px, 5.5vw, 28px); color: var(--muted); min-height: 1.4em; }
.result { font-weight: 700; letter-spacing: 0.5px; font-size: clamp(32px, 8vw, 40px); line-height: 1.2; }
.keys { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; padding: 16px; }
button.key { appearance: none; border: 0; border-radius: 14px; padding: 16px 0; font-size: 20px; font-weight: 600; color: var(--text); background: linear-gradient(180deg, color-mix(in srgb, var(--btn) 88%, #000 12%), color-mix(in srgb, var(--btn) 75%, #000 25%)); box-shadow: 0 6px 14px rgba(0,0,0,.25), inset 0 1px 0 rgba(255,255,255,.04); cursor: pointer; transition: transform .06s ease, background .2s ease, box-shadow .2s ease; }
button.key:hover { transform: translateY(-1px); }
button.key:active { transform: translateY(1px); }
button.op { background: linear-gradient(180deg, color-mix(in srgb, var(--btn-alt) 90%, #000 10%), color-mix(in srgb, var(--btn-alt) 78%, #000 22%)); }
button.ac { background: linear-gradient(180deg, color-mix(in srgb, var(--danger) 60%, #000 40%), color-mix(in srgb, var(--danger) 40%, #000 60%)); }
button.eq { background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 70%, #000 30%), color-mix(in srgb, var(--accent) 50%, #000 50%)); }
button.zero { grid-column: span 2; }
button:focus-visible { outline: 3px solid #60a5fa; outline-offset: 2px; }
.footer { text-align: center; color: var(--muted); font-size: 12px; padding: 8px 0 14px; }
</style>
