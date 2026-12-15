export const CSS = `
.cr-root{
  --cr-display:var(--cr-font-display),"Arial Black",system-ui,sans-serif;
  --cr-body:var(--cr-font-body),"Segoe UI",system-ui,Arial,sans-serif;
  /* palette (all derived from the logo) */
  --cr-ink:#141211; --cr-ink-2:#211D1C; --cr-red:#A3161B; --cr-red-deep:#7C0F13; --cr-red-press:#5E0B0F; --cr-red-lite:#F2575B;
  --cr-white:#FFFFFF; --cr-cream:#F7F7F7; --cr-stage:#E5E5E5; --cr-numeral:#D3D3D3;
  --cr-line:#DDDDDD; --cr-line-dark:#3B3534;
  /* text pairs */
  --cr-on-light:#1B1816;      /* on white ~17:1, on light grey ~16:1 */
  --cr-muted-light:#5E5551;   /* on white ~7.2:1, on light grey ~6.7:1 */
  --cr-on-dark:#FFFFFF;       /* on ink ~18:1 */
  --cr-muted-dark:#C2B8B3;    /* on ink ~9:1 */
  --cr-action-bg:var(--cr-red); --cr-on-action:#FFFFFF;  /* ~7.8:1 */
  --cr-highlight-light:var(--cr-red);   /* red text on light grey/white ~6.8:1 */
  --cr-highlight-dark:var(--cr-red-lite); /* red text on ink ~5.5:1 */
  /* band-scoped roles, overridden by band classes */
  --cr-fg:var(--cr-on-light); --cr-fg-2:var(--cr-muted-light); --cr-ln:var(--cr-line); --cr-accent:var(--cr-highlight-light);
  /* spacing */
  --cr-s1:4px; --cr-s2:8px; --cr-s3:16px; --cr-s4:24px; --cr-s5:32px; --cr-s6:48px; --cr-s7:64px; --cr-s8:96px; --cr-s9:128px;
  --cr-sec:var(--cr-s7); --cr-gut:20px; --cr-max:1240px;
  --cr-nav-h:64px; --cr-anchor:80px;
  /* type scale */
  --cr-t12:.75rem; --cr-t14:.875rem; --cr-t16:1rem; --cr-t20:1.25rem; --cr-t28:1.75rem; --cr-t40:2.5rem;
  /* shape */
  --cr-cut:20px; --cr-r-sm:4px; --cr-r-md:8px; --cr-r-lg:14px;
  --cr-sh1:0 1px 2px rgba(20,18,17,.08),0 6px 16px rgba(20,18,17,.07);
  --cr-sh2:0 14px 36px rgba(20,18,17,.18);
  /* z-index scale */
  --cr-z-base:1; --cr-z-raised:5; --cr-z-nav:50; --cr-z-menu:60; --cr-z-loader:100;
  /* motion */
  --cr-ease:cubic-bezier(.2,.7,.2,1); --cr-dur:240ms;

  font-family:var(--cr-body); font-size:var(--cr-t16); line-height:1.6;
  color:var(--cr-fg); background:var(--cr-white); color-scheme:light;
  overflow-x:clip; position:relative; -webkit-font-smoothing:antialiased; text-rendering:optimizeLegibility;
}
@media (min-width:768px){.cr-root{--cr-gut:32px}}
@media (min-width:1024px){.cr-root{--cr-sec:var(--cr-s8);--cr-nav-h:76px;--cr-anchor:96px}}

/* host-safety reset (low specificity so cr- classes always win) */
:where(.cr-root) *,:where(.cr-root) *::before,:where(.cr-root) *::after{box-sizing:border-box}
:where(.cr-root) h1,:where(.cr-root) h2,:where(.cr-root) h3,:where(.cr-root) h4,:where(.cr-root) p,:where(.cr-root) ul,:where(.cr-root) ol,:where(.cr-root) dl,:where(.cr-root) dd,:where(.cr-root) figure,:where(.cr-root) blockquote{margin:0;padding:0;font-weight:inherit}
:where(.cr-root) ul,:where(.cr-root) ol{list-style:none}
:where(.cr-root) a{color:var(--cr-fg);text-decoration:none;background:none}
:where(.cr-root) button{font:inherit;color:var(--cr-fg);background:none;border:0;padding:0;margin:0;cursor:pointer;text-transform:none;-webkit-appearance:none;appearance:none}
:where(.cr-root) input,:where(.cr-root) select,:where(.cr-root) textarea{font:inherit;margin:0;color:var(--cr-fg);background:var(--cr-white);border-radius:0}
:where(.cr-root) img,:where(.cr-root) svg{display:block;max-width:100%}
:where(.cr-root) h1,:where(.cr-root) h2,:where(.cr-root) h3,:where(.cr-root) h4{color:var(--cr-fg);font-family:var(--cr-display)}
.cr-root ::selection{background:var(--cr-red);color:#fff}
.cr-root :focus-visible{outline:3px solid var(--cr-fg);outline-offset:3px}

/* layout helpers */
.cr-wrap{width:100%;max-width:calc(var(--cr-max) + 2*var(--cr-gut));margin-inline:auto;padding-inline:var(--cr-gut)}
.cr-sec{padding-block:var(--cr-sec);scroll-margin-top:var(--cr-anchor);color:var(--cr-fg)}
.cr-band--white{background:var(--cr-white)}
.cr-band--cream{background:var(--cr-cream)}
.cr-band--dark{background:var(--cr-ink);--cr-fg:var(--cr-on-dark);--cr-fg-2:var(--cr-muted-dark);--cr-ln:var(--cr-line-dark);--cr-accent:var(--cr-highlight-dark);color:var(--cr-on-dark)}
.cr-num{font-variant-numeric:tabular-nums}

/* eyebrow + section header (one component, four layouts) */
.cr-eyebrow{display:flex;align-items:center;gap:12px;font:700 var(--cr-t12)/1.2 var(--cr-body);letter-spacing:.16em;text-transform:uppercase;color:var(--cr-accent)}
.cr-eyebrow::before{content:"";width:24px;height:8px;background:currentColor;transform:skewX(-32deg);flex:none}
.cr-h2{font:800 clamp(2rem,4.4vw,3.5rem)/1.04 var(--cr-display);letter-spacing:-.028em;color:var(--cr-fg);overflow-wrap:anywhere}
.cr-intro{font-size:var(--cr-t16);color:var(--cr-fg-2);max-width:62ch}
.cr-mark{background:linear-gradient(var(--cr-accent),var(--cr-accent)) 0 94%/100% .09em no-repeat;color:var(--cr-accent);-webkit-box-decoration-break:clone;box-decoration-break:clone}
.cr-sh{display:grid;gap:var(--cr-s3);margin-bottom:var(--cr-s6)}
.cr-sh-main{display:grid;gap:var(--cr-s3);align-content:start}
.cr-sh--stacked{text-align:center;justify-items:center}
.cr-sh--stacked .cr-eyebrow{justify-content:center}
.cr-sh-num{font:900 3rem/1 var(--cr-display);color:var(--cr-accent);font-variant-numeric:tabular-nums}
@media (min-width:900px){
  .cr-sh--split{grid-template-columns:repeat(12,minmax(0,1fr));column-gap:var(--cr-s4);align-items:end}
  .cr-sh--split .cr-sh-main{grid-column:1/8}
  .cr-sh--split .cr-intro{grid-column:9/13}
  .cr-sh--side-rail{grid-template-columns:auto minmax(0,1fr);column-gap:var(--cr-s5)}
  .cr-sh--side-rail .cr-sh-num{font-size:5rem;grid-row:1/3}
  .cr-sh--side-rail .cr-intro{grid-column:2}
}
@media (max-width:899px){.cr-sh--side-rail{grid-template-columns:auto minmax(0,1fr);column-gap:var(--cr-s3)}.cr-sh--side-rail .cr-intro{grid-column:1/-1}}

/* buttons: one system, windshield-cut corners */
.cr-btn{--cr-cut:12px;display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:48px;padding:0 var(--cr-s4);font:700 .9375rem/1.1 var(--cr-body);letter-spacing:.01em;text-align:center;text-decoration:none;border:0;cursor:pointer;border-radius:0;
  clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut));
  transition:background-color var(--cr-dur) var(--cr-ease),color var(--cr-dur) var(--cr-ease),transform var(--cr-dur) var(--cr-ease)}
.cr-btn svg{flex:none;transition:transform var(--cr-dur) var(--cr-ease)}
.cr-btn:hover svg{transform:translateX(3px)}
.cr-btn:focus-visible{clip-path:none;outline:3px solid var(--cr-fg);outline-offset:3px}
.cr-btn--primary{background:var(--cr-action-bg);color:var(--cr-on-action);border-color:var(--cr-action-bg)}
.cr-btn--primary:hover{background:var(--cr-red-deep);color:#fff}
.cr-btn--primary:active{background:var(--cr-red-press);color:#fff}
.cr-btn--ink{background:var(--cr-ink);color:#fff}
.cr-btn--ink:hover{background:var(--cr-red);color:#fff}
.cr-btn--ink:active{background:var(--cr-red-press);color:#fff}
.cr-btn--light{background:#fff;color:var(--cr-ink)}
.cr-btn--light:hover{background:var(--cr-stage);color:var(--cr-ink)}
.cr-btn--light:active{background:var(--cr-line);color:var(--cr-ink)}
.cr-btn:disabled{background:var(--cr-stage);color:var(--cr-muted-light);cursor:not-allowed}
.cr-btn--ghost{background:transparent;color:var(--cr-ink);box-shadow:inset 0 0 0 2px var(--cr-ink)}
.cr-btn--ghost:hover{background:var(--cr-ink);color:#fff}
.cr-btn--ghost:active{background:var(--cr-red-press);color:#fff;box-shadow:none}
.cr-btn--block{width:100%}
.cr-link{display:inline-flex;align-items:center;gap:8px;min-height:44px;font-weight:700;color:var(--cr-fg);text-decoration:underline;text-decoration-color:var(--cr-accent);text-decoration-thickness:2px;text-underline-offset:5px;transition:color var(--cr-dur) var(--cr-ease)}
.cr-link:hover{color:var(--cr-accent)}

/* reveal on scroll (hidden state only when JS has run) */
.cr-js .cr-reveal{opacity:0;transform:translateY(16px);transition:opacity 400ms var(--cr-ease),transform 400ms var(--cr-ease)}
.cr-js .cr-reveal.is-in{opacity:1;transform:none}

/* placeholder + photo treatments */
.cr-ph{width:100%;height:100%;min-height:120px;display:grid;place-content:center;justify-items:center;gap:8px;padding:var(--cr-s3);text-align:center;background:var(--cr-stage);color:var(--cr-muted-light);font-size:var(--cr-t12);line-height:1.4}
.cr-photo{--cr-cut:22px;position:relative;isolation:isolate;overflow:hidden;background:var(--cr-stage);width:100%;
  clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut))}
.cr-photo img{width:100%;height:100%;object-fit:cover;filter:grayscale(.35) contrast(1.05)}
.cr-photo--logo{background:#fff}
.cr-photo--logo img{object-fit:contain;filter:none;padding:0;transform:scale(1.4)}
.cr-photo--logo::after{display:none}
.cr-photo::after{content:"";position:absolute;inset:0;background:linear-gradient(135deg,rgba(20,18,17,.3),rgba(163,22,27,.24));mix-blend-mode:multiply;pointer-events:none}
.cr-avatar{width:48px;height:48px;border-radius:50%;overflow:hidden;flex:none;display:grid;place-items:center;background:var(--cr-ink);color:#fff;font:800 var(--cr-t14)/1 var(--cr-display)}
.cr-avatar img{width:100%;height:100%;object-fit:cover}

/* logo (crop of the square logo file to the wordmark band) */
.cr-logo{position:relative;display:block;aspect-ratio:12/5;overflow:hidden;isolation:isolate}
.cr-logo img{position:absolute;left:50%;top:50%;width:104%;max-width:none;height:auto;transform:translate(-50%,-50%);mix-blend-mode:multiply}
.cr-logo-fallback{display:inline-block;font:900 1.5rem/1 var(--cr-display);color:var(--cr-ink)}
.cr-logo-fallback b{color:var(--cr-red);font-weight:900}

/* loader */
.cr-loader{position:fixed;inset:0;z-index:var(--cr-z-loader);background:#fff;color:var(--cr-ink);display:grid;place-items:center;padding:var(--cr-s4);transition:opacity 300ms var(--cr-ease)}
.cr-loader.is-leaving{opacity:0}
.cr-loader-in{display:grid;justify-items:center;gap:var(--cr-s3)}
.cr-loader .cr-logo{width:min(260px,64vw)}
.cr-loader-bar{--cr-cut:10px;width:min(260px,64vw);height:10px;background:var(--cr-stage);clip-path:polygon(0 0,100% 0,calc(100% - var(--cr-cut)) 100%,0 100%)}
.cr-loader-bar span{display:block;height:100%;background:var(--cr-red);transform-origin:left;animation:cr-fill 1.2s var(--cr-ease) forwards}
.cr-loader p{font:700 var(--cr-t12)/1 var(--cr-body);letter-spacing:.16em;text-transform:uppercase;color:var(--cr-ink)}
@keyframes cr-fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}

/* navigation (two-tier) */
.cr-header{--cr-bar-h:var(--cr-nav-h);position:fixed;top:0;left:0;right:0;z-index:var(--cr-z-nav);background:var(--cr-white)}
.cr-header.is-scrolled{--cr-bar-h:calc(var(--cr-nav-h) - 12px)}

.cr-bar{height:var(--cr-bar-h);background:var(--cr-white);border-bottom:1px solid var(--cr-line);color:var(--cr-on-light);transition:height var(--cr-dur) var(--cr-ease),background-color var(--cr-dur) var(--cr-ease),box-shadow var(--cr-dur) var(--cr-ease),border-color var(--cr-dur) var(--cr-ease)}
.cr-header.is-scrolled .cr-bar{background:var(--cr-white);border-bottom-color:var(--cr-line);box-shadow:var(--cr-sh1)}
.cr-bar-in{height:100%;display:flex;align-items:center;justify-content:space-between;gap:var(--cr-s4)}
.cr-brand{display:block;flex:none;min-height:44px}
.cr-brand .cr-logo{width:calc(var(--cr-bar-h)*1.9);transition:width var(--cr-dur) var(--cr-ease)}
.cr-links{display:none;min-width:0;overflow-x:auto;scrollbar-width:none;-ms-overflow-style:none}
.cr-links::-webkit-scrollbar{display:none}
.cr-links a{position:relative;display:inline-flex;align-items:center;min-height:44px;white-space:nowrap;font:600 .9375rem/1 var(--cr-body);color:var(--cr-on-light);transition:color var(--cr-dur) var(--cr-ease)}
.cr-links a::after{content:"";position:absolute;left:0;right:0;bottom:6px;height:3px;background:var(--cr-red);transform:scaleX(0);transform-origin:left;transition:transform var(--cr-dur) var(--cr-ease)}
.cr-links a:hover{color:var(--cr-red)}
.cr-links a:hover::after{transform:scaleX(1)}
.cr-bar-cta{display:none}
.cr-burger{display:inline-flex;align-items:center;justify-content:center;width:48px;height:48px;background:var(--cr-ink);color:#fff;border-radius:var(--cr-r-sm)}
.cr-burger:hover{background:var(--cr-red);color:#fff}
.cr-menu{position:fixed;top:0;right:0;bottom:0;width:min(88vw,360px);z-index:var(--cr-z-menu);background:var(--cr-white);color:var(--cr-on-light);padding:var(--cr-s4);display:flex;flex-direction:column;gap:var(--cr-s3);transform:translateX(100%);visibility:hidden;transition:transform var(--cr-dur) var(--cr-ease),visibility 0s linear var(--cr-dur);box-shadow:var(--cr-sh2)}
.cr-menu.is-open{transform:none;visibility:visible;transition:transform var(--cr-dur) var(--cr-ease),visibility 0s}
.cr-menu-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--cr-s2)}
.cr-menu-top .cr-logo{width:130px}
.cr-menu-close{width:48px;height:48px;display:inline-flex;align-items:center;justify-content:center;background:var(--cr-stage);color:var(--cr-ink);border-radius:var(--cr-r-sm)}
.cr-menu-close:hover{background:var(--cr-ink);color:#fff}
.cr-menu nav{display:grid;min-height:0;overflow-y:auto;scrollbar-width:thin}
.cr-menu nav a{display:flex;align-items:center;min-height:52px;font:800 1.25rem/1 var(--cr-display);color:var(--cr-on-light);border-bottom:1px solid var(--cr-line)}
.cr-menu nav a:hover{color:var(--cr-red)}
.cr-scrim{position:fixed;inset:0;z-index:calc(var(--cr-z-menu) - 1);background:rgba(20,18,17,.55)}
@media (min-width:1024px){
  .cr-bar-in{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);justify-content:initial;gap:var(--cr-s4)}
  .cr-brand{justify-self:start}
  .cr-links{display:flex;flex:initial;justify-content:center;gap:var(--cr-s3)}
  .cr-bar-cta{display:inline-flex;justify-self:end;flex:none}
  .cr-burger{display:none}
}

/* hero */
.cr-hero{--cr-fg:var(--cr-on-light);position:relative;background:var(--cr-white);color:var(--cr-fg);min-height:clamp(640px,100svh,960px);padding-top:calc(var(--cr-nav-h) + var(--cr-s3));display:flex;flex-direction:column;scroll-margin-top:0;overflow:clip}
.cr-hero-main{flex:1;display:grid;align-content:center;padding-block:var(--cr-s5) var(--cr-s6)}
.cr-hero-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--cr-s5);align-items:center}
.cr-hero-copy{display:grid;gap:var(--cr-s4);align-content:start}
.cr-hero-brand{font:900 clamp(2.9rem,8.2vw,6rem)/.82 var(--cr-display);letter-spacing:-.05em;color:var(--cr-ink);overflow-wrap:anywhere}
.cr-hero-brand b{color:var(--cr-red);font-weight:900}
.cr-hero-sub{font:800 clamp(1.0625rem,2vw,1.5rem)/1.35 var(--cr-display);letter-spacing:-.01em;color:var(--cr-muted-light);max-width:36ch}
@media (max-width:599px){.cr-hero-sub{font-size:.9375rem}}
.cr-hero-desc{font-size:1.0625rem;color:var(--cr-muted-light);max-width:46ch}
.cr-hero-cta{display:grid;gap:var(--cr-s2);justify-items:stretch}
.cr-hero-proof{display:flex;flex-wrap:wrap;align-items:center;gap:var(--cr-s2) var(--cr-s4);padding-top:var(--cr-s2)}
.cr-hero-rating{display:inline-flex;align-items:center;gap:8px;font-size:var(--cr-t14);color:var(--cr-muted-light)}
.cr-hero-rating .cr-stars{gap:2px}
.cr-hero-rating b{font:800 var(--cr-t16)/1 var(--cr-display);color:var(--cr-on-light)}
.cr-hero-call{display:inline-flex;align-items:center;gap:8px;min-height:44px;font:700 var(--cr-t14)/1.2 var(--cr-body);color:var(--cr-on-light);text-decoration:underline;text-decoration-color:var(--cr-line);text-decoration-thickness:2px;text-underline-offset:4px;transition:color var(--cr-dur) var(--cr-ease)}
.cr-hero-call svg{color:var(--cr-red);flex:none}
.cr-hero-call:hover{color:var(--cr-red);text-decoration-color:var(--cr-red)}

/* hero photo card */
.cr-hero-stage{position:relative;isolation:isolate}
.cr-hero-card{--cr-cut:22px;position:relative;isolation:isolate;overflow:hidden;aspect-ratio:4/3;width:100%;background:var(--cr-stage);
  clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut));
  filter:drop-shadow(0 20px 32px rgba(20,18,17,.22));transform:translate3d(0,calc(var(--cr-py,0)*-.02px),0)}
.cr-hero-card .cr-carimg{width:100%;height:100%;object-fit:cover;object-position:center 50%}
.cr-hero-card .cr-ph{background:var(--cr-stage)}
.cr-hero-card::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,18,17,.34) 0%,rgba(20,18,17,0) 32%,rgba(20,18,17,.08) 55%,rgba(20,18,17,.92) 100%);pointer-events:none}
.cr-live{position:absolute;top:12px;left:12px;z-index:var(--cr-z-raised);display:inline-flex;align-items:center;gap:7px;background:#fff;color:var(--cr-on-light);padding:8px 12px;font:700 var(--cr-t12)/1 var(--cr-body);--cr-cut:8px;
  clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut))}
.cr-live i{width:7px;height:7px;border-radius:50%;background:#1E8A4C;animation:cr-pulse 2.4s var(--cr-ease) infinite}
@keyframes cr-pulse{0%,100%{box-shadow:0 0 0 2px rgba(30,138,76,.3)}50%{box-shadow:0 0 0 6px rgba(30,138,76,.06)}}
.cr-hero-bar{position:absolute;left:0;right:0;bottom:0;z-index:var(--cr-z-raised);display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:var(--cr-s2) var(--cr-s3);padding:var(--cr-s5) var(--cr-s3) var(--cr-s4)}
.cr-hero-price small{display:block;margin-bottom:6px;font:700 .625rem/1 var(--cr-body);letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.78)}
.cr-hero-price>span{display:flex;align-items:baseline;gap:6px;font:700 var(--cr-t12)/1 var(--cr-body);letter-spacing:.06em;color:rgba(255,255,255,.86)}
.cr-hero-price b{font:900 var(--cr-t16)/.9 var(--cr-display);letter-spacing:-.04em;color:#fff;font-variant-numeric:tabular-nums}
.cr-hero-model{display:none;flex:1;min-width:0}
.cr-hero-model b{display:block;font:800 var(--cr-t16)/1.2 var(--cr-display);color:#fff}
.cr-hero-model span{display:block;font-size:var(--cr-t12);color:rgba(255,255,255,.8)}
.cr-hero-see{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 14px;background:#fff;color:var(--cr-ink);font:700 var(--cr-t14)/1 var(--cr-body);--cr-cut:10px;
  clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut));transition:background-color var(--cr-dur) var(--cr-ease)}
.cr-hero-see:hover{background:var(--cr-stage);color:var(--cr-ink)}
.cr-hero-see svg{transition:transform var(--cr-dur) var(--cr-ease)}
.cr-hero-see:hover svg{transform:translateX(3px)}
@media (min-width:600px){.cr-hero-model{display:block}}

/* trust band (compact, headerless strip below the hero) */
.cr-trustband{background:var(--cr-cream);border-block:1px solid var(--cr-line);padding-block:var(--cr-s4)}
.cr-trust-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}
.cr-trust-item{display:grid;justify-items:center;align-content:start;gap:10px;text-align:center;padding:var(--cr-s3) var(--cr-s2);border-top:1px solid var(--cr-line)}
.cr-trust-item:first-child{border-top:0}
.cr-trust-item:nth-child(2n){border-left:1px solid var(--cr-line)}
.cr-trust-item:nth-child(-n+2){border-top:0}
.cr-trust-ico{width:40px;height:40px;display:grid;place-items:center;background:var(--cr-red);color:#fff;--cr-cut:9px;clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut))}
.cr-trust-item div{display:grid;justify-items:center;gap:3px}
.cr-trust-item b{font:800 var(--cr-t14)/1.25 var(--cr-display);color:var(--cr-on-light)}
.cr-trust-item div span{font-size:var(--cr-t12);line-height:1.4;color:var(--cr-muted-light);max-width:26ch}
@media (min-width:1024px){
  .cr-trust-grid{grid-template-columns:repeat(4,minmax(0,1fr))}
  .cr-trust-item{border-top:0;border-left:1px solid var(--cr-line)}
  .cr-trust-item:first-child{border-left:0}
}

/* hero entrance */
.cr-js .cr-hero .cr-hero-stage,.cr-js .cr-hero .cr-fade{opacity:0}
.cr-js .cr-hero .cr-hero-stage{transform:translateY(24px)}
.cr-js .cr-hero .cr-fade{transform:translateY(12px)}
.cr-ready .cr-hero .cr-hero-stage{opacity:1;transform:none;transition:opacity 400ms var(--cr-ease) 120ms,transform 450ms var(--cr-ease) 120ms}
.cr-ready .cr-hero .cr-fade{opacity:1;transform:none;transition:opacity 350ms var(--cr-ease) var(--cr-d,0ms),transform 350ms var(--cr-ease) var(--cr-d,0ms)}
@media (min-width:600px){.cr-hero-cta{grid-template-columns:repeat(2,max-content);gap:var(--cr-s3);justify-items:start}}
@media (min-width:1024px){
  .cr-hero-main{padding-block:var(--cr-s6)}
  .cr-hero-grid{grid-template-columns:minmax(0,5.5fr) minmax(0,6.5fr);column-gap:clamp(32px,4vw,64px);align-items:center}
  .cr-hero-card{aspect-ratio:16/11}
  .cr-hero-bar{padding:var(--cr-s6) var(--cr-s4) var(--cr-s4)}
}

/* fleet strip */
.cr-fleet-controls{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:var(--cr-s3);margin-bottom:var(--cr-s4)}
.cr-chips{display:flex;flex-wrap:wrap;gap:var(--cr-s2)}
.cr-filter{min-height:44px;padding:0 var(--cr-s3);background:var(--cr-white);color:var(--cr-on-light);border:2px solid var(--cr-ink);font:700 var(--cr-t14)/1 var(--cr-body);border-radius:var(--cr-r-sm);transition:background-color var(--cr-dur) var(--cr-ease),color var(--cr-dur) var(--cr-ease)}
.cr-filter:hover{background:var(--cr-stage);color:var(--cr-on-light)}
.cr-filter[aria-pressed="true"]{background:var(--cr-ink);color:#fff;border-color:var(--cr-ink)}
.cr-arrows{display:flex;gap:var(--cr-s2)}
.cr-arrow{width:48px;height:48px;display:inline-flex;align-items:center;justify-content:center;background:var(--cr-ink);color:#fff;border-radius:var(--cr-r-sm);transition:background-color var(--cr-dur) var(--cr-ease)}
.cr-arrow:hover{background:var(--cr-red);color:#fff}
.cr-arrow--prev svg{transform:rotate(180deg)}
.cr-strip{display:flex;gap:var(--cr-s4);overflow-x:auto;scroll-snap-type:x mandatory;margin-inline:calc(-1*var(--cr-gut));padding:var(--cr-s1) var(--cr-gut) var(--cr-s4);scroll-padding-inline:var(--cr-gut);align-items:flex-start;overscroll-behavior-x:contain}
.cr-car{flex:0 0 80vw;max-width:380px;scroll-snap-align:start;display:flex;align-items:flex-start}
@media (min-width:768px){.cr-car{flex-basis:380px}}
.cr-card{width:100%;display:flex;flex-direction:column;background:var(--cr-white);color:var(--cr-on-light);border:1px solid var(--cr-line);border-radius:var(--cr-r-md);overflow:hidden;box-shadow:var(--cr-sh1);transition:transform var(--cr-dur) var(--cr-ease),box-shadow var(--cr-dur) var(--cr-ease)}
.cr-card:hover{transform:translateY(-4px);box-shadow:var(--cr-sh2)}
.cr-fstage{position:relative;isolation:isolate;aspect-ratio:16/10;background:var(--cr-stage);display:grid;place-items:center;overflow:hidden}
.cr-fstage .cr-carimg{width:100%;height:100%;object-fit:cover;object-position:center top;transform:translateY(-16%);transition:transform 400ms var(--cr-ease)}
.cr-card:hover .cr-fstage .cr-carimg{transform:translateY(-16%) scale(1.05)}
.cr-fstage::after{content:"";position:absolute;left:0;right:0;bottom:0;height:32%;background:linear-gradient(180deg,rgba(20,18,17,0),rgba(20,18,17,.32));z-index:0;pointer-events:none}
.cr-fstage .cr-ph{background:transparent}
.cr-chip{position:absolute;top:12px;left:12px;z-index:var(--cr-z-base);background:var(--cr-ink);color:var(--cr-on-dark);padding:6px 10px;font:700 var(--cr-t12)/1 var(--cr-body);letter-spacing:.08em;text-transform:uppercase}
.cr-card-body{display:flex;flex-direction:column;padding:var(--cr-s4);flex:1}
.cr-card-head{display:flex;justify-content:space-between;align-items:flex-start;gap:var(--cr-s3);margin-bottom:var(--cr-s2)}
.cr-card h3{font:800 var(--cr-t20)/1.15 var(--cr-display);color:var(--cr-on-light);letter-spacing:-.01em}
.cr-rate{text-align:right;flex:none}
.cr-rate b{display:block;font:900 1.125rem/1.15 var(--cr-display);color:var(--cr-red);font-variant-numeric:tabular-nums;white-space:nowrap}
.cr-rate small{display:block;font-size:var(--cr-t12);color:var(--cr-muted-light)}
@media (max-width:767px){
  .cr-card-head{gap:var(--cr-s2)}
  .cr-card h3{font-size:var(--cr-t16);line-height:1.2}
  .cr-rate b{font-size:.9375rem}
  .cr-rate small{font-size:.6875rem}
}
.cr-specs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--cr-s2) var(--cr-s3);padding-block:var(--cr-s3);border-block:1px solid var(--cr-line)}
.cr-specs li{display:flex;align-items:center;gap:8px;font-size:var(--cr-t14);color:var(--cr-on-light);min-width:0}
.cr-specs svg{color:var(--cr-red);flex:none}
.cr-card-actions{display:grid;gap:var(--cr-s2);margin-top:var(--cr-s2)}
/* car detail (full-screen modal) */
.cr-detail{position:fixed;inset:0;z-index:130;background:var(--cr-white);color:var(--cr-on-light);overflow-y:auto;overscroll-behavior:contain;animation:cr-modal-in 200ms var(--cr-ease)}
.cr-detail-bar{position:sticky;top:0;z-index:var(--cr-z-raised);display:flex;align-items:center;justify-content:space-between;gap:var(--cr-s3);padding:var(--cr-s2) var(--cr-gut);background:var(--cr-ink);color:var(--cr-on-dark)}
.cr-detail-bar>div{display:grid;gap:2px;min-width:0}
.cr-detail-bar small{font:700 var(--cr-t12)/1 var(--cr-body);letter-spacing:.16em;text-transform:uppercase;color:var(--cr-red-lite)}
.cr-detail-bar b{font:800 clamp(1.125rem,2.8vw,1.5rem)/1.1 var(--cr-display);color:#fff;overflow-wrap:anywhere}
.cr-detail-close{width:44px;height:44px;display:grid;place-items:center;flex:none;background:#fff;color:var(--cr-ink);border-radius:var(--cr-r-sm);transition:background-color var(--cr-dur) var(--cr-ease),color var(--cr-dur) var(--cr-ease)}
.cr-detail-close:hover{background:var(--cr-red);color:#fff}
.cr-detail-hero{position:relative;aspect-ratio:16/9;background:var(--cr-stage);overflow:hidden;--cr-cut:20px;
  clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut))}
.cr-detail-hero img{width:100%;height:100%;object-fit:cover;transform:translateY(-10%)}
.cr-detail-hero .cr-ph{background:transparent}
.cr-detail-hero .cr-ph{background:transparent}
.cr-detail-hero-tag{position:absolute;top:12px;left:12px;z-index:var(--cr-z-base);background:var(--cr-ink);color:#fff;padding:7px 10px;font:700 var(--cr-t12)/1 var(--cr-body);letter-spacing:.08em;text-transform:uppercase}
.cr-detail-hero-price{position:absolute;right:12px;bottom:12px;z-index:var(--cr-z-base);background:rgba(20,18,17,.88);color:#fff;padding:10px 14px;display:grid;gap:2px;text-align:right}
.cr-detail-hero-price small{font:700 var(--cr-t12)/1 var(--cr-body);letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.72)}
.cr-detail-hero-price b{font:900 clamp(1.5rem,3.6vw,2rem)/1 var(--cr-display);color:#fff;font-variant-numeric:tabular-nums}
.cr-detail-fig{position:relative;aspect-ratio:2/1;background:var(--cr-stage);overflow:hidden;--cr-cut:20px;
  clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut))}
.cr-detail-fig img{width:100%;height:100%;object-fit:cover;object-position:center center}
.cr-detail-fig .cr-ph{background:transparent}
.cr-detail-tag{position:absolute;top:12px;left:12px;z-index:var(--cr-z-base);background:var(--cr-ink);color:#fff;padding:7px 10px;font:700 var(--cr-t12)/1 var(--cr-body);letter-spacing:.08em;text-transform:uppercase}
.cr-detail-wrap{width:100%;max-width:calc(var(--cr-max) + 2*var(--cr-gut));margin-inline:auto;padding:var(--cr-s4) var(--cr-gut) var(--cr-s4);display:grid;gap:var(--cr-s5);align-content:start}
.cr-detail-body{display:grid;gap:var(--cr-s5);align-content:start}
.cr-detail-col{display:grid;gap:var(--cr-s4);align-content:start}
.cr-detail-title{font:900 clamp(1.75rem,4vw,2.5rem)/1.05 var(--cr-display);color:var(--cr-on-light);letter-spacing:-.02em}
.cr-detail-sub{font:700 var(--cr-t14)/1.3 var(--cr-body);color:var(--cr-muted-light)}
.cr-fee-note{margin-top:var(--cr-s3);font-size:var(--cr-t14);line-height:1.6;color:var(--cr-muted-light);max-width:70ch}
.cr-fee-note b{color:var(--cr-on-light)}
.cr-calc{margin-top:var(--cr-s4);border-top:3px solid var(--cr-ink);padding-top:var(--cr-s3);display:grid;gap:var(--cr-s3)}
.cr-calc h4{font:800 var(--cr-t16)/1.2 var(--cr-display);color:var(--cr-on-light)}
.cr-calc-sub{font-size:var(--cr-t12);line-height:1.4;color:var(--cr-muted-light)}
.cr-calc-grid{display:grid;grid-template-columns:auto minmax(0,1fr);gap:var(--cr-s3);align-items:start}
.cr-calc-days{display:grid;gap:6px;justify-items:start}
.cr-calc-days label{font:700 var(--cr-t12)/1 var(--cr-body);letter-spacing:.08em;text-transform:uppercase;color:var(--cr-muted-light)}
.cr-daystep{display:flex;flex-direction:row;flex-wrap:nowrap;align-items:stretch;width:max-content}
.cr-daystep button{flex:0 0 auto;width:44px;height:44px;display:grid;place-items:center;background:var(--cr-ink);color:#fff;transition:background-color var(--cr-dur) var(--cr-ease)}
.cr-daystep button:hover:not(:disabled){background:var(--cr-red)}
.cr-daystep button:disabled{background:var(--cr-stage);color:var(--cr-muted-light);cursor:not-allowed}
.cr-daystep input{flex:0 0 auto;width:68px;height:44px;padding:0;text-align:center;background:var(--cr-white);color:var(--cr-on-light);border:0;font:800 var(--cr-t16)/1 var(--cr-display);font-variant-numeric:tabular-nums;-moz-appearance:textfield;appearance:textfield}
.cr-daystep input::-webkit-outer-spin-button,.cr-daystep input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}
.cr-daystep input:focus-visible{outline:2px solid var(--cr-red);outline-offset:-6px}
.cr-calc-rows{display:grid}
.cr-calc-rows>div{display:flex;justify-content:space-between;align-items:baseline;gap:var(--cr-s2);padding:9px 0;border-bottom:1px solid var(--cr-line)}
.cr-calc-rows>div:first-child{padding-top:0}
.cr-calc-rows>div:last-child{border-bottom:0;padding-bottom:0}
.cr-calc-rows dt{font-size:var(--cr-t14);color:var(--cr-muted-light);min-width:0}
.cr-calc-rows dt small{display:block;font:700 var(--cr-t12)/1.3 var(--cr-body);letter-spacing:.04em;text-transform:uppercase;color:var(--cr-muted-light)}
.cr-calc-rows dt small.is-promo{color:var(--cr-red)}
.cr-calc-rows dd{font:800 var(--cr-t16)/1.1 var(--cr-display);color:var(--cr-on-light);font-variant-numeric:tabular-nums;text-align:right;white-space:nowrap}
.cr-calc-rows .is-total dt{color:var(--cr-on-light);font-weight:700}
.cr-calc-rows .is-total dd{font-size:var(--cr-t20)}
.cr-calc-rows .is-save dd,.cr-calc-rows .is-fee dd{color:var(--cr-on-light)}
@media (max-width:479px){
  .cr-calc-grid{gap:var(--cr-s2)}
  .cr-daystep button{width:38px;height:40px}
  .cr-daystep input{width:56px;height:40px}
  .cr-calc-rows dt{font-size:var(--cr-t12)}
  .cr-calc-rows dd{font-size:var(--cr-t14)}
  .cr-calc-rows .is-total dd{font-size:var(--cr-t16)}
}
.cr-promo-hint{margin-top:var(--cr-s2);font-size:var(--cr-t14);line-height:1.6;color:var(--cr-muted-light);max-width:70ch}
.cr-promo-hint b{color:var(--cr-red)}
.cr-detail-desc{color:var(--cr-muted-light);max-width:62ch;line-height:1.6}
.cr-detail-sec{display:grid;gap:var(--cr-s2);align-content:start}
.cr-detail-sec h3{font:900 var(--cr-t18,1.125rem)/1.15 var(--cr-display);color:var(--cr-on-light);letter-spacing:-.01em}
.cr-detail-specs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--cr-s2) var(--cr-s3);padding-block:var(--cr-s3);border-block:1px solid var(--cr-line);list-style:none}
.cr-detail-specs li{display:flex;align-items:center;gap:8px;font-size:var(--cr-t14);color:var(--cr-on-light);min-width:0}
.cr-detail-specs svg{color:var(--cr-red);flex:none}
.cr-detail-note{display:flex;gap:8px;align-items:flex-start;margin-top:var(--cr-s2);font-size:var(--cr-t14);color:var(--cr-muted-light)}
.cr-detail-note svg{color:var(--cr-red);flex:none;margin-top:3px}
.cr-detail-perks{display:grid;gap:8px}
.cr-detail-perks li{display:flex;gap:8px;align-items:flex-start;font-size:var(--cr-t14);color:var(--cr-on-light)}
.cr-detail-perks svg{color:var(--cr-red);flex:none;margin-top:3px}
.cr-price-table{display:grid}
.cr-price-head,.cr-price-row{display:grid;grid-template-columns:minmax(0,1fr) 1fr}
.cr-price-head{font:700 var(--cr-t12)/1 var(--cr-body);letter-spacing:.08em;text-transform:uppercase;color:var(--cr-muted-light);border-bottom:1px solid var(--cr-line)}
.cr-price-head span{padding:6px 0}
.cr-price-head span:not(:first-child){text-align:right}
.cr-price-row{border-bottom:1px solid var(--cr-line)}
.cr-price-row:last-child{border-bottom:0}
.cr-price-row span{padding:8px 0;font-size:var(--cr-t14);color:var(--cr-on-light)}
.cr-price-row span:not(:first-child){text-align:right;font:800 var(--cr-t14)/1.2 var(--cr-display);font-variant-numeric:tabular-nums}
.cr-price-row span:first-child{color:var(--cr-on-light);font-weight:700}
.cr-price-row.is-promo span{color:var(--cr-red)}
.cr-price-note{margin-left:6px;font:700 var(--cr-t12)/1 var(--cr-body);letter-spacing:.02em;color:var(--cr-red)}
.cr-detail-cta{display:grid;gap:var(--cr-s2);margin-top:var(--cr-s2)}
.cr-detail-cta--mobile{display:none}
@media (max-width:899px){.cr-detail-cta--desktop{display:none}.cr-detail-cta--mobile{display:grid}}
.cr-detail-titleblock{display:grid;gap:var(--cr-s2)}
.cr-detail-titleblock--mobile{display:none}
.cr-detail-nav{display:grid;grid-template-columns:1fr 1fr;gap:var(--cr-s2);padding:var(--cr-s4) var(--cr-gut) var(--cr-s6);border-top:1px solid var(--cr-line);background:transparent}
@media (max-width:899px){
  .cr-detail-titleblock--mobile{display:grid}
  .cr-detail-titleblock--desktop{display:none}
  .cr-detail-navname{display:none !important}
}
.cr-detail-navbtn{display:grid;grid-template-columns:56px 1fr;gap:var(--cr-s2);align-items:center;padding:var(--cr-s2);background:#fff;color:var(--cr-on-light);border:1px solid var(--cr-line);text-align:left;transition:background-color var(--cr-dur) var(--cr-ease),border-color var(--cr-dur) var(--cr-ease),transform var(--cr-dur) var(--cr-ease)}
.cr-detail-navbtn:hover:not(:disabled){border-color:var(--cr-ink);background:var(--cr-stage)}
.cr-detail-navbtn:disabled{opacity:.35;cursor:not-allowed}
.cr-detail-navbtn img{width:56px;height:44px;object-fit:cover}
.cr-detail-navbtn small{display:block;font:700 var(--cr-t12)/1.2 var(--cr-body);letter-spacing:.12em;text-transform:uppercase;color:var(--cr-muted-light)}
.cr-detail-navbtn b{display:block;font:800 var(--cr-t14)/1.25 var(--cr-display);color:var(--cr-on-light);overflow-wrap:anywhere}
.cr-detail-navbtn--next{grid-template-columns:1fr 56px;text-align:right}
.cr-detail-navbtn--next img{order:2}
.cr-detail-navbtn--next>div{order:1}

@media (min-width:900px){
  .cr-detail-wrap{padding:var(--cr-s5) var(--cr-gut) var(--cr-s4)}
  .cr-detail-body{grid-template-columns:minmax(0,7fr) minmax(0,5fr);column-gap:var(--cr-s6)}
  .cr-detail-nav{grid-template-columns:minmax(0,1fr) minmax(0,1fr);padding-inline:var(--cr-gut)}
}

/* rates */
.cr-rt-grid{display:none;gap:var(--cr-s5)}
.cr-rt{width:100%;border-collapse:collapse;color:var(--cr-on-light)}
.cr-rt th,.cr-rt td{text-align:left;padding:var(--cr-s3) 6px;vertical-align:middle;border-bottom:1px solid var(--cr-line)}
.cr-rt thead th{font:700 var(--cr-t12)/1 var(--cr-body);letter-spacing:.14em;text-transform:uppercase;color:var(--cr-muted-light);border-bottom:3px solid var(--cr-ink);padding-block:var(--cr-s3)}
.cr-rt thead th:not(:first-child),.cr-rt td{text-align:right}
.cr-rt tbody th{font-weight:700;color:var(--cr-on-light);width:34%}
.cr-rt-car{display:flex;align-items:center;gap:8px;margin-top:0}
.cr-rt-car img,.cr-rt-car .cr-ph{width:56px;height:38px;min-height:0;flex:none;object-fit:cover;border:1px solid var(--cr-line)}
.cr-rt-car .cr-ph{padding:0;gap:0}
.cr-rt-car .cr-ph span,.cr-rt-name .cr-ph span{display:none}
.cr-rt-name{display:grid;gap:3px;min-width:0}
.cr-rt-name b{font:800 var(--cr-t14)/1.2 var(--cr-display);color:var(--cr-on-light)}
.cr-rt .cr-big{font:900 var(--cr-t14)/1.1 var(--cr-display);color:var(--cr-on-light);font-variant-numeric:tabular-nums;white-space:nowrap}
.cr-rt thead th.cr-rt-promo{color:var(--cr-red)}
.cr-promo-headlink{color:inherit}
.cr-promo-headlink:hover{text-decoration:underline;text-underline-offset:4px}
.cr-rt td.cr-rt-promo .cr-big{color:var(--cr-red)}
.cr-promo-cell{position:relative;display:inline-flex;justify-content:flex-end;width:100%;color:var(--cr-red)}
.cr-promo-cell::after{content:"Minimum of 25 days";position:absolute;bottom:calc(100% + 8px);right:0;z-index:var(--cr-z-raised);padding:6px 10px;background:var(--cr-ink);color:#fff;font:700 var(--cr-t12)/1.2 var(--cr-body);letter-spacing:.02em;white-space:nowrap;opacity:0;visibility:hidden;pointer-events:none;transition:opacity var(--cr-dur) var(--cr-ease),visibility var(--cr-dur) var(--cr-ease)}
.cr-promo-cell:hover::after,.cr-promo-cell:focus-visible::after{opacity:1;visibility:visible}
.cr-rstack{display:grid;gap:var(--cr-s4)}
.cr-rstack>div{border-top:3px solid var(--cr-ink);padding-top:var(--cr-s3);display:grid;gap:var(--cr-s2)}
.cr-rstack-head{display:flex;align-items:center;gap:12px}
.cr-rstack-head img,.cr-rstack-head .cr-ph{width:68px;height:44px;min-height:0;flex:none;object-fit:cover;border:1px solid var(--cr-line)}
.cr-rstack-head .cr-ph{padding:0;gap:0}
.cr-rstack-head .cr-ph span{display:none}
.cr-rstack h3{font:800 var(--cr-t20)/1.15 var(--cr-display);color:var(--cr-on-light)}
.cr-rstack p{font-size:var(--cr-t14);color:var(--cr-muted-light)}
.cr-rstack dl>div{display:flex;justify-content:space-between;align-items:baseline;gap:var(--cr-s3);padding:10px 0;border-bottom:1px solid var(--cr-line)}
.cr-rstack dt{font-size:var(--cr-t14);color:var(--cr-muted-light)}
.cr-rstack dd{font:800 var(--cr-t20)/1 var(--cr-display);color:var(--cr-on-light);font-variant-numeric:tabular-nums;text-align:right}
.cr-rstack dd small{display:block;font:700 var(--cr-t12)/1.4 var(--cr-body);color:var(--cr-red)}
.cr-rstack dt small{margin-left:6px;font:700 var(--cr-t12)/1 var(--cr-body);color:var(--cr-muted-light)}
.cr-rstack dl>div.is-promo{position:relative}
.cr-promo-rowlink{position:absolute;inset:0;z-index:var(--cr-z-base)}
.cr-rstack dl>div.is-promo dt,.cr-rstack dl>div.is-promo dd{color:var(--cr-red)}
.cr-rstack dl>div.is-promo dt small{color:var(--cr-red)}
.cr-rates-grid{display:grid;gap:var(--cr-s6);margin-top:var(--cr-s7)}
.cr-panel{display:grid;gap:var(--cr-s2);align-content:start;border-top:3px solid var(--cr-ink);padding-top:var(--cr-s3)}
.cr-panel h3{font:800 var(--cr-t20)/1.2 var(--cr-display);color:var(--cr-on-light);margin-bottom:var(--cr-s2)}
.cr-inc-grid{display:grid;gap:var(--cr-s5)}
.cr-inc-main,.cr-inc-side{display:grid;gap:var(--cr-s3);align-content:start}
.cr-incl h4{display:flex;gap:6px;align-items:baseline;font:800 var(--cr-t16)/1.25 var(--cr-display);color:var(--cr-on-light);letter-spacing:-.01em}
.cr-incl h4 span{color:var(--cr-red)}
.cr-incl p{font-size:var(--cr-t14);line-height:1.6;color:var(--cr-muted-light)}
.cr-inc-opt{display:grid;gap:6px;padding:var(--cr-s2) 0 var(--cr-s2) var(--cr-s3);border-left:3px solid var(--cr-red)}
.cr-inc-minor{display:grid;gap:6px}
.cr-inc-item{display:grid;gap:var(--cr-s2);padding-top:var(--cr-s4);border-top:1px dashed var(--cr-line)}
.cr-inc-opt h5,.cr-inc-minor h5{font:800 var(--cr-t14)/1.3 var(--cr-display);color:var(--cr-on-light)}
.cr-incl .cr-inc-note{font-size:var(--cr-t12)}
.cr-incl ul{display:grid;gap:4px;padding-left:1.15em;list-style:disc}
.cr-incl ul li{font-size:var(--cr-t14);line-height:1.5;color:var(--cr-muted-light)}
@media (min-width:900px){
  .cr-inc-grid{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:var(--cr-s6);align-items:start}
  .cr-inc-side{padding-left:var(--cr-s6);border-left:1px solid var(--cr-line)}
}
.cr-excl{display:grid;gap:var(--cr-s3)}
.cr-excl li{position:relative;padding-left:1.2em;font-size:var(--cr-t14);line-height:1.6;color:var(--cr-muted-light)}
.cr-excl li::before{content:"–";position:absolute;left:0;top:0;color:var(--cr-red);font-weight:800}
.cr-excl b{color:var(--cr-on-light)}
@media (min-width:768px){.cr-rt-grid{display:grid}.cr-rstack{display:none}}
@media (min-width:1024px){
  .cr-rt-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
}

/* promo (dark band) */
.cr-promo{position:relative;overflow:hidden}
.cr-promo::before{content:"";position:absolute;inset:0;background:radial-gradient(700px 440px at 6% 0%,rgba(163,22,27,.42),transparent 68%);pointer-events:none}
.cr-promo::after{content:"";position:absolute;top:-70px;right:-60px;width:300px;height:300px;border:38px solid rgba(242,87,91,.14);transform:rotate(18deg);pointer-events:none}
.cr-promo .cr-wrap{position:relative;z-index:var(--cr-z-base)}
.cr-promo-grid{display:grid;gap:var(--cr-s6)}
.cr-promo-copy{display:grid;gap:var(--cr-s3);align-content:start;justify-items:start}
.cr-promo-badge{display:inline-flex;align-items:center;gap:8px;background:var(--cr-red);color:#fff;padding:10px 16px;font:900 var(--cr-t12)/1 var(--cr-body);letter-spacing:.16em;text-transform:uppercase;--cr-cut:10px;clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut))}
.cr-promo-badge svg{color:#fff}
.cr-promo-copy .cr-h2{max-width:20ch}
.cr-promo-perks{display:grid;gap:12px;margin-block:var(--cr-s1)}
.cr-promo-perks li{display:flex;align-items:center;gap:10px;font-weight:600;color:var(--cr-fg)}
.cr-promo-perks svg{color:var(--cr-accent);flex:none}
.cr-promo-prices{position:relative;background:var(--cr-cream);color:var(--cr-on-light);padding:var(--cr-s4);border-top:6px solid var(--cr-red);--cr-cut:22px;
  clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut))}
.cr-promo-prices-head{display:flex;align-items:flex-start;justify-content:space-between;gap:var(--cr-s3);padding-bottom:var(--cr-s3);border-bottom:3px solid var(--cr-ink)}
.cr-promo-prices-head b{display:block;font:900 var(--cr-t20)/1.1 var(--cr-display);letter-spacing:-.01em;color:var(--cr-on-light)}
.cr-promo-kicker{display:block;margin-top:2px;font:700 var(--cr-t12)/1.4 var(--cr-body);letter-spacing:.14em;text-transform:uppercase;color:var(--cr-muted-light)}
.cr-promo-tag{flex:none;background:var(--cr-red);color:#fff;padding:8px 12px;font:900 var(--cr-t12)/1 var(--cr-display);letter-spacing:.12em;text-transform:uppercase;transform:rotate(-3deg)}
.cr-promo-prices ul{display:grid}
.cr-promo-prices li{display:flex;align-items:center;justify-content:space-between;gap:var(--cr-s3);padding:var(--cr-s3) 0;border-bottom:1px solid var(--cr-line)}
.cr-promo-prices li:last-child{border-bottom:0}
.cr-promo-car{display:grid;gap:2px;min-width:0}
.cr-promo-car b{font:800 var(--cr-t16)/1.2 var(--cr-display);color:var(--cr-on-light);overflow-wrap:anywhere}
.cr-promo-car span{font-size:var(--cr-t12);color:var(--cr-muted-light)}
.cr-promo-price{display:grid;justify-items:end;gap:3px;flex:none;text-align:right}
.cr-promo-was{display:flex;align-items:center;gap:6px;font-size:var(--cr-t12);line-height:1.1;color:var(--cr-muted-light)}
.cr-promo-was s{text-decoration-color:var(--cr-red);text-decoration-thickness:1.5px}
.cr-promo-off{background:rgba(163,22,27,.1);color:var(--cr-red);padding:2px 6px;font:800 var(--cr-t12)/1.2 var(--cr-body)}
.cr-promo-now{display:flex;align-items:baseline;gap:4px;white-space:nowrap}
.cr-promo-now b{font:900 clamp(1.25rem,2.4vw,1.75rem)/1 var(--cr-display);color:var(--cr-red);font-variant-numeric:tabular-nums}
.cr-promo-now small{font:700 var(--cr-t12)/1 var(--cr-body);color:var(--cr-muted-light)}
.cr-promo-fine{margin-top:var(--cr-s3);font-size:var(--cr-t12);line-height:1.5;color:var(--cr-muted-light)}
@media (min-width:900px){
  .cr-promo-grid{grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:var(--cr-s7);align-items:center}
  .cr-promo-prices{padding:var(--cr-s5) var(--cr-s5) var(--cr-s4)}
}

/* requirements (dark band) */
.cr-req{display:grid;border-top:1px solid var(--cr-ln)}
.cr-req li{display:grid;grid-template-columns:64px minmax(0,1fr);gap:var(--cr-s3);padding:var(--cr-s4) 0;border-bottom:1px solid var(--cr-ln)}
.cr-req-n{font:900 2.25rem/1 var(--cr-display);color:var(--cr-accent);font-variant-numeric:tabular-nums}
.cr-req h3{font:800 var(--cr-t20)/1.2 var(--cr-display);color:var(--cr-fg);margin-bottom:8px}
.cr-req-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px var(--cr-s3);margin-bottom:8px}
.cr-req-head h3{margin-bottom:0}
.cr-req p{font-size:var(--cr-t14);color:var(--cr-fg-2);max-width:56ch}
.cr-req-example{display:inline-flex;align-items:center;gap:6px;min-height:32px;padding:0;background:none;color:var(--cr-fg-2);font:700 var(--cr-t12)/1 var(--cr-body);letter-spacing:.04em;transition:color var(--cr-dur) var(--cr-ease)}
.cr-req-example svg{color:var(--cr-accent);transition:color var(--cr-dur) var(--cr-ease)}
.cr-req-example:hover{color:var(--cr-accent);text-decoration:underline;text-underline-offset:4px}
.cr-modal{position:fixed;inset:0;z-index:120;display:grid;place-items:center;padding:var(--cr-s4);background:rgba(20,18,17,.86);overflow-y:auto;animation:cr-modal-in 200ms var(--cr-ease)}
.cr-modal-in{width:min(720px,100%);background:#fff;color:var(--cr-on-light);box-shadow:var(--cr-sh2);border-top:6px solid var(--cr-red);
  clip-path:polygon(18px 0,100% 0,100% calc(100% - 18px),calc(100% - 18px) 100%,0 100%,0 18px);animation:cr-modal-pop 220ms var(--cr-ease)}
.cr-modal.is-closing{animation:cr-modal-out 180ms var(--cr-ease) forwards}
.cr-modal.is-closing .cr-modal-in{animation:cr-modal-pop-out 180ms var(--cr-ease) forwards}
@keyframes cr-modal-in{from{opacity:0}to{opacity:1}}
@keyframes cr-modal-out{from{opacity:1}to{opacity:0}}
@keyframes cr-modal-pop{from{opacity:0;transform:translateY(12px) scale(.98)}to{opacity:1;transform:none}}
@keyframes cr-modal-pop-out{from{opacity:1;transform:none}to{opacity:0;transform:translateY(8px) scale(.98)}}
.cr-modal-head{display:flex;align-items:center;justify-content:space-between;gap:var(--cr-s3);padding:var(--cr-s4)}
.cr-modal-head h3{font:800 var(--cr-t20)/1.2 var(--cr-display);color:var(--cr-on-light)}
.cr-modal-close{width:44px;height:44px;display:grid;place-items:center;flex:none;background:var(--cr-ink);color:#fff;border-radius:var(--cr-r-sm);transition:background-color var(--cr-dur) var(--cr-ease)}
.cr-modal-close:hover{background:var(--cr-red);color:#fff}
.cr-modal-img{display:block;width:100%;max-height:70vh;object-fit:contain;background:var(--cr-cream)}
.cr-modal--success .cr-modal-in{width:min(520px,100%);background:var(--cr-ink)}
.cr-modal--success .cr-modal-head{border-bottom:1px solid var(--cr-line-dark)}
.cr-modal--success .cr-modal-head h3{color:var(--cr-on-dark)}
.cr-modal--success .cr-modal-close{background:var(--cr-ink-2)}
.cr-modal--success .cr-form-success-ico{box-shadow:0 0 0 8px rgba(163,22,27,.22)}
.cr-modal--success .cr-modal-body{padding:var(--cr-s5) var(--cr-s4) var(--cr-s4);display:grid;gap:var(--cr-s3);justify-items:center;text-align:center}
.cr-modal--success .cr-modal-body p{margin:0;color:var(--cr-muted-dark);font:400 var(--cr-t14)/1.6 var(--cr-body);max-width:48ch}
.cr-modal--success .cr-modal-call{font-size:var(--cr-t12)}
.cr-modal--success .cr-modal-call a{color:var(--cr-red-lite);font-weight:700;text-decoration:underline;text-underline-offset:3px}
.cr-modal--success .cr-btn{margin-top:var(--cr-s1);width:100%}
@media (min-width:900px){.cr-req{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:var(--cr-s8)}.cr-req li{grid-template-columns:88px minmax(0,1fr)}.cr-req-n{font-size:3rem}}

/* why choose us */
.cr-why{display:grid;gap:var(--cr-s6)}
.cr-statement{font:800 clamp(1.375rem,2.4vw,2rem)/1.25 var(--cr-display);letter-spacing:-.015em;color:var(--cr-on-light);max-width:26em;margin-block:var(--cr-s4)}
.cr-why-list li{display:grid;grid-template-columns:48px minmax(0,1fr);gap:var(--cr-s3);padding:var(--cr-s4) var(--cr-s3);border-bottom:1px solid var(--cr-line);background:var(--cr-white);color:var(--cr-on-light);transition:background-color var(--cr-dur) var(--cr-ease)}
.cr-why-list li:first-child{border-top:3px solid var(--cr-ink)}
.cr-why-list li:hover{background:var(--cr-cream);color:var(--cr-on-light)}
.cr-why-ico{width:48px;height:48px;display:grid;place-items:center;background:var(--cr-ink);color:#fff;--cr-cut:10px;clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut))}
.cr-why-list h3{font:800 var(--cr-t20)/1.2 var(--cr-display);color:var(--cr-on-light);margin-bottom:4px}
.cr-why-list p{font-size:var(--cr-t14);color:var(--cr-muted-light)}
@media (min-width:1024px){.cr-why{grid-template-columns:minmax(0,5fr) minmax(0,7fr);column-gap:var(--cr-s8);align-items:start}}

/* how it works */
.cr-steps-wrap{position:relative}
.cr-steps{display:grid;gap:var(--cr-s5);position:relative;z-index:var(--cr-z-base)}
.cr-step{display:grid;grid-template-columns:56px minmax(0,1fr);gap:var(--cr-s3);align-items:start}
.cr-node{--cr-cut:14px;width:56px;height:56px;display:grid;place-items:center;background:var(--cr-ink);color:#fff;font:900 1.25rem/1 var(--cr-display);clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut));font-variant-numeric:tabular-nums}
.cr-step h3{font:800 var(--cr-t20)/1.2 var(--cr-display);color:var(--cr-on-light);margin-bottom:6px}
.cr-step p{font-size:var(--cr-t14);color:var(--cr-muted-light);max-width:34ch}
.cr-line-base,.cr-line-draw{position:absolute;left:27px;top:28px;bottom:28px;width:2px;background:var(--cr-line);z-index:0}
.cr-line-draw{background:var(--cr-red);transform-origin:top;transition:transform 1.2s var(--cr-ease)}
.cr-js .cr-line-draw{transform:scaleY(0)}
.cr-js .cr-line-draw.is-in{transform:scaleY(1)}
@media (min-width:900px){
  .cr-steps{grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--cr-s4)}
  .cr-step{grid-template-columns:minmax(0,1fr);gap:var(--cr-s3)}
  .cr-line-base,.cr-line-draw{left:28px;right:calc(25% - 28px);top:27px;bottom:auto;width:auto;height:2px}
  .cr-line-draw{transform-origin:left}
  .cr-js .cr-line-draw{transform:scaleX(0)}
  .cr-js .cr-line-draw.is-in{transform:scaleX(1)}
}

/* about (dark) */
.cr-about{display:grid;gap:var(--cr-s6)}
.cr-pq{font:800 clamp(1.5rem,3vw,2.5rem)/1.15 var(--cr-display);letter-spacing:-.02em;color:var(--cr-fg);margin:var(--cr-s4) 0}
.cr-pq::before{content:"\\201C";display:block;font:900 5rem/.6 var(--cr-display);color:var(--cr-accent);margin-bottom:var(--cr-s2)}
.cr-about p+p{margin-top:var(--cr-s3)}
.cr-about-text p{color:var(--cr-fg-2);max-width:62ch}
.cr-about-side{display:grid;gap:var(--cr-s4);align-content:start}
.cr-stats-wrap{grid-column:1/-1;margin-top:var(--cr-s2)}
.cr-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:1px solid var(--cr-ln)}
.cr-stats>div{padding:var(--cr-s3);border-left:1px solid var(--cr-ln)}
.cr-stats>div:first-child{padding-left:0;border-left:0}
.cr-stats>div:last-child{padding-right:0}
.cr-stats b{display:block;font:900 clamp(1.75rem,4vw,3rem)/1 var(--cr-display);color:var(--cr-fg);font-variant-numeric:tabular-nums}
.cr-stats span{font-size:var(--cr-t14);color:var(--cr-fg-2)}
@media (max-width:599px){
  .cr-stats>div{padding:var(--cr-s2) 6px}
  .cr-stats>div:first-child{padding-left:0;border-left:0}
  .cr-stats span{font-size:.6875rem;line-height:1.3}
}
@media (min-width:1024px){.cr-about{grid-template-columns:minmax(0,7fr) minmax(0,5fr);column-gap:var(--cr-s8)}}

/* testimonials */
.cr-rev{display:grid;gap:var(--cr-s4)}
.cr-featured{display:grid;gap:var(--cr-s4);align-content:start;background:var(--cr-cream);color:var(--cr-on-light);padding:var(--cr-s5) var(--cr-s4);border-left:6px solid var(--cr-red)}
.cr-stars{display:flex;gap:4px;color:var(--cr-red)}
.cr-star-off{color:var(--cr-line)}
.cr-star-on path{fill:currentColor}
.cr-featured blockquote{font:800 clamp(1.25rem,2.4vw,1.875rem)/1.3 var(--cr-display);letter-spacing:-.01em;color:var(--cr-on-light)}
.cr-who{display:flex;gap:var(--cr-s3);align-items:center}
.cr-who b{display:block;color:var(--cr-on-light)}
.cr-who span{font-size:var(--cr-t14);color:var(--cr-muted-light)}
.cr-thumbs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--cr-s2);align-content:start;max-height:392px;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;-ms-overflow-style:none}
.cr-thumbs::-webkit-scrollbar{display:none}
.cr-thumb{display:flex;gap:12px;align-items:center;text-align:left;padding:12px;min-height:64px;background:var(--cr-white);color:var(--cr-on-light);border:2px solid var(--cr-line);border-radius:var(--cr-r-sm);transition:background-color var(--cr-dur) var(--cr-ease),color var(--cr-dur) var(--cr-ease),border-color var(--cr-dur) var(--cr-ease)}
.cr-thumb:hover{border-color:var(--cr-ink);background:var(--cr-cream);color:var(--cr-on-light)}
.cr-thumb[aria-pressed="true"]{background:var(--cr-ink);color:#fff;border-color:var(--cr-ink)}
.cr-thumb[aria-pressed="true"] .cr-avatar{background:var(--cr-red);color:#fff}
.cr-thumb span.cr-tn{display:block;font:700 var(--cr-t14)/1.25 var(--cr-body);color:inherit}
.cr-thumb span.cr-tc{display:none;font-size:var(--cr-t12);color:inherit;opacity:.85}
@media (min-width:768px){.cr-thumb span.cr-tc{display:block}}
@media (min-width:1024px){.cr-rev{grid-template-columns:minmax(0,8fr) minmax(0,4fr);column-gap:var(--cr-s5)}.cr-thumbs{grid-template-columns:1fr}.cr-featured{padding:var(--cr-s6)}}

/* past customers gallery */
.cr-past-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--cr-s2);list-style:none}
.cr-past-card{--cr-cut:14px;position:relative;overflow:hidden;margin:0;height:100%;background:var(--cr-stage);
  clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut))}
.cr-past-card img{display:block;width:100%;height:100%;aspect-ratio:4/5;object-fit:cover;object-position:center 30%;transition:transform 500ms var(--cr-ease)}
.cr-past-card:hover img{transform:scale(1.04)}
.cr-past-card .cr-ph{aspect-ratio:4/5;background:var(--cr-stage)}
.cr-past-card figcaption{position:absolute;left:0;right:0;bottom:0;padding:var(--cr-s6) var(--cr-s3) var(--cr-s3);background:linear-gradient(180deg,rgba(20,18,17,0),rgba(20,18,17,.88));color:#fff}
.cr-past-card figcaption b{display:block;font:800 var(--cr-t14)/1.2 var(--cr-display);color:#fff}
.cr-past-card figcaption span{display:block;font-size:var(--cr-t12);color:rgba(255,255,255,.82)}
@media (min-width:600px){.cr-past-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--cr-s3)}}
@media (min-width:1024px){.cr-past-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}
.cr-past-more{display:none;margin-top:var(--cr-s4)}
@media (max-width:599px){
  .cr-past-grid:not(.is-expanded) li:nth-child(n+5){display:none}
  .cr-past-more{display:inline-flex}
}

/* tiktok reels deck */
.cr-tiktok-deck{position:relative;isolation:isolate;margin-top:var(--cr-s5);background:transparent;color:var(--cr-on-light);padding-block:var(--cr-s4) var(--cr-s5);overflow:hidden;
  clip-path:polygon(26px 0,100% 0,100% calc(100% - 26px),calc(100% - 26px) 100%,0 100%,0 26px)}
.cr-tiktok-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:var(--cr-s3);padding:var(--cr-s2) var(--cr-gut) 0}
.cr-tiktok-follow{display:inline-flex;align-items:center;gap:12px;min-height:52px;padding:0 var(--cr-s4);background:var(--cr-ink);color:#fff;--cr-cut:12px;
  clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut));
  transition:background-color var(--cr-dur) var(--cr-ease),color var(--cr-dur) var(--cr-ease),transform var(--cr-dur) var(--cr-ease)}
.cr-tiktok-follow svg{flex:none}
.cr-tiktok-follow span{display:grid;gap:3px}
.cr-tiktok-follow b{font:800 var(--cr-t14)/1.1 var(--cr-body)}
.cr-tiktok-follow small{font:600 var(--cr-t12)/1.1 var(--cr-body);color:rgba(255,255,255,.7);transition:color var(--cr-dur) var(--cr-ease)}
.cr-tiktok-follow:hover{background:var(--cr-red);color:#fff;transform:translateY(-2px)}
.cr-tiktok-follow:hover small{color:rgba(255,255,255,.82)}
.cr-tiktok .cr-arrow{background:var(--cr-ink);color:#fff}
.cr-tiktok .cr-arrow:hover{background:var(--cr-red);color:#fff}
.cr-tiktok .cr-arrows{margin-left:auto}
.cr-tiktok-rail{display:flex;align-items:flex-start;gap:6px;list-style:none;margin:var(--cr-s3) 0 0;padding:var(--cr-s2) var(--cr-gut) var(--cr-s6);
  overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:var(--cr-gut);overscroll-behavior-x:contain;
  scrollbar-width:none;-ms-overflow-style:none}
.cr-tiktok-rail::-webkit-scrollbar{display:none}
.cr-reel{flex:0 0 min(46vw,200px);scroll-snap-align:start;display:block;
  transform:translateY(var(--cr-dy,0px));transition:transform 400ms var(--cr-ease)}
.cr-reel-frame{position:relative;aspect-ratio:9/16;background:transparent;border:1px solid rgba(20,18,17,.14);overflow:hidden;--cr-cut:14px;
  clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut));
  transition:border-color var(--cr-dur) var(--cr-ease)}
.cr-reel:hover .cr-reel-frame,.cr-reel:focus-within .cr-reel-frame{border-color:rgba(20,18,17,.45)}
.cr-reel-video{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover;background:transparent}
.cr-reel-play{position:absolute;inset:0;z-index:2;display:grid;place-items:center;width:100%;height:100%;
  background:linear-gradient(180deg,rgba(20,18,17,.08),rgba(20,18,17,.42));
  transition:background-color var(--cr-dur) var(--cr-ease)}
.cr-reel-play span{width:44px;height:44px;display:grid;place-items:center;background:var(--cr-red);color:#fff;--cr-cut:12px;
  clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut));
  box-shadow:0 12px 30px rgba(20,18,17,.28);
  transition:transform var(--cr-dur) var(--cr-ease),background-color var(--cr-dur) var(--cr-ease),color var(--cr-dur) var(--cr-ease)}
.cr-reel-play svg{margin-left:3px}
.cr-reel-play:hover span{transform:scale(1.06);background:#fff;color:var(--cr-red)}

@media (min-width:900px){
  .cr-reel{flex-basis:216px}
  .cr-tiktok-rail{gap:8px;padding-block:var(--cr-s3) var(--cr-s6)}
}
.cr-tiktok-mobile-nav{display:none}
@media (max-width:599px){
  .cr-tiktok .cr-arrows{display:none}
  .cr-tiktok-mobile-nav{display:flex;justify-content:center;gap:var(--cr-s2);padding:0 var(--cr-gut) var(--cr-s3)}
}

/* FAQ grouped */
.cr-faq-group{display:grid;gap:var(--cr-s3);padding-block:var(--cr-s5);border-top:3px solid var(--cr-ink)}
.cr-faq-group h3{font:900 var(--cr-t28)/1 var(--cr-display);color:var(--cr-on-light)}
.cr-faq-group h3 small{display:block;font:700 var(--cr-t12)/1 var(--cr-body);letter-spacing:.16em;text-transform:uppercase;color:var(--cr-red);margin-bottom:8px}
.cr-acc-item{border-bottom:1px solid var(--cr-line)}
.cr-acc-btn{width:100%;display:flex;justify-content:space-between;align-items:center;gap:var(--cr-s3);min-height:64px;padding:var(--cr-s3) var(--cr-s2);text-align:left;font:700 var(--cr-t16)/1.35 var(--cr-body);background:transparent;color:var(--cr-on-light);transition:background-color var(--cr-dur) var(--cr-ease),color var(--cr-dur) var(--cr-ease)}
.cr-acc-btn:hover{background:var(--cr-stage);color:var(--cr-on-light)}
.cr-acc-btn[aria-expanded="true"]{background:var(--cr-ink);color:#fff}
.cr-acc-btn svg{flex:none;transition:transform var(--cr-dur) var(--cr-ease)}
.cr-acc-btn[aria-expanded="true"] svg{transform:rotate(45deg)}
.cr-acc-panel{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--cr-dur) var(--cr-ease)}
.cr-acc-panel.is-open{grid-template-rows:1fr}
.cr-acc-panel>div{overflow:hidden;min-height:0}
.cr-acc-panel p{padding:var(--cr-s3) var(--cr-s2) var(--cr-s4);color:var(--cr-muted-light);max-width:64ch}
@media (min-width:900px){.cr-faq-group{grid-template-columns:minmax(0,4fr) minmax(0,8fr);column-gap:var(--cr-s6)}}

/* contact */
.cr-cpanel{display:grid;background:var(--cr-ink);color:var(--cr-on-dark);color-scheme:dark;--cr-fg:var(--cr-on-dark);--cr-fg-2:var(--cr-muted-dark);--cr-accent:var(--cr-highlight-dark);--cr-ln:var(--cr-line-dark)}
.cr-cinfo{display:grid;gap:var(--cr-s4);align-content:start;padding:var(--cr-s5) var(--cr-s4);background:var(--cr-ink-2);color:var(--cr-on-dark)}
.cr-fbcard{position:relative;display:grid;gap:var(--cr-s3);padding:var(--cr-s5) var(--cr-s4) var(--cr-s4);background:#fff;color:var(--cr-ink);--cr-cut:18px;overflow:hidden;box-shadow:var(--cr-sh1);
  clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut));
  transition:transform var(--cr-dur) var(--cr-ease),box-shadow var(--cr-dur) var(--cr-ease)}
.cr-fbcard::before{content:"";position:absolute;inset:0 auto 0 0;width:6px;background:var(--cr-red)}
.cr-fbcard:hover{transform:translateY(-4px);box-shadow:var(--cr-sh2)}
.cr-fbcard-head{display:flex;align-items:center;gap:12px}
.cr-fbcard-head b{flex:1;min-width:0;font:900 clamp(1.1875rem,2.2vw,2rem)/1.05 var(--cr-display);letter-spacing:-.02em;color:var(--cr-ink);white-space:nowrap}
.cr-fbcard-ico{width:48px;height:48px;display:grid;place-items:center;flex:none;background:var(--cr-ink);color:#fff;--cr-cut:12px;
  clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut))}
.cr-fbcard-badge{display:inline-flex;align-items:center;justify-self:start;gap:7px;padding:7px 10px;background:var(--cr-cream);color:var(--cr-ink);font:700 var(--cr-t12)/1 var(--cr-body);letter-spacing:.04em;border-radius:var(--cr-r-sm)}
.cr-fbcard-badge i{width:7px;height:7px;border-radius:50%;background:#1E8A4C;animation:cr-pulse 2.4s var(--cr-ease) infinite}
.cr-fbcard-sub{display:block;font-size:var(--cr-t14);line-height:1.5;color:var(--cr-muted-light);max-width:44ch}
.cr-fbcard-cta{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:48px;padding:0 var(--cr-s4);background:var(--cr-ink);color:#fff;font:700 .9375rem/1.1 var(--cr-body);--cr-cut:12px;
  clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut));
  transition:background-color var(--cr-dur) var(--cr-ease)}
.cr-fbcard-cta svg{flex:none;transition:transform var(--cr-dur) var(--cr-ease)}
.cr-fbcard:hover .cr-fbcard-cta{background:var(--cr-red)}
.cr-fbcard:hover .cr-fbcard-cta svg{transform:translateX(3px)}
.cr-fbcard:focus-visible{clip-path:none}
@media (max-width:599px){.cr-fbcard{padding-left:var(--cr-s3);padding-right:var(--cr-s3)}.cr-fbcard-head b{font-size:1.1875rem}}
.cr-cinfo h3,.cr-cform h3{font:800 var(--cr-t28)/1.1 var(--cr-display);color:var(--cr-on-dark)}
.cr-clist{display:grid;gap:var(--cr-s3)}
.cr-clist li{display:flex;gap:12px;align-items:flex-start;color:var(--cr-on-dark);font-size:var(--cr-t14)}
.cr-clist svg{color:var(--cr-red-lite);flex:none;margin-top:2px}
.cr-clist a{color:var(--cr-on-dark);text-decoration:underline;text-decoration-color:var(--cr-red-lite);text-underline-offset:4px}
.cr-clist a:hover{color:var(--cr-red-lite)}
.cr-socials{display:flex;gap:var(--cr-s2)}
.cr-social{width:44px;height:44px;display:inline-flex;align-items:center;justify-content:center;background:#fff;color:var(--cr-ink);border-radius:var(--cr-r-sm);transition:background-color var(--cr-dur) var(--cr-ease),color var(--cr-dur) var(--cr-ease)}
.cr-social:hover{background:var(--cr-red);color:#fff}
.cr-cform{display:grid;gap:var(--cr-s4);padding:var(--cr-s5) var(--cr-s4);align-content:start}
.cr-cform>p{color:var(--cr-muted-dark);font-size:var(--cr-t14)}
.cr-fields{display:grid;gap:var(--cr-s3)}
.cr-field-wrap label{display:block;margin-bottom:8px;font:700 var(--cr-t14)/1.2 var(--cr-body);color:var(--cr-on-dark)}
.cr-field{width:100%;min-height:48px;padding:12px 14px;background:#2A2524;color:#fff;border:1px solid #8F8581;border-radius:var(--cr-r-sm);font:400 var(--cr-t16)/1.4 var(--cr-body);transition:border-color var(--cr-dur) var(--cr-ease)}
.cr-field::placeholder{color:#B9AEA9;opacity:1}
.cr-field:hover{border-color:#fff}
.cr-field:focus-visible{outline:3px solid #fff;outline-offset:2px;border-color:#fff}
.cr-field option{background:#2A2524;color:#fff}
textarea.cr-field{min-height:128px;resize:vertical}
.cr-field[type="date"]{color-scheme:dark}
.cr-cform .cr-btn:focus-visible{outline-color:#fff}
.cr-field[aria-invalid="true"]{border-color:var(--cr-red-lite)}
.cr-field-err{margin-top:6px;font:700 var(--cr-t12)/1.3 var(--cr-body);color:var(--cr-red-lite)}
.cr-optional{font-weight:400;color:var(--cr-muted-dark)}
.cr-formnote{font-size:var(--cr-t12);line-height:1.5;color:var(--cr-muted-dark)}
.cr-formnote a{color:#fff;text-decoration:underline;text-underline-offset:3px}
.cr-formnote a:hover{color:var(--cr-red-lite)}
.cr-cform .cr-btn--ghost{color:#fff;box-shadow:inset 0 0 0 2px #8F8581}
.cr-cform .cr-btn--ghost:hover{background:#fff;color:var(--cr-ink);box-shadow:none}
.cr-cform .cr-btn--ghost:active{background:var(--cr-red-press);color:#fff;box-shadow:none}
.cr-btn[disabled]{opacity:.72;cursor:progress}
.cr-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
.cr-form-success{align-content:center;gap:var(--cr-s3)}
.cr-form-success-ico{width:56px;height:56px;display:inline-flex;align-items:center;justify-content:center;border-radius:50%;background:var(--cr-red);color:#fff;margin-bottom:var(--cr-s1)}
.cr-form-success p{color:var(--cr-muted-dark);font-size:var(--cr-t14);line-height:1.6;max-width:52ch}
.cr-form-success .cr-formnote{font-size:var(--cr-t12)}
.cr-form-success .cr-btn{margin-top:var(--cr-s3)}
.cr-map-wrap{margin-top:var(--cr-s5)}
.cr-map{position:relative;isolation:isolate;z-index:var(--cr-z-base);height:360px;width:100%;border:1px solid var(--cr-line);border-radius:var(--cr-r-md);box-shadow:var(--cr-sh1);overflow:hidden;background:var(--cr-stage)}
.cr-map .leaflet-tile-pane{filter:grayscale(.55) sepia(.18) contrast(1.02)}
.cr-pin{background:transparent;border:0}
.cr-pin svg{filter:drop-shadow(0 3px 4px rgba(20,18,17,.35))}
@media (min-width:900px){.cr-cpanel{grid-template-columns:minmax(0,5fr) minmax(0,7fr)}.cr-cinfo,.cr-cform{padding:var(--cr-s6)}.cr-fields{grid-template-columns:repeat(2,minmax(0,1fr))}.cr-fields .cr-full{grid-column:1/-1}.cr-map{height:440px}}

/* footer */
.cr-footer{background:var(--cr-ink);color:var(--cr-on-dark);--cr-fg:var(--cr-on-dark);--cr-fg-2:var(--cr-muted-dark);padding-block:var(--cr-s7) var(--cr-s4)}
.cr-foot-grid{display:grid;gap:var(--cr-s6);padding-bottom:var(--cr-s6);border-bottom:1px solid var(--cr-line-dark)}
.cr-plate{display:inline-block;background:#fff;padding:6px 14px;margin-bottom:var(--cr-s3)}
.cr-plate .cr-logo{width:150px}
.cr-foot-left p{color:var(--cr-muted-dark);font-size:var(--cr-t14);max-width:44ch;margin-bottom:var(--cr-s3)}
.cr-foot-left .cr-clist{margin-bottom:var(--cr-s4)}
.cr-foot-links{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--cr-s5)}
.cr-foot-links h4{font:700 var(--cr-t12)/1 var(--cr-body);letter-spacing:.16em;text-transform:uppercase;color:var(--cr-red-lite);margin-bottom:var(--cr-s3)}
.cr-foot-links a{display:flex;align-items:center;min-height:44px;color:var(--cr-on-dark);font-size:var(--cr-t14);transition:color var(--cr-dur) var(--cr-ease)}
.cr-foot-links a:hover{color:var(--cr-red-lite)}
.cr-copy{padding-top:var(--cr-s4);font-size:var(--cr-t12);color:var(--cr-muted-dark);display:flex;flex-wrap:wrap;justify-content:space-between;gap:var(--cr-s2)}
@media (min-width:900px){.cr-foot-grid{grid-template-columns:minmax(0,6fr) minmax(0,5fr);column-gap:var(--cr-s8)}}

/* reduced motion */
@media (prefers-reduced-motion:reduce){
  .cr-root *,.cr-root *::before,.cr-root *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .cr-js .cr-reveal,.cr-js .cr-hero .cr-hero-stage,.cr-js .cr-hero .cr-fade{opacity:1;transform:none}
  .cr-hero-card{transform:none}
  .cr-js .cr-line-draw{transform:none}
  .cr-card:hover,.cr-card:hover .cr-fstage .cr-carimg{transform:none}
  .cr-past-card:hover img{transform:none}
  .cr-root .cr-loader{transition:opacity 200ms linear!important}
  .cr-root .cr-loader-bar span{transform:none}
}
`;

// ===== DATA =====
