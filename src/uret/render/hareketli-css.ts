/** Hareketli şablonun CSS'i (koyu sohbet ekranı) ve koyu zemine uygun altyazı hapı. Renkler yalnız tema belirteçlerinden; ölçüler onaylı denemeden (docs/tasarim/2026-11-29-mockup/hareket). */
export const HAREKETLI_CSS = `
.sc .hz-z{position:absolute;inset:0;background:var(--bg-dark)}
.sc .hz-g{position:absolute;inset:0;background-image:linear-gradient(var(--hareket-izgara) 2px,transparent 2px),linear-gradient(90deg,var(--hareket-izgara) 2px,transparent 2px);background-size:72px 72px}
.sc .hz-i{position:absolute;left:-300px;top:300px;width:1700px;height:1700px;border-radius:50%;background:radial-gradient(circle,var(--accent-glow) 0%,transparent 60%)}
.sc .hz-h{position:absolute;left:var(--safe-left);right:var(--safe-left);top:230px;font-weight:800;line-height:1.02;letter-spacing:-3.5px;color:var(--fg-on-dark)}
.sc .hz-h span{display:inline-block}
.sc .hz-h i{font-family:var(--font-vurgu);font-weight:400;font-style:italic;color:var(--accent);font-size:1.14em;letter-spacing:-1px}
.sc .hz-w{position:absolute;left:45px;width:990px;top:640px;height:840px;background:var(--surface-window);border-radius:36px;box-shadow:var(--shadow-window);overflow:hidden;transform-origin:50% 0}
.sc .hz-w .bar{height:72px;background:var(--surface-window-bar);display:flex;align-items:center;gap:14px;padding-left:30px}
.sc .hz-w .bar span{width:18px;height:18px;border-radius:50%;background:var(--line-dark)}
.sc .hz-s{margin:36px 36px 0 auto;width:720px;min-height:160px;background:var(--surface-row);border-radius:28px 28px 6px 28px;padding:28px 32px;font-family:var(--font-mono);font-weight:500;font-size:34px;line-height:1.42;color:var(--fg-on-dark)}
.sc .hz-c{display:inline-block;width:16px;height:38px;background:var(--accent);vertical-align:-6px;margin-left:2px}
.sc .hz-k{margin:30px 36px;background:var(--fg-on-dark);color:var(--cizim-murekkep);border-radius:26px;padding:34px 40px;position:relative}
.sc .hz-k h3{font-size:42px;color:var(--cizim-vurgu);margin:0 0 12px;font-weight:800}
.sc .hz-k em{display:block;font-style:normal;font-size:32px;margin:16px 0 6px}
.sc .hz-k .b{display:block;height:18px;border-radius:9px;background:var(--sablon-cizgi);margin:8px 0;transform-origin:0 50%}
.sc .hz-k .b.kisa{width:70%}
.sc .hz-t{position:absolute;right:30px;top:24px;width:96px;height:96px;border-radius:50%;background:var(--cizim-vurgu);display:flex;align-items:center;justify-content:center}
.sc .hz-t svg{width:56px;fill:none;stroke:var(--fg-on-dark);stroke-width:8;stroke-linecap:round;stroke-linejoin:round}
.sc .hz-r{position:absolute;left:var(--safe-left);right:var(--safe-left);top:420px;height:1140px;display:flex;flex-direction:column;justify-content:center;gap:50px}
.sc .hz-l{display:flex;align-items:center;gap:36px;background:var(--surface-window);border-radius:28px;padding:40px 44px;box-shadow:0 0 0 1px var(--line-soft)}
.sc .hz-l b{font-size:96px;color:var(--accent);width:80px;line-height:1;font-weight:800}
.sc .hz-l div{font-size:58px;line-height:1.1;font-weight:800;color:var(--fg-on-dark)}
.sc .hz-l small{display:block;font-family:var(--font-mono);font-weight:500;font-size:32px;color:var(--text-muted-on-dark);margin-top:8px}
.sc .hz-l.sec{background:var(--accent)}
.sc .hz-l.sec b,.sc .hz-l.sec div{color:var(--bg-dark)}
.sc .hz-l.sec small{color:var(--bg-dark)}
.sc .hz-mk{position:absolute;left:var(--safe-left);right:var(--safe-left);top:420px;height:1140px;display:flex;align-items:center}
.sc .hz-m{position:relative;width:100%;background:var(--surface-window);border-radius:36px;box-shadow:var(--shadow-window);padding:56px 52px;font-family:var(--font-mono);font-weight:500;font-size:52px;line-height:1.5;color:var(--fg-on-dark)}
.sc .hz-m .v{background:linear-gradient(var(--accent-soft),var(--accent-soft)) no-repeat 0 0/0% 100%;color:var(--accent);border-radius:8px;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.sc .hz-d{position:absolute;right:-10px;bottom:-50px;background:var(--fg-on-dark);color:var(--bg-dark);font-weight:800;font-size:60px;padding:18px 40px;border-radius:18px;box-shadow:10px 10px 0 var(--accent)}
.sc .hz-v{position:absolute;left:var(--safe-left);right:var(--safe-left);top:420px;height:1140px;display:flex;flex-wrap:wrap;align-content:center;column-gap:.22em;font-weight:800;font-size:132px;line-height:1.08;letter-spacing:-4px;color:var(--fg-on-dark)}
.sc .hz-v span{display:inline-block}
.sc .hz-v i{font-family:var(--font-vurgu);font-weight:400;font-style:italic;color:var(--accent);font-size:1.14em;letter-spacing:-1px}
.sc .hz-u{position:absolute;left:0;right:0;top:560px;text-align:center;font-size:36px;font-weight:800;letter-spacing:10px;color:var(--text-muted-on-dark)}
.sc .hz-p{position:absolute;left:125px;top:640px;width:830px;text-align:center;background:var(--fg-on-dark);color:var(--bg-dark);font-size:118px;font-weight:800;letter-spacing:2px;padding:34px 0;border-radius:var(--radius-window);box-shadow:14px 14px 0 var(--accent)}
.sc .hz-y{position:absolute;left:var(--safe-left);width:var(--safe-w);top:930px;height:124px;background:var(--surface-window);border:2px solid var(--line-dark);border-radius:62px;display:flex;align-items:center;gap:24px;padding:0 26px;font-size:42px;font-weight:600;color:var(--fg-on-dark)}
.sc .hz-y em{width:76px;height:76px;border-radius:50%;background:var(--accent);color:var(--bg-dark);display:flex;align-items:center;justify-content:center;font-style:normal;font-size:28px;font-weight:700}
.cap-g.hapk{left:0;right:0;width:fit-content;max-width:var(--safe-w);margin:0 auto;top:1560px!important;font-size:52px!important;background:var(--accent);padding:10px 30px;border-radius:14px;gap:0 16px}
.cap-g.hapk .w{color:var(--bg-dark);-webkit-text-stroke:0;text-shadow:none}
`;
