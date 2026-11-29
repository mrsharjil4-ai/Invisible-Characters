export interface CodeEmbedAttrs {
  html: string;
  css: string;
  js: string;
}

export function buildEmbedSrcdoc({ html, css, js }: CodeEmbedAttrs): string {
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0;padding:12px;font-family:system-ui,sans-serif;color:#111}${css}</style></head><body>${html}<script>(function(){try{${js}}catch(e){document.body.insertAdjacentHTML("beforeend","<pre style=\\"color:#b91c1c;background:#fee2e2;padding:8px;border-radius:6px;font-size:12px;white-space:pre-wrap\\">"+(e&&e.message?e.message:String(e))+"</pre>")}})();<\/script></body></html>`;
}
