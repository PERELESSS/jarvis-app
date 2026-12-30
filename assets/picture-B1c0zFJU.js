const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./picture-BmWOa9m2.js","./ipc-BrV7tubW.js","./three.module-xFo-uWys.js","./picture-CqKg6cg0.css"])))=>i.map(i=>d[i]);
import{n as e,t}from"./preload-helper-BD6sMjKe.js";import{t as n}from"./ipc-BrV7tubW.js";var r=`<!doctype html>\r
<html lang="en">\r
  <head>\r
    <meta charset="UTF-8" />\r
    <!-- Nothing from outside: Claude's picture can't load or send anything (see shared/picture.ts). -->\r
    <meta http-equiv="Content-Security-Policy" content="default-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data: blob:" />\r
    <title>Jarvis picture</title>\r
    <style>\r
      /* The notch's glass and ink (common/tokens.css), so Jarvis's windows read as one set. The glass is\r
         as see-through as the notch (--glass-opacity, the notchOpacity setting, sent with each picture).\r
         Everything inside is a faint tint on that one glass, never a solid block, so the whole picture\r
         has the same transparency. */\r
      :root {\r
        --bg: #101115;\r
        --glass-opacity: 86%;\r
        --card: rgba(255, 255, 255, 0.045);\r
        --line: rgba(236, 231, 222, 0.1);\r
        --text: #ece7de;\r
        --muted: #9b9ca6;\r
        --accent: var(--ember, #d97757);\r
        --on-accent: #1a0d07;\r
        color-scheme: dark;\r
      }\r
      * {\r
        box-sizing: border-box;\r
      }\r
      html,\r
      body {\r
        margin: 0;\r
        height: 100vh;\r
        overflow: hidden;\r
        background: transparent;\r
        color: var(--text);\r
        font: 14px/1.5 Inter, "Segoe UI Variable Text", "Segoe UI", system-ui, sans-serif;\r
      }\r
      .card {\r
        height: 100vh;\r
        display: flex;\r
        flex-direction: column;\r
        background:\r
          radial-gradient(120% 60% at 0% 0%, rgba(var(--ember-rgb, 217, 119, 87), 0.07), rgba(var(--ember-rgb, 217, 119, 87), 0) 55%),\r
          linear-gradient(180deg, rgba(255, 255, 255, 0.045), transparent 38%),\r
          color-mix(in srgb, var(--bg) var(--glass-opacity), transparent);\r
        border: 1px solid rgba(236, 231, 222, 0.14);\r
        border-radius: 18px;\r
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);\r
        overflow: hidden;\r
        opacity: 0;\r
        translate: 0 -8px;\r
        transition:\r
          opacity 0.25s ease,\r
          translate 0.25s ease;\r
      }\r
      body.on .card {\r
        opacity: 1;\r
        translate: 0 0;\r
      }\r
      header {\r
        display: flex;\r
        align-items: center;\r
        gap: 10px;\r
        padding: 10px 10px 10px 14px;\r
        border-bottom: 1px solid var(--line);\r
        -webkit-app-region: drag;\r
      }\r
      /* A small reactor: a dashed ring turning round a glowing core, as in the Jarvis app. */\r
      .orb {\r
        position: relative;\r
        width: 22px;\r
        height: 22px;\r
        border-radius: 50%;\r
        background: radial-gradient(circle, rgba(var(--ember-rgb, 217, 119, 87), 0.18), rgba(16, 17, 21, 0.9) 70%);\r
        box-shadow: 0 0 12px -2px rgba(var(--ember-rgb, 217, 119, 87), 0.55);\r
        flex-shrink: 0;\r
      }\r
      .orb::before {\r
        content: "";\r
        position: absolute;\r
        inset: 1px;\r
        border-radius: 50%;\r
        border: 1.25px dashed rgba(232, 145, 111, 0.7);\r
        animation: turn 12s linear infinite;\r
      }\r
      .orb::after {\r
        content: "";\r
        position: absolute;\r
        inset: 6px;\r
        border-radius: 50%;\r
        background: radial-gradient(circle at 40% 36%, var(--orb-0, #fff6ef) 0%, var(--orb-1, #f2a382) 30%, var(--orb-2, #d06a45) 58%, var(--orb-3, #5c2312) 100%);\r
        box-shadow: 0 0 8px rgba(232, 145, 111, 0.9);\r
      }\r
      @keyframes turn {\r
        to {\r
          rotate: 360deg;\r
        }\r
      }\r
      @media (prefers-reduced-motion: reduce) {\r
        .orb::before {\r
          animation: none;\r
        }\r
      }\r
      h1 {\r
        flex: 1 1 auto;\r
        margin: 0;\r
        font: 600 15px/1.3 "Segoe UI Variable Display", "Segoe UI", system-ui, sans-serif;\r
        letter-spacing: -0.01em;\r
        white-space: nowrap;\r
        overflow: hidden;\r
        text-overflow: ellipsis;\r
      }\r
      button.close {\r
        -webkit-app-region: no-drag;\r
        width: 30px;\r
        height: 30px;\r
        border: 0;\r
        border-radius: 50%;\r
        background: rgba(255, 255, 255, 0.06);\r
        color: var(--muted);\r
        cursor: pointer;\r
        display: grid;\r
        place-items: center;\r
      }\r
      .controls {\r
        display: flex;\r
        gap: 4px;\r
        -webkit-app-region: no-drag;\r
      }\r
      button.ctl {\r
        width: 30px;\r
        height: 30px;\r
        border: 0;\r
        border-radius: 50%;\r
        background: transparent;\r
        color: var(--muted);\r
        cursor: pointer;\r
        display: grid;\r
        place-items: center;\r
        transition:\r
          background 0.15s,\r
          color 0.15s;\r
      }\r
      button.ctl:hover {\r
        background: rgba(255, 255, 255, 0.08);\r
        color: var(--text);\r
      }\r
      button.ctl:focus-visible,\r
      button.close:focus-visible {\r
        outline: 2px solid rgba(var(--ember-rgb, 217, 119, 87), 0.8);\r
        outline-offset: 1px;\r
      }\r
      #pause .when-paused,\r
      #pause[data-paused="1"] .when-on {\r
        display: none;\r
      }\r
      #pause[data-paused="1"] .when-paused {\r
        display: block;\r
      }\r
      #pause[data-paused="1"] {\r
        color: var(--accent);\r
        background: rgba(var(--ember-rgb, 217, 119, 87), 0.14);\r
      }\r
      /* Paused: the picture says so, quietly. */\r
      body.paused .card {\r
        position: relative;\r
      }\r
      body.paused .card::after {\r
        content: "Paused";\r
        position: absolute;\r
        left: 50%;\r
        bottom: 14px;\r
        translate: -50% 0;\r
        padding: 3px 12px;\r
        border-radius: 999px;\r
        background: rgba(16, 17, 21, 0.8);\r
        color: var(--text);\r
        font-size: 12px;\r
        letter-spacing: 0.04em;\r
        pointer-events: none;\r
      }\r
      /* What his cursor draws over the picture: rings, underlines, arrows. */\r
      svg.ink {\r
        position: fixed;\r
        inset: 0;\r
        width: 100%;\r
        height: 100%;\r
        pointer-events: none;\r
        overflow: visible;\r
        z-index: 5;\r
      }\r
      svg.ink .stroke {\r
        fill: none;\r
        stroke: var(--accent);\r
        stroke-width: 3;\r
        stroke-linecap: round;\r
        stroke-linejoin: round;\r
        filter: drop-shadow(0 0 3px rgba(0, 0, 0, 0.6));\r
      }\r
      svg.ink .stroke.right {\r
        stroke: #7fd1a7;\r
      }\r
      svg.ink .stroke.wrong {\r
        stroke: #ff8a8d;\r
      }\r
      svg.ink .stroke.mine {\r
        stroke: #f4f1ea;\r
        stroke-width: 2.5;\r
        opacity: 0.85;\r
      }\r
      svg.ink .head {\r
        fill: var(--accent);\r
      }\r
      body.answering main {\r
        cursor: crosshair;\r
      }\r
      body.answering .scene canvas {\r
        cursor: pointer;\r
      }\r
      footer.question {\r
        display: flex;\r
        flex-direction: column;\r
        gap: 2px;\r
        background: rgba(var(--ember-rgb, 217, 119, 87), 0.1);\r
      }\r
      footer.question .how {\r
        color: var(--muted);\r
        font-size: 12.5px;\r
      }\r
      /* Everything but what he's showing fades back for a moment. */\r
      .dimmed {\r
        opacity: 0.22 !important;\r
        transition: opacity 0.35s;\r
      }\r
      .callout.dim {\r
        opacity: 0.25;\r
      }\r
      button.close:hover {\r
        background: rgba(255, 255, 255, 0.08);\r
        color: var(--text);\r
      }\r
      main {\r
        flex: 1 1 auto;\r
        overflow-y: auto;\r
        padding: 14px 16px 18px;\r
        display: flex;\r
        flex-direction: column;\r
        gap: 14px;\r
        scrollbar-width: thin;\r
        scrollbar-color: rgba(236, 231, 222, 0.16) transparent;\r
      }\r
      .caption {\r
        color: var(--muted);\r
        margin: 0;\r
      }\r
      .scene {\r
        position: relative;\r
        /* Fills a taller window (size: large or huge), and is the usual 380 px in the usual one. */\r
        height: clamp(min(380px, calc(100vh - 92px)), calc(100vh - 190px), 1500px);\r
        flex-shrink: 0;\r
        border-radius: 14px;\r
        overflow: hidden;\r
        background:\r
          radial-gradient(ellipse at 50% 40%, rgba(var(--ember-rgb, 217, 119, 87), 0.07), rgba(var(--ember-rgb, 217, 119, 87), 0) 55%),\r
          var(--card);\r
        box-shadow: inset 0 0 0 1px var(--line);\r
        cursor: grab;\r
      }\r
      .scene:active {\r
        cursor: grabbing;\r
      }\r
      .scene .hint {\r
        position: absolute;\r
        right: 10px;\r
        bottom: 8px;\r
        font-size: 11px;\r
        color: var(--muted);\r
        pointer-events: none;\r
      }\r
      /* 3D labels: tags above and below the model, a line to a dot on each part. */\r
      .callouts {\r
        position: absolute;\r
        inset: 0;\r
        pointer-events: none;\r
      }\r
      .callouts svg {\r
        position: absolute;\r
        inset: 0;\r
        width: 100%;\r
        height: 100%;\r
        overflow: visible;\r
      }\r
      .callouts line,\r
      .callouts circle {\r
        transition: opacity 0.35s;\r
      }\r
      .callouts .halo {\r
        stroke: rgba(0, 0, 0, 0.5);\r
        stroke-width: 3.5;\r
      }\r
      .callouts .lead {\r
        stroke: #f4f1ea;\r
        stroke-width: 1.5;\r
      }\r
      .callouts .pin {\r
        fill: #f4f1ea;\r
        stroke: rgba(0, 0, 0, 0.6);\r
        stroke-width: 1.5;\r
      }\r
      .callout {\r
        position: absolute;\r
        left: 0;\r
        top: 0;\r
        padding: 3px 9px 3px 7px;\r
        border-radius: 5px;\r
        border-left: 4px solid var(--c);\r
        background: #f4f1ea;\r
        color: #1d1d20;\r
        font-size: 12.5px;\r
        font-weight: 650;\r
        white-space: nowrap;\r
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.4);\r
        opacity: 0;\r
        transition: opacity 0.35s;\r
      }\r
      .callout.on {\r
        opacity: 1;\r
      }\r
      /* Floating over the webcam: no glass or frame, only a soft shade behind what's drawn. */\r
      body.floating .card {\r
        background: none;\r
        border-color: transparent;\r
        box-shadow: none;\r
      }\r
      body.floating header {\r
        position: absolute;\r
        inset: 0 0 auto;\r
        z-index: 3;\r
        border: 0;\r
        opacity: 0;\r
        background: rgba(16, 17, 21, 0.72);\r
        transition: opacity 0.2s;\r
      }\r
      body.floating .card:hover header,\r
      body.floating header:focus-within {\r
        opacity: 1;\r
      }\r
      body.floating main {\r
        padding: 0;\r
        gap: 6px;\r
      }\r
      body.floating .scene {\r
        flex: 1 1 auto;\r
        height: auto;\r
        min-height: 0;\r
        border-radius: 0;\r
        box-shadow: none;\r
        background: radial-gradient(ellipse at 50% 50%, rgba(8, 10, 14, 0.42), rgba(8, 10, 14, 0.2) 45%, transparent 70%);\r
      }\r
      body.floating .svg {\r
        background: rgba(8, 10, 14, 0.42);\r
        box-shadow: none;\r
      }\r
      body.floating .svg svg {\r
        max-height: calc(100vh - 20px);\r
      }\r
      body.floating .callout {\r
        font-size: 15px;\r
      }\r
      body.floating .hint {\r
        display: none;\r
      }\r
      body.floating footer,\r
      body.floating .caption {\r
        border: 0;\r
        border-radius: 12px;\r
        background: rgba(16, 17, 21, 0.78);\r
      }\r
      body.floating .caption {\r
        padding: 6px 12px;\r
        color: var(--text);\r
      }\r
      footer {\r
        flex-shrink: 0;\r
        padding: 10px 16px 12px;\r
        border-top: 1px solid var(--line);\r
        font-size: 13.5px;\r
        line-height: 1.45;\r
        color: var(--text);\r
      }\r
      footer[hidden] {\r
        display: none;\r
      }\r
      .svg,\r
      .chart,\r
      ol.steps li {\r
        box-shadow: inset 0 0 0 1px var(--line);\r
      }\r
      .svg {\r
        border-radius: 14px;\r
        background: var(--card);\r
        padding: 10px;\r
      }\r
      .svg svg {\r
        display: block;\r
        width: 100%;\r
        height: auto;\r
        max-height: max(470px, calc(100vh - 220px));\r
      }\r
      /* A laid-out diagram is drawn at its own size (no bigger), and may run taller: the window scrolls. */\r
      .svg.laid svg {\r
        width: auto;\r
        max-width: 100%;\r
        max-height: none;\r
        margin: 0 auto;\r
      }\r
      /* Its words sit on plates and chips of their own: no halo (it smeared dark text on the takeaway band). */\r
      .svg.laid svg text {\r
        stroke: none;\r
      }\r
      /* House style for every diagram: round line ends, readable labels with a dark halo so lines never cut through them, soft lift on shapes. */\r
      .svg svg text {\r
        font-family: "Segoe UI Variable Display", "Segoe UI", system-ui, sans-serif;\r
        paint-order: stroke;\r
        stroke: rgba(20, 20, 24, 0.8);\r
        stroke-width: 3px;\r
        stroke-linejoin: round;\r
      }\r
      .svg svg text:not([font-weight]) {\r
        font-weight: 600;\r
      }\r
      .svg svg :is(path, line, polyline, polygon, rect, circle, ellipse) {\r
        stroke-linecap: round;\r
        stroke-linejoin: round;\r
      }\r
      .svg svg :is(rect, circle, ellipse, polygon)[fill]:not([fill="none"]) {\r
        filter: drop-shadow(0 2px 3px rgba(0, 0, 0, 0.35));\r
      }\r
      .chart {\r
        position: relative;\r
        height: clamp(300px, calc(100vh - 240px), 1000px);\r
        flex-shrink: 0;\r
        border-radius: 14px;\r
        background: var(--card);\r
        padding: 10px;\r
      }\r
      ol.steps {\r
        margin: 0;\r
        padding: 0;\r
        list-style: none;\r
        counter-reset: step;\r
        display: flex;\r
        flex-direction: column;\r
        gap: 8px;\r
      }\r
      ol.steps li {\r
        counter-increment: step;\r
        display: grid;\r
        grid-template-columns: 26px 1fr;\r
        gap: 4px 10px;\r
        padding: 10px 12px;\r
        border-radius: 12px;\r
        background: var(--card);\r
      }\r
      ol.steps li::before {\r
        content: counter(step);\r
        grid-row: span 2;\r
        width: 22px;\r
        height: 22px;\r
        border-radius: 50%;\r
        background: var(--accent);\r
        color: var(--on-accent);\r
        font-weight: 700;\r
        font-size: 12px;\r
        display: grid;\r
        place-items: center;\r
        margin-top: 2px;\r
      }\r
      .math {\r
        overflow-x: auto;\r
        font-size: 16px;\r
      }\r
      /* Steps lined up on their = signs: the left sides share one width. */\r
      ol.steps.aligned .math.eq {\r
        display: grid;\r
        grid-template-columns: var(--lhs, auto) auto;\r
        justify-content: start;\r
        column-gap: 0.3em;\r
        align-items: baseline;\r
      }\r
      ol.steps.aligned .math.eq .lhs {\r
        text-align: right;\r
      }\r
      /* KaTeX lets a line break after + or =: a side never wraps. */\r
      ol.steps.aligned .math.eq > span,\r
      ol.steps.aligned .math.eq .katex {\r
        white-space: nowrap;\r
      }\r
      /* What changed since the step before lights up once the step is written. */\r
      ol.steps .changed {\r
        transition:\r
          color 0.4s ease,\r
          text-shadow 0.4s ease;\r
      }\r
      ol.steps li.lit .changed {\r
        color: var(--accent);\r
        text-shadow: 0 0 10px rgba(var(--ember-rgb, 217, 119, 87), 0.55);\r
      }\r
      ol.steps li[hidden] {\r
        display: none;\r
      }\r
      .math .katex-display,\r
      .math .katex-display > .katex {\r
        margin: 0;\r
        text-align: left;\r
      }\r
      .note {\r
        color: var(--muted);\r
      }\r
      .error {\r
        color: #ff8a8d;\r
      }\r
    </style>\r
  </head>\r
  <body>\r
    <div class="card">\r
      <header>\r
        <span class="orb" aria-hidden="true"></span>\r
        <h1 id="title"></h1>\r
        <!-- Draw it again, again slower, or pause (space). -->\r
        <div class="controls">\r
          <button class="ctl" id="replay" type="button" title="Draw it again" aria-label="Draw it again">\r
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.4-5.7" /><path d="M4 4v4.5h4.5" /></svg>\r
          </button>\r
          <button class="ctl" id="slower" type="button" title="Again, slower" aria-label="Again, slower">\r
            <svg width="17" height="15" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17c0-5 4-9 9.5-9S23 12 23 17z" /><path d="M23 15h2.5a1.5 1.5 0 0 0 0-3H24" /><path d="M8 17v3M19 17v3M9 12.5l3 3M14 10.5l2.5 4" /></svg>\r
          </button>\r
          <button class="ctl" id="pause" type="button" title="Pause" aria-label="Pause">\r
            <svg class="when-on" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="4" width="5" height="16" rx="1.5" /><rect x="14" y="4" width="5" height="16" rx="1.5" /></svg>\r
            <svg class="when-paused" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15a1 1 0 0 0 1.5.9l12-7.5a1 1 0 0 0 0-1.7l-12-7.5A1 1 0 0 0 7 4.5z" /></svg>\r
          </button>\r
        </div>\r
        <button class="close" id="close" type="button" aria-label="Close the picture">\r
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>\r
        </button>\r
      </header>\r
      <main id="body"></main>\r
      <!-- The sentence Jarvis is saying while its part draws. -->\r
      <footer id="say" hidden aria-live="polite"></footer>\r
    </div>\r
    <script type="module" src="./picture.ts"><\/script>\r
  </body>\r
</html>\r
`,i=new Map,a,o=e=>parent.postMessage(e,location.origin),s=(e,t)=>{e===n.pictureShow&&(a=t);for(let n of i.get(e)??[])n(t)};window.heyclaude={on(e,t){let n=i.get(e);return n||i.set(e,n=new Set),n.add(t),()=>n.delete(t)},send(e,t){if(e===n.pictureClose)return o({picture:`close`});if(e===n.pictureControl&&(t===`replay`||t===`slower`)&&a){let{spokenRate:e,update:r,streamed:i,...o}=a;s(n.pictureShow,{...o,update:!1,replay:!0,...t===`slower`?{pace:1.6}:{}})}}},window.addEventListener(`message`,t=>{if(t.source!==parent||t.origin!==location.origin)return;let n=t.data;n&&typeof n==`object`&&e.includes(n.channel)&&s(n.channel,n.payload)});var c=new DOMParser().parseFromString(r,`text/html`);c.querySelectorAll(`script`).forEach(e=>e.remove());for(let e of c.head.querySelectorAll(`style`))document.head.append(document.importNode(e,!0));document.body.replaceChildren(...[...c.body.childNodes].map(e=>document.importNode(e,!0))),document.documentElement.classList.add(`in-app`),await t(()=>import(`./picture-BmWOa9m2.js`),__vite__mapDeps([0,1,2,3]),import.meta.url),o({picture:`ready`});