/* WAJD v120 extras: home page topics + author card, quote sharing in articles, and "install as an app".
   No Firebase reads here. Styles are injected below so the theme only needs the one import line. */

const WAJD_EXTRAS_CSS = `
.Posts-byCategory article.posts .Short_content.wajd-card-teaser{height:auto!important;font-size:15.5px!important;line-height:1.8!important}
.wajd-home-topics{display:none;gap:8px;overflow-x:auto;padding:2px 2px 14px;margin:0 0 4px;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.wajd-home-topics::-webkit-scrollbar{display:none}
.wajd-home-topics a{flex:0 0 auto;padding:8px 14px;border:1px solid var(--wajd-line);border-radius:999px;background:#fffaf5;color:var(--wajd-ink)!important;font:600 13.5px/1.3 Tajawal,sans-serif;text-decoration:none;white-space:nowrap}
.wajd-home-topics a:active{background:var(--wajd-accent);color:#fff!important}
@media(max-width:1023px){.wajd-home-topics{display:flex}}
/* v122: a quiet end of article — path box (if any), one action row, one next reading, comments. */
body.post .hideensa .post-tags,body.post .hideensa .pSh,body.post .hideensa .page-navigation,body.post .wajd-next-reading-note,body.post .wajd-next-secondary{display:none!important}
body.post .wajd-article-path:not([data-yield]) ~ .wajd-next-reading,body.post .wajd-article-path[data-yield] ~ .wajd-next-reading:not(:has(.wajd-next-primary.is-path)),body.post .wajd-article-path[data-yield]:has(~ .wajd-next-reading .wajd-next-primary.is-path){display:none!important}
body.post .commentsection ~ .wajd-article-path{margin-top:20px}
body.post .wajd-like-panel{display:flex!important;flex-direction:row!important;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px!important;padding:14px!important}
body.post .wajd-like-panel .wajd-reader-action{display:contents}
body.post .wajd-like-panel .wajd-like-copy{display:none!important}
body.post .wajd-like-panel .wajd-like-button{width:auto!important;min-width:84px!important;margin:0!important;padding-inline:14px!important}
@media(max-width:420px){body.post .wajd-like-panel{flex-wrap:nowrap!important;gap:8px!important;padding:12px 8px!important}body.post .wajd-like-panel .wajd-like-button{min-width:0!important;padding-inline:12px!important}}
body.post .wajd-like-panel .wajd-like-status{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
body.post .wajd-share-button svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
/* v124: «خطوتك التالية» is one short full-width row (the problem was its height, not its width). */
body.post .wajd-next-reading.RelatedPosts{padding:0!important;min-height:0!important;margin:14px 0 20px!important;border:0!important;background:transparent!important;box-shadow:none!important;overflow:hidden}
body.post .wajd-next-reading::before,body.post .wajd-next-reading::after{content:none!important}
body.post .wajd-next-reading > .headline{display:none!important}
body.post .wajd-next-reading .PostByCat,body.post .wajd-next-reading .posts-from{min-height:0!important;margin:0!important}
body.post .wajd-next-reading .wajd-next-reading-grid{display:block!important;width:100%!important;max-width:none!important;margin:0!important}
body.post .wajd-next-reading article.wajd-next-primary{display:flex!important;flex-direction:row!important;align-items:center;gap:14px;width:100%!important;max-width:none!important;min-height:0!important;margin:0!important;padding:12px 16px!important;border-radius:14px!important;box-shadow:none!important}
body.post .wajd-next-reading article.wajd-next-primary::before,body.post .wajd-next-reading article.wajd-next-primary::after{content:none!important}
body.post .wajd-next-reading .wajd-next-path-visual,body.post .wajd-next-reading .wajd-next-summary,body.post .wajd-next-reading .wajd-next-path-progress,body.post .wajd-next-reading .wajd-card-labels{display:none!important}
body.post .wajd-next-reading article.wajd-next-primary .Img-Holder{flex:0 0 64px;width:64px!important;height:64px!important;min-height:0!important;margin:0!important;padding:0!important;border-radius:10px;overflow:hidden}
body.post .wajd-next-reading article.wajd-next-primary .Img-Holder img{width:100%!important;height:100%!important;object-fit:cover;position:static!important}
body.post .wajd-next-reading .wajd-next-primary-copy{display:grid!important;flex:1;min-width:0;grid-template-columns:minmax(0,1fr) auto;align-items:center;column-gap:14px;row-gap:2px;padding:0!important;text-align:start}
body.post .wajd-next-reading .wajd-next-kicker{grid-column:1;display:block!important;margin:0!important;font-size:12px!important;line-height:1.6!important}
body.post .wajd-next-reading .wajd-next-kicker::before{content:'خطوتك التالية — '!important;display:inline!important;position:static!important;width:auto!important;height:auto!important;background:none!important}
body.post .wajd-next-reading .wajd-next-kicker::after{content:none!important}
body.post .wajd-next-reading .wajd-next-primary-copy .rnav-title{grid-column:1;margin:0!important;font-size:16px!important;line-height:1.6!important}
body.post .wajd-next-reading .wajd-next-primary-copy .rnav-title,body.post .wajd-next-reading .wajd-next-primary-copy .rnav-title a{display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
body.post .wajd-next-reading .wajd-next-action{grid-column:2;grid-row:1 / span 2;margin:0!important;white-space:nowrap;padding:9px 16px!important;font-size:13px!important}
@media(max-width:560px){body.post .wajd-next-reading article.wajd-next-primary.is-article{align-items:flex-start;gap:12px;padding:12px!important}body.post .wajd-next-reading article.is-article .wajd-next-primary-copy{grid-template-columns:minmax(0,1fr)}body.post .wajd-next-reading article.is-article .wajd-next-action{grid-column:1;grid-row:auto;justify-self:start;margin-top:6px!important;padding:6px 14px!important}}
.wajd-section-total{display:inline-block;margin-inline-start:14px;color:var(--wajd-muted);font:600 13.5px/1.6 Tajawal,sans-serif;white-space:nowrap;vertical-align:middle;unicode-bidi:isolate}
.wajd-footer-links{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px 40px;margin:18px 0 6px}
.wajd-footer-links h4{margin:0 0 8px;color:#f3e6da;font:700 14px Tajawal,sans-serif;opacity:.75}
.wajd-footer-links a,.wajd-footer-links button{display:block;padding:4px 0;border:0;background:none;color:#f7f3ec!important;font:500 14.5px/1.6 Tajawal,sans-serif;text-align:start;text-decoration:none;cursor:pointer;opacity:.9}
.wajd-footer-links a:hover,.wajd-footer-links button:hover{opacity:1;text-decoration:underline}
.wajd-404{max-width:560px;margin:10px auto 30px;text-align:center}
.wajd-404 .wajd-404-mark{font:700 64px/1 'Noto Naskh Arabic',serif;color:var(--wajd-accent);opacity:.9}
.wajd-404 h1{margin:14px 0 8px!important;color:var(--wajd-ink);font:700 26px/1.5 'Noto Naskh Arabic',serif!important}
.wajd-404 p{margin:0 0 18px;color:var(--wajd-muted);font:400 16px/1.9 Tajawal,sans-serif}
.wajd-404 form{display:flex;gap:8px;margin:0 auto 14px;max-width:420px}
.wajd-404 input{flex:1;min-width:0;padding:11px 14px;border:1px solid var(--wajd-line);border-radius:12px;background:#fffaf5;color:var(--wajd-ink);font:500 15px Tajawal,sans-serif}
.wajd-404 button,.wajd-404 .wajd-404-home{padding:11px 18px;border:0;border-radius:12px;background:var(--wajd-accent);color:#fff!important;font:700 15px Tajawal,sans-serif;text-decoration:none;cursor:pointer}
.wajd-404 .wajd-404-home{display:inline-block;background:none;color:var(--wajd-accent)!important;border:1px solid var(--wajd-accent)}
body.dark-mode .wajd-404 input{background:var(--MinBgColor)}
.wajd-card-rt{white-space:nowrap;unicode-bidi:isolate}
.wajd-card-rt::before{content:'';display:inline-block;width:4px;height:4px;margin:0 8px 3px;border-radius:50%;background:currentColor;opacity:.55;vertical-align:middle}
.wajd-home-author{display:flex;align-items:center;gap:16px;margin:26px 0 8px;padding:18px;border:1px solid var(--wajd-line);border-radius:16px;background:#fffaf5}
.wajd-home-author img{flex:0 0 auto;width:68px;height:68px;border-radius:50%;object-fit:cover;border:2px solid var(--wajd-line)}
.wajd-home-author small{display:block;color:var(--wajd-muted);font:600 12px Tajawal,sans-serif;margin-bottom:2px}
.wajd-home-author h2{margin:0 0 4px;color:var(--wajd-ink);font:700 19px/1.4 'Noto Naskh Arabic',serif}
.wajd-home-author p{margin:0 0 8px;color:var(--wajd-muted);font:400 14px/1.85 Tajawal,sans-serif}
.wajd-home-author a{color:var(--wajd-accent)!important;font:700 13.5px Tajawal,sans-serif;text-decoration:none}
.wajd-quote-share{position:absolute;z-index:9999;display:none;align-items:center;gap:2px;padding:4px;border-radius:999px;background:var(--wajd-ink,#29231f);box-shadow:0 8px 24px rgba(0,0,0,.22);transform:translate(-50%,-100%)}
.wajd-quote-share.is-visible{display:flex}
.wajd-quote-share button{display:flex;align-items:center;gap:6px;padding:8px 12px;border:0;border-radius:999px;background:none;color:#fff;font:600 13px Tajawal,sans-serif;cursor:pointer;white-space:nowrap}
.wajd-quote-share button:hover{background:rgba(255,255,255,.12)}
.wajd-quote-share svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.wajd-quote-share.is-touch{position:fixed;left:50%;bottom:76px;top:auto!important;transform:translateX(-50%)}
@media(max-width:480px){.wajd-quote-share button{gap:4px;padding:8px 9px;font-size:12px}.wajd-quote-share svg{width:14px;height:14px}}
.wajd-quote-toast{position:fixed;z-index:10000;left:50%;bottom:130px;transform:translateX(-50%);padding:9px 16px;border-radius:999px;background:var(--wajd-ink,#29231f);color:#fff;font:600 13px Tajawal,sans-serif}
.wajd-install-sheet{position:fixed;inset:0;z-index:10001;display:flex;align-items:flex-end;justify-content:center;background:rgba(20,16,14,.45)}
.wajd-install-card{width:min(440px,100%);margin:0 0 0;padding:22px 20px 26px;border-radius:20px 20px 0 0;background:#fffaf5;color:var(--wajd-ink);text-align:center;font-family:Tajawal,sans-serif}
.wajd-install-card img{width:72px;height:72px;border-radius:18px}
.wajd-install-card h3{margin:10px 0 6px;font:700 20px/1.4 'Noto Naskh Arabic',serif}
.wajd-install-card p{margin:0 0 14px;color:var(--wajd-muted);font-size:14.5px;line-height:1.9}
.wajd-install-card ol{margin:0 0 16px;padding:0 20px 0 0;text-align:start;font-size:14.5px;line-height:2}
.wajd-install-card button{width:100%;padding:12px;border:0;border-radius:12px;font:700 15px Tajawal,sans-serif;cursor:pointer}
.wajd-install-card .is-primary{background:var(--wajd-accent);color:#fff;margin-bottom:8px}
.wajd-install-card .is-quiet{background:none;color:var(--wajd-muted)}
body.dark-mode .wajd-home-topics a,body.dark-mode .wajd-home-author,body.dark-mode .wajd-install-card{background:var(--MinBgColor)}
/* Side menu look: brand header, reader tools as tiles, topics as a two-column grid with icons. */
.sidenav{width:316px!important;max-width:86vw!important}
.sidenav .wajd-drawer-intro{padding:18px 18px 14px;text-align:center;border-bottom:1px solid var(--wajd-line);background:linear-gradient(180deg,rgba(149,83,64,.09),rgba(149,83,64,0))}
.sidenav .wajd-drawer-title{display:block;font-size:0}.sidenav .wajd-drawer-title>span{display:none}.sidenav .wajd-drawer-title:after{display:none}
.sidenav .wajd-drawer-title::before{content:'وَجْد';display:block;font:700 34px/1.5 'Noto Naskh Arabic',serif;color:var(--wajd-accent)}
.sidenav .wajd-drawer-intro::after{content:'الوَجْد هو الهم الناقع';display:block;font:500 12.5px/1.6 Tajawal,sans-serif;color:var(--wajd-muted)}
.sidenav .wajd-drawer-signature{display:none}
.sidenav .wajd-drawer-section-title{display:none}
@media(max-width:720px){.sidenav .wajd-drawer-reader{display:grid;grid-template-columns:repeat(auto-fit,minmax(56px,1fr));gap:6px;padding:12px 14px 0}}
.sidenav .wajd-drawer-reader-item{flex-direction:column;justify-content:flex-start;gap:6px;padding:10px 2px!important;border:0!important;border-radius:12px;background:rgba(149,83,64,.07);font-size:11.5px!important;line-height:1.5!important;text-align:center}
.sidenav .mainmenu{padding:12px 14px 0!important}
.sidenav .mainmenu ul{display:grid!important;grid-template-columns:1fr 1fr;gap:8px;margin:0!important;padding:0!important;width:100%}
.sidenav .mainmenu ul>li{display:block!important;width:auto!important;margin:0!important;padding:0!important;min-width:0}
.sidenav .mainmenu ul>li:nth-child(-n+2){order:-2}
.sidenav .mainmenu ul::before{content:'الأقسام';order:-1;grid-column:1/-1;margin-top:6px;padding-top:12px;border-top:1px solid var(--wajd-line);font:700 12px/1.6 Tajawal,sans-serif;color:var(--wajd-muted)}
.sidenav .mainmenu ul>li>a{display:flex!important;align-items:center;justify-content:center;gap:8px;width:100%;height:100%;min-height:46px!important;padding:8px 6px!important;border:1px solid var(--wajd-line)!important;border-radius:12px!important;font-size:14px!important;line-height:1.5!important;text-align:center;white-space:normal;box-shadow:none!important}
.sidenav .mainmenu ul>li:nth-child(n+3)>a{flex-direction:column;gap:6px;min-height:74px!important;font-size:13.5px!important}
.sidenav .mainmenu ul>li>a::before{content:'';flex:0 0 auto;width:20px;height:20px;background:var(--wajd-accent);-webkit-mask:var(--wajd-menu-icon) center/contain no-repeat;mask:var(--wajd-menu-icon) center/contain no-repeat;--wajd-menu-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M7 3.5h7l4 4V20.5H7zM14 3.5V8h4M10 12h5M10 15.5h5'/%3E%3C/svg%3E")}
.sidenav .mainmenu ul>li>a[title="الرئيسية"]::before{--wajd-menu-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 11 12 4l8 7M6 9.8V20h12V9.8M10 20v-5h4v5'/%3E%3C/svg%3E")}
.sidenav .mainmenu ul>li>a[title="كل الكتابات"]::before{--wajd-menu-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M7 3.5h7l4 4V20.5H7zM14 3.5V8h4M10 12h5M10 15.5h5'/%3E%3C/svg%3E")}
.sidenav .mainmenu ul>li>a[title="تأملات"]::before{--wajd-menu-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M9 17.5h6M10 20.5h4M12 3.5a6 6 0 0 0-3.5 10.9c.4.4.5.9.5 1.6h6c0-.7.1-1.2.5-1.6A6 6 0 0 0 12 3.5z'/%3E%3C/svg%3E")}
.sidenav .mainmenu ul>li>a[title="دين وروح"]::before{--wajd-menu-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10zM16.5 4.5v4M14.5 6.5h4'/%3E%3C/svg%3E")}
.sidenav .mainmenu ul>li>a[title="سؤال وجواب"]::before{--wajd-menu-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 5h16v11H10l-5 4v-4H4zM9.8 8.8a2.3 2.3 0 1 1 3 2.2c-.6.2-.8.6-.8 1.1M12 14h.01'/%3E%3C/svg%3E")}
.sidenav .mainmenu ul>li>a[title="سلوك ومجتمع"]::before{--wajd-menu-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='9' cy='8.5' r='3'/%3E%3Cpath d='M3.5 19.5c.4-3.3 2.6-5 5.5-5s5.1 1.7 5.5 5M16 6a3 3 0 0 1 0 5.6M17.5 14.8c1.8.7 2.8 2.3 3 4.7'/%3E%3C/svg%3E")}
.sidenav .mainmenu ul>li>a[title="نصوص وقصص"]::before{--wajd-menu-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4.5 19.5l1-4L16 5a2.1 2.1 0 0 1 3 3L8.500 18.500zM14 7l3 3M12 20h7.5'/%3E%3C/svg%3E")}
.sidenav .mainmenu ul>li>a[title="كتب وأدب"]::before{--wajd-menu-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 6.5C10 5 7 4.500 3.5 5v13.500c3.500-.5 6.500 0 8.500 1.500 2-1.500 5-2 8.500-1.500V5c-3.500-.5-6.500 0-8.500 1.500zM12 6.5V20'/%3E%3C/svg%3E")}
.sidenav .mainmenu ul>li>a[title="سخرية ومفارقات"]::before{--wajd-menu-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='8.5'/%3E%3Cpath d='M8 14c1 1.7 2.3 2.5 4 2.5s3-.8 4-2.5M8.5 9.5h1.5M14 9.5h1.5'/%3E%3C/svg%3E")}
.sidenav .mainmenu ul>li>a[title="مختارات القرّاء"]::before{--wajd-menu-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.500 15.400 12 20 12 20z'/%3E%3C/svg%3E")}
.sidenav .mainmenu ul>li>a:hover,.sidenav .mainmenu ul>li>a.wajd-active,.sidenav .mainmenu ul>li>a.selected{border-color:var(--wajd-accent)!important;font-weight:700}
.sidenav .bottommeny{margin-top:16px;padding:14px 14px calc(96px + env(safe-area-inset-bottom,0px));text-align:center;border-top:1px solid var(--wajd-line)}
.sidenav .bottpage ul,.sidenav .bottsocial ul{justify-content:center!important;display:flex!important;flex-wrap:wrap}
.sidenav .bottsocial ul{gap:10px;margin-top:0}.sidenav .bottsocial li a{display:flex!important;align-items:center;justify-content:center;width:38px;height:38px;border-radius:50%;border:1px solid var(--wajd-line)}
/* Phone top bar: thinner, larger touch targets, and out of the way while reading an article. */
@media(max-width:720px){
body header.sp-header#sp-header{height:60px!important;margin-bottom:16px!important}
body #sp-header .HeaderBg,body #sp-header.wajd-compact .HeaderBg{height:60px!important;transition:transform .25s ease,box-shadow .25s ease}
body #sp-header .HeaderBOT .HBOTC,body #sp-header.wajd-compact .HeaderBOT .HBOTC{height:60px!important;grid-template-rows:60px}
body #sp-header #logo,body #sp-header.wajd-compact #logo{height:60px!important;width:100px!important}
body #sp-header #logo .wajd-word,body #sp-header.wajd-compact #logo .wajd-word{font-size:29px!important;line-height:1.35!important;padding-top:0!important}
body #sp-header #logo .wajd-author{line-height:1.3!important}
body #sp-header .HeaderBOT .open.nav1{width:40px;height:40px}
body #sp-header .wajd-reader-tools{gap:0}
body #sp-header .wajd-reader-tools .wajd-account-open,body #sp-header .wajd-reader-tools .wajd-notifications-open,body #sp-header .wajd-reader-tools #clicksearch{width:40px!important;height:40px!important}
body #sp-header .wajd-reader-tools svg{width:21px!important;height:21px!important}
body #sp-header .wajd-reader-tools .wajd-account-open img{width:30px;height:30px}
body #sp-header.wajd-header-away .HeaderBg{transform:translateY(-100%);box-shadow:none!important}
}
@media(max-width:359px){
body #sp-header #logo,body #sp-header.wajd-compact #logo{width:80px!important}
body #sp-header .HeaderBOT .open.nav1{width:36px;height:36px}
body #sp-header .wajd-reader-tools .wajd-account-open,body #sp-header .wajd-reader-tools .wajd-notifications-open,body #sp-header .wajd-reader-tools #clicksearch{width:35px!important;height:35px!important}
}
/* Logo in Ruqaa; search sits beside the menu button so both sides of the top bar carry weight. */
body #sp-header #logo .wajd-word,body #sp-header.wajd-compact #logo .wajd-word,.sidenav .wajd-drawer-title::before{font-family:'Aref Ruqaa','Noto Naskh Arabic',serif!important;font-weight:700!important}
@media(max-width:720px){body #sp-header #logo .wajd-word,body #sp-header.wajd-compact #logo .wajd-word{font-size:37px!important;line-height:1.15!important}}
@media(min-width:721px){body #sp-header #logo .wajd-word,body #sp-header.wajd-compact #logo .wajd-word{font-size:43px!important;line-height:1.2!important}}
.sidenav .wajd-drawer-title::before{font-size:42px!important}
@media(max-width:992px){body #sp-header .wajd-reader-tools #clicksearch{position:absolute!important;right:44px;top:50%;margin:0!important;transform:translateY(-50%)}}
@media(min-width:993px){body #sp-header.wajd-compact .wajd-reader-tools #clicksearch{position:absolute!important;right:46px;top:50%;margin:0!important;transform:translateY(-50%)}}
/* Footer wordmark in the logo's Ruqaa; readable search labels; a quiet «عن وَجْد» page; compact Q&A buttons. */
.wajd-footer .wajd-footer-logo{font-family:'Aref Ruqaa','Noto Naskh Arabic',serif!important;font-weight:700!important;font-size:42px!important;line-height:1.35!important}
.wajd-search-content .wajd-search-label{color:var(--wajd-accent)!important;opacity:1!important;font-size:11.5px!important;font-weight:700!important}
body.wajd-about-page .article-author,body.wajd-about-page #wajd-comments{display:none!important}
@media(max-width:720px){
.wajd-qa-card-actions{display:flex!important;flex-direction:row!important;align-items:stretch!important;gap:8px!important}
.wajd-qa-card-actions .wajd-qa-read{flex:1 1 auto!important;width:auto!important;margin:0!important}
.wajd-qa-card-actions .wajd-qa-share{flex:0 0 auto!important;width:auto!important;margin:0!important;padding-inline:16px!important}
}
`;

function wajdExtrasStyles() {
  if (document.getElementById('wajd-extras-styles')) return;
  const style = document.createElement('style');
  style.id = 'wajd-extras-styles';
  style.textContent = WAJD_EXTRAS_CSS;
  document.head.appendChild(style);
}

function wajdExtrasEscape(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
}

/* ---------- Home: topic chips (phones) and a short author card ---------- */
const WAJD_HOME_TOPICS = [
  ['تأملات', 'تأملات نفسية وإنسانية'],
  ['دين وروح', 'دين وروح'],
  ['سخرية ومفارقات', 'سخرية ومفارقات'],
  ['سلوك ومجتمع', 'سلوك ومجتمع'],
  ['نصوص وقصص', 'نصوص وقصص'],
  ['كتب وأدب', 'كتب وأدب'],
  ['سؤال وجواب', 'إجابات تللينوم']
];
const WAJD_AUTHOR = {
  name: 'أيمن المهدي',
  photo: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi9gHfJ1m2tvYi5DbwVDw3f6LQ9RGK67Sr_oPZqHmdu82lZgpSZmIUc4WLxTm1j4AgdcNC7NZG_U0asUSWcEp5gGPsPWlm9gXJYG3zuowVwo6AqohNTH_rvht7WG4rFnYPvocwcC0tNmyXrM9H6UY86cWyoc7r3toEvGohzOdbQQ9UYEg/s160/unnamed.jpg',
  bio: 'وَجْد مساحة شخصية للكتابة عن الإنسان؛ أفكاره، ومشاعره، وتناقضاته، وعلاقته بنفسه وبالناس وبالله.',
  about: '/p/about-us.html'
};

function wajdExtrasHome() {
  if (!document.body.classList.contains('home') || /reading-path=/.test(location.search)) return;
  const blog = document.getElementById('Blog1');
  if (!blog) return;
  const headline = blog.querySelector('.headline');
  if (headline && !blog.querySelector('.wajd-home-topics')) {
    const nav = document.createElement('nav');
    nav.className = 'wajd-home-topics';
    nav.setAttribute('aria-label', 'تصفح حسب الموضوع');
    nav.innerHTML = WAJD_HOME_TOPICS.map(([label, tag]) => '<a href="/search/label/' + encodeURIComponent(tag) + '">' + wajdExtrasEscape(label) + '</a>').join('');
    headline.parentNode.insertBefore(nav, headline);
  }
  if (!blog.querySelector('.wajd-home-author')) {
    const card = document.createElement('section');
    card.className = 'wajd-home-author';
    card.setAttribute('aria-label', 'عن الكاتب');
    card.innerHTML = '<img alt="' + wajdExtrasEscape(WAJD_AUTHOR.name) + '" decoding="async" loading="lazy" src="' + WAJD_AUTHOR.photo + '">'
      + '<div><small>يكتب في وَجْد</small><h2>' + wajdExtrasEscape(WAJD_AUTHOR.name) + '</h2><p>' + wajdExtrasEscape(WAJD_AUTHOR.bio) + '</p>'
      + '<a href="' + WAJD_AUTHOR.about + '">عن وَجْد ←</a></div>';
    blog.appendChild(card);
  }
}

/* ---------- Articles: share a selected quote ---------- */
function wajdExtrasToast(text) {
  const toast = document.createElement('div');
  toast.className = 'wajd-quote-toast'; toast.setAttribute('role', 'status'); toast.textContent = text;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2200);
}

function wajdExtrasImageText() {
  // Screen readers and image search had nothing for article images (empty alt) and «صورة» for the author's photo.
  if (!document.body.classList.contains('post')) return;
  const title = String((document.querySelector('.post-title, .entry-title') || {}).textContent || '').trim();
  document.querySelectorAll('.post-body img').forEach((image, index) => {
    if (title && !image.alt.trim()) image.alt = index ? title + ' (' + (index + 1) + ')' : title;
  });
  document.querySelectorAll('.article-author img.authorPhoto').forEach(image => { image.alt = WAJD_AUTHOR.name; });
}

/* The selected sentence as a portrait card (WhatsApp status / Instagram size). */
async function wajdExtrasQuoteCard(quote, title) {
  const W = 1080, H = 1350, canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const g = canvas.getContext('2d');
  const naskh = size => '700 ' + size + 'px "Noto Naskh Arabic", serif';
  const sans = (weight, size) => weight + ' ' + size + 'px Tajawal, sans-serif';
  try { await Promise.all([naskh(60), sans(400, 30), sans(700, 36)].map(font => document.fonts.load(font, 'وجد'))); } catch (error) {}
  g.direction = 'rtl'; g.textAlign = 'center';
  g.fillStyle = '#faf5ef'; g.fillRect(0, 0, W, H);
  g.strokeStyle = '#e4d5c6'; g.lineWidth = 3; g.strokeRect(44, 44, W - 88, H - 88);
  g.fillStyle = '#954d3c'; g.font = naskh(92); g.fillText('وَجْد', W / 2, 200);
  g.globalAlpha = .2; g.font = naskh(220); g.fillText('”', W - 180, 440); g.globalAlpha = 1;

  const words = quote.split(/\s+/);
  const wrap = max => {
    const lines = []; let line = '';
    words.forEach(word => {
      const next = line ? line + ' ' + word : word;
      if (line && g.measureText(next).width > max) { lines.push(line); line = word; } else line = next;
    });
    lines.push(line); return lines;
  };
  let size = 66, max = W - 250, lines;
  for (;;) { g.font = naskh(size); lines = wrap(max); if (lines.length * size * 1.85 <= 700 || size <= 28) break; size -= 2; }
  // Narrow the column while the line count holds, so the last line is not a lonely word.
  while (max > 300 && wrap(max - 20).length <= lines.length) max -= 20;
  lines = wrap(max);
  const height = size * 1.85, top = 660 - lines.length * height / 2 + height * .7;
  g.fillStyle = '#29231f'; lines.forEach((line, index) => g.fillText(line, W / 2, top + index * height));

  g.fillStyle = '#954d3c'; g.fillRect(W / 2 - 50, 1088, 100, 4);
  g.fillStyle = '#29231f'; g.font = sans(700, 36); g.fillText(WAJD_AUTHOR.name, W / 2, 1156);
  g.fillStyle = '#7a6c62'; g.font = sans(400, 30);
  let source = title;
  while (source.length > 10 && g.measureText('من «' + source + '…»').width > W - 200) source = source.slice(0, -2);
  g.fillText('من «' + source + (source === title ? '' : '…') + '»', W / 2, 1208);
  g.direction = 'ltr'; g.fillText('www.wajd.blog', W / 2, 1262);
  return new Promise((resolve, reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('empty image')), 'image/png'));
}

/* Phones share the picture; elsewhere (or if sharing fails) it is downloaded. */
async function wajdExtrasQuoteImage(quote, title) {
  try {
    const blob = await wajdExtrasQuoteCard(quote, title);
    const file = new File([blob], 'wajd-quote.png', { type: 'image/png' });
    if (window.matchMedia('(pointer: coarse)').matches && navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file] }); return; }
      catch (error) { if (error && error.name === 'AbortError') return; }
    }
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob); link.download = file.name;
    document.body.appendChild(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 60000);
    wajdExtrasToast('نُزّلت صورة الاقتباس');
  } catch (error) { console.warn('Wajd quote image:', error); wajdExtrasToast('تعذّر تجهيز الصورة'); }
}

function wajdExtrasQuotes() {
  const body = document.querySelector('.post-body');
  if (!body || !document.body.classList.contains('post')) return;
  const touch = window.matchMedia('(pointer: coarse)').matches;
  const bar = document.createElement('div');
  bar.className = 'wajd-quote-share' + (touch ? ' is-touch' : '');
  bar.setAttribute('role', 'toolbar'); bar.setAttribute('aria-label', 'مشاركة الاقتباس');
  const icon = path => '<svg aria-hidden="true" viewBox="0 0 24 24">' + path + '</svg>';
  const actions = navigator.share
    ? [['share', 'شارك الاقتباس', icon('<path d="M12 3v12M7 8l5-5 5 5M5 14v5h14v-5"/>')], ['copy', 'نسخ', icon('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M4 16V5a1 1 0 0 1 1-1h11"/>')]]
    : [['telegram', 'تليجرام', icon('<path d="M21 4 3 11l6 2 2 6 3-4 5 4z"/>')], ['whatsapp', 'واتساب', icon('<path d="M4 20l1.4-4A8 8 0 1 1 8 18.6z"/>')], ['copy', 'نسخ الاقتباس', icon('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M4 16V5a1 1 0 0 1 1-1h11"/>')]];
  actions.splice(actions.length - 1, 0, ['image', 'صورة', icon('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M5 18l5-5 4 4 2-2 3 3"/>')]);
  bar.innerHTML = actions.map(([id, label, svg]) => '<button data-quote-action="' + id + '" type="button">' + svg + '<span>' + label + '</span></button>').join('');
  document.body.appendChild(bar);

  let quote = '';
  const title = () => (document.querySelector('.post-title, .entry-title') || {}).textContent || document.title;
  const url = () => (document.querySelector('link[rel=canonical]') || {}).href || location.href.split('#')[0];
  const message = () => '«' + quote + '»\n— ' + WAJD_AUTHOR.name + '، من «' + String(title()).trim() + '»\n' + url();
  const hide = () => bar.classList.remove('is-visible');

  const update = () => {
    const selection = window.getSelection();
    const text = selection && selection.rangeCount ? String(selection).replace(/\s+/g, ' ').trim() : '';
    if (text.length < 12 || text.length > 600 || !body.contains(selection.anchorNode) || !body.contains(selection.focusNode)) { hide(); return; }
    quote = text;
    if (!touch) {
      const rect = selection.getRangeAt(0).getBoundingClientRect();
      bar.classList.add('is-visible'); // measured to keep the whole bar on screen
      const half = bar.offsetWidth / 2 + 8;
      bar.style.left = Math.min(window.innerWidth - half, Math.max(half, rect.left + rect.width / 2)) + window.scrollX + 'px';
      bar.style.top = rect.top + window.scrollY - 10 + 'px';
    }
    bar.classList.add('is-visible');
  };
  let timer = 0;
  document.addEventListener('selectionchange', () => { clearTimeout(timer); timer = setTimeout(update, touch ? 450 : 150); });
  bar.addEventListener('mousedown', event => event.preventDefault()); // keep the selection while clicking
  bar.addEventListener('click', async event => {
    const button = event.target.closest('[data-quote-action]'); if (!button) return;
    const action = button.dataset.quoteAction, text = message();
    if (action === 'share') { try { await navigator.share({ text }); } catch (error) {} }
    else if (action === 'image') await wajdExtrasQuoteImage(quote, String(title()).trim());
    else if (action === 'telegram') window.open('https://t.me/share/url?url=' + encodeURIComponent(url()) + '&text=' + encodeURIComponent(text.replace('\n' + url(), '')), '_blank', 'noopener');
    else if (action === 'whatsapp') window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener');
    else if (action === 'copy') { try { await navigator.clipboard.writeText(text); wajdExtrasToast('نُسخ الاقتباس مع رابط المقال'); } catch (error) { wajdExtrasToast('تعذّر النسخ'); } }
    hide();
  });
}

/* ---------- Install as an app (Android prompt, iPhone instructions) ---------- */
let wajdInstallPrompt = null;
const WAJD_APP_ICON = 'https://aymanmahdy1998.github.io/wajd-admin/icons/wajd-icon-192.png';

function wajdExtrasStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
}
function wajdExtrasIsIos() {
  const ua = navigator.userAgent;
  if (/android/i.test(ua)) return false;
  return /iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

function wajdExtrasInstallSheet() {
  const old = document.querySelector('.wajd-install-sheet'); if (old) old.remove();
  const sheet = document.createElement('div');
  sheet.className = 'wajd-install-sheet';
  const ios = wajdExtrasIsIos();
  const steps = ios
    ? '<ol><li>افتح الموقع في <b>Safari</b>.</li><li>اضغط زر المشاركة <b>⬆︎</b> أسفل الشاشة.</li><li>اختر <b>«إضافة إلى الشاشة الرئيسية»</b>.</li></ol>'
    : wajdInstallPrompt ? '' : '<ol><li>افتح الموقع في <b>Chrome</b>.</li><li>اضغط قائمة النقاط الثلاث <b>⋮</b>.</li><li>اختر <b>«تثبيت التطبيق»</b> أو <b>«إضافة إلى الشاشة الرئيسية»</b>.</li></ol>';
  sheet.innerHTML = '<div class="wajd-install-card" role="dialog" aria-modal="true" aria-label="تثبيت وَجْد">'
    + '<img alt="" src="' + WAJD_APP_ICON + '"><h3>وَجْد على هاتفك</h3>'
    + '<p>أيقونة على الشاشة الرئيسية تفتح المدونة كتطبيق، بلا شريط المتصفح.</p>' + steps
    + (wajdInstallPrompt && !ios ? '<button class="is-primary" data-install="go" type="button">تثبيت الآن</button>' : '')
    + '<button class="is-quiet" data-install="close" type="button">' + (wajdInstallPrompt && !ios ? 'لاحقًا' : 'حسنًا') + '</button></div>';
  sheet.addEventListener('click', async event => {
    const action = event.target.closest('[data-install]');
    if (event.target === sheet || (action && action.dataset.install === 'close')) { sheet.remove(); return; }
    if (action && action.dataset.install === 'go' && wajdInstallPrompt) {
      wajdInstallPrompt.prompt();
      try { await wajdInstallPrompt.userChoice; } catch (error) {}
      wajdInstallPrompt = null; sheet.remove(); wajdExtrasInstallEntry();
    }
  });
  document.body.appendChild(sheet);
}

// A «تثبيت وَجْد كتطبيق» row in the side menu's «قراءتي» section, hidden once the app is installed.
function wajdExtrasInstallEntry() {
  const section = document.querySelector('.wajd-drawer-reader');
  let row = document.querySelector('[data-wajd-install-entry]');
  if (wajdExtrasStandalone()) { if (row) row.remove(); return; }
  if (!section || row) return;
  row = document.createElement('button');
  row.className = 'wajd-drawer-reader-item'; row.type = 'button'; row.setAttribute('data-wajd-install-entry', '');
  row.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="7" y="2.5" width="10" height="19" rx="2.2"/><path d="M12 8v6M9.5 11.5 12 14l2.5-2.5"/></svg><span>تثبيت كتطبيق</span>';
  row.addEventListener('click', () => { const drawer = document.getElementById('NavM'); if (drawer) drawer.checked = false; wajdExtrasInstallSheet(); });
  section.appendChild(row);
}

function wajdExtrasInstall() {
  window.addEventListener('beforeinstallprompt', event => { event.preventDefault(); wajdInstallPrompt = event; });
  window.addEventListener('appinstalled', () => { wajdInstallPrompt = null; wajdExtrasInstallEntry(); });
  wajdExtrasInstallEntry();
  // A shareable link: https://www.wajd.blog/?app opens the install card directly.
  if (/[?&]app(=|&|$)/.test(location.search) && !wajdExtrasStandalone()) setTimeout(wajdExtrasInstallSheet, 1200);
}

/* ---------- Reading time on post cards (home, categories, older posts) ----------
   Blogger list pages only carry a snippet, so each card's post is read once from the public Blogger feed
   (no Firebase) and the minutes are kept on this device. Same estimate as the article page (account.js). */
const WAJD_RT_KEY = 'wajd-reading-time-v1';
const wajdRtNumber = new Intl.NumberFormat('ar-EG');
function wajdRtLabel(minutes) {
  const unit = minutes === 1 ? 'دقيقة' : minutes === 2 ? 'دقيقتان' : minutes <= 10 ? 'دقائق' : 'دقيقة';
  return minutes === 2 ? unit : wajdRtNumber.format(minutes) + ' ' + unit;
}
function wajdRtMinutes(html) {
  const doc = new DOMParser().parseFromString(html || '', 'text/html');
  const text = (doc.body.textContent || '').trim();
  const words = text ? text.split(/\s+/).filter(Boolean).length : 0;
  const seconds = words / 180 * 60 + doc.querySelectorAll('img').length * 11 + doc.querySelectorAll('h2,h3,h4').length * 3;
  return Math.max(1, Math.ceil(seconds / 60));
}
async function wajdExtrasReadingTimes() {
  if (document.body.classList.contains('post')) return;
  const cards = [...document.querySelectorAll('.Posts-byCategory > article.posts[data-post-id]')];
  if (!cards.length) return;
  let store = {};
  try { store = JSON.parse(localStorage.getItem(WAJD_RT_KEY) || '{}') || {}; } catch (error) {}
  const month = 30 * 86400000;
  const show = (card, minutes) => {
    const date = card.querySelector('.Date');
    if (!date || date.querySelector('.wajd-card-rt')) return;
    const span = document.createElement('span');
    span.className = 'wajd-card-rt';
    span.textContent = wajdRtLabel(minutes);
    date.appendChild(span);
  };
  await Promise.all(cards.map(async card => {
    const id = card.dataset.postId, cached = store[id];
    if (cached && Date.now() - cached.t < month) { show(card, cached.m); return; }
    try {
      const response = await fetch('/feeds/posts/default/' + encodeURIComponent(id) + '?alt=json');
      if (!response.ok) return;
      const entry = (await response.json()).entry;
      const minutes = wajdRtMinutes(entry && entry.content && entry.content.$t);
      store[id] = { m: minutes, t: Date.now() };
      show(card, minutes);
    } catch (error) {}
  }));
  try { localStorage.setItem(WAJD_RT_KEY, JSON.stringify(store)); } catch (error) {}
}

/* Cards show the post's hand-written teaser (its search description) instead of the article's first lines.
   A post missing from teasers.js keeps Blogger's snippet. Q&A cards keep the start of the answer. */
async function wajdExtrasTeasers() {
  if (document.body.classList.contains('post') || document.body.classList.contains('wajd-qa-page')) return;
  const cards = [...document.querySelectorAll('.Posts-byCategory > article.posts[data-post-id]')];
  if (!cards.length) return;
  try {
    const { WAJD_TEASERS } = await import('./teasers.js');
    cards.forEach(card => {
      const text = WAJD_TEASERS[card.dataset.postId], box = card.querySelector('.Short_content');
      if (!text || !box) return;
      box.textContent = text;
      box.classList.add('wajd-card-teaser');
    });
  } catch (error) { console.warn('Wajd teasers:', error); }
}

/* The author photo in the article header only has data-src; the theme's lazy loader skips it on desktop. */
function wajdExtrasAuthorPhoto() {
  document.querySelectorAll('.article-author img[data-src]:not([src]), img.authorPhoto[data-src]:not([src])').forEach(img => {
    const src = img.getAttribute('data-src');
    if (src) img.src = src.startsWith('//') ? 'https:' + src : src;
  });
}

/* ---------- End of article: one share button beside like and save ---------- */
function wajdExtrasShareButton() {
  const panel = document.getElementById('wajd-like-panel');
  if (!document.body.classList.contains('post') || !panel || panel.querySelector('.wajd-share-button')) return;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'wajd-like-button wajd-share-button';
  button.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3v12M7 8l5-5 5 5M5 14v5h14v-5"/></svg><span>مشاركة</span>';
  button.addEventListener('click', async () => {
    const url = panel.dataset.postUrl || location.href.split('?')[0];
    const title = (panel.dataset.postTitle || document.title).trim();
    if (navigator.share) { try { await navigator.share({ title, url }); } catch (error) {} return; }
    try { await navigator.clipboard.writeText(url); wajdExtrasToast('نُسخ رابط المقال'); } catch (error) { window.prompt('انسخ رابط المقال', url); }
  });
  panel.appendChild(button);
}

/* ---------- Footer: topics and site links ---------- */
function wajdExtrasFooter() {
  const footer = document.querySelector('.wajd-footer');
  if (!footer || footer.querySelector('.wajd-footer-links')) return;
  const nav = document.createElement('nav');
  nav.className = 'wajd-footer-links';
  nav.setAttribute('aria-label', 'روابط وَجْد');
  const topics = WAJD_HOME_TOPICS.map(([label, tag]) => '<a href="/search/label/' + encodeURIComponent(tag) + '">' + wajdExtrasEscape(label) + '</a>').join('');
  const install = wajdExtrasStandalone() ? '' : '<button data-footer-install type="button">ثبّت وَجْد على هاتفك</button>';
  nav.innerHTML = '<div><h4>أقسام وَجْد</h4>' + topics + '</div>'
    + '<div><h4>وَجْد</h4><a href="/search">كل الكتابات</a><a href="/#wajd-reading-paths">مسارات القراءة</a><a href="' + WAJD_AUTHOR.about + '">عن وَجْد</a>' + install + '</div>';
  const button = nav.querySelector('[data-footer-install]');
  if (button) button.addEventListener('click', wajdExtrasInstallSheet);
  const meta = footer.querySelector('.wajd-footer-meta');
  footer.insertBefore(nav, meta || null);
}

/* ---------- Page not found: a gentle message, search and a way home ---------- */
function wajdExtrasNotFound() {
  const box = document.getElementById('error-page');
  if (!box || box.dataset.wajd) return;
  box.dataset.wajd = '1';
  box.className = 'wajd-404';
  box.innerHTML = '<div class="wajd-404-mark" aria-hidden="true">؟</div>'
    + '<h1>هذه الصفحة ليست هنا</h1>'
    + '<p>ربما تغيّر رابط الكتابة أو لم تعد موجودة. ابحث عنها بكلمة من عنوانها، أو ابدأ من أحدث الكتابات.</p>'
    + '<form action="/search" method="get" role="search"><input aria-label="ابحث في وَجْد" name="q" placeholder="ابحث في وَجْد…" type="search"><button type="submit">بحث</button></form>'
    + '<a class="wajd-404-home" href="/">الصفحة الرئيسية</a>';
}

/* ---------- After the text: like row, then comments; every suggestion comes after them ---------- */
function wajdExtrasEndOrder() {
  if (!document.body.classList.contains('post')) return;
  const comments = document.querySelector('.post .commentsection');
  // .RelatedPosts is in the page from the start; the .wajd-next-reading class is only added once it loads.
  const next = document.querySelector('.post .hideensa .RelatedPosts');
  if (!comments || !next) return;
  const box = document.getElementById('wajd-article-path');
  if (box && comments.nextElementSibling !== box) comments.insertAdjacentElement('afterend', box);
  (box || comments).insertAdjacentElement('afterend', next);
}

/* ---------- Category pages: «عدد الكتابات» beside the section title (not in the nav bar) ---------- */
async function wajdExtrasSectionTotal() {
  const match = location.pathname.match(/^\/search\/label\/([^/]+)/);
  // «سؤال وجواب» has its own hero instead of the normal section heading.
  const title = match && (document.querySelector('.wajd-qa-title') || document.querySelector('#Blog1 .headline .title, .headline h1.title'));
  if (!title || title.parentElement.querySelector('.wajd-section-total')) return;
  // max-results=0 returns only the total, so no posts are downloaded.
  const response = await fetch('/feeds/posts/summary/-/' + encodeURIComponent(decodeURIComponent(match[1])) + '?alt=json&max-results=0');
  if (!response.ok) return;
  const data = await response.json();
  const total = Number(data.feed && data.feed.openSearch$totalResults && data.feed.openSearch$totalResults.$t);
  if (!total) return;
  const note = document.createElement('span');
  note.className = 'wajd-section-total';
  note.textContent = 'عدد الكتابات: ' + new Intl.NumberFormat('ar-EG').format(total);
  title.appendChild(note);
}

// On phones the top bar slides away while reading down an article and returns on the first scroll up.
function wajdExtrasHeaderAway() {
  const header = document.getElementById('sp-header');
  if (!header || !document.body.classList.contains('post')) return;
  const phone = window.matchMedia('(max-width: 720px)');
  let last = window.scrollY, waiting = false;
  const update = () => {
    waiting = false;
    const y = window.scrollY, moved = y - last;
    // Near the top, on wider screens, or with a header panel open, the bar always shows.
    if (!phone.matches || y < 140 || header.querySelector('[aria-expanded="true"]')) header.classList.remove('wajd-header-away');
    else if (Math.abs(moved) < 8) return;
    else header.classList.toggle('wajd-header-away', moved > 0);
    last = y;
  };
  window.addEventListener('scroll', () => { if (!waiting) { waiting = true; requestAnimationFrame(update); } }, { passive: true });
  header.addEventListener('focusin', () => header.classList.remove('wajd-header-away'));
}

// The Ruqaa face for the logo only: the request carries just the three letters of «وَجْد», so it is tiny.
function wajdExtrasLogoFont() {
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@700&display=swap&text=' + encodeURIComponent('وَجْد');
  document.head.appendChild(link);
}

wajdExtrasStyles();
wajdExtrasLogoFont();
// «عن وَجْد» is an introduction, not an article: no date or comment box there.
if (location.pathname === '/p/about-us.html') document.body.classList.add('wajd-about-page');
try { wajdExtrasAuthorPhoto(); } catch (error) {}
try { wajdExtrasHome(); } catch (error) { console.warn('Wajd home extras:', error); }
try { wajdExtrasImageText(); } catch (error) { console.warn('Wajd image text:', error); }
try { wajdExtrasQuotes(); } catch (error) { console.warn('Wajd quote sharing:', error); }
try { wajdExtrasInstall(); } catch (error) { console.warn('Wajd install:', error); }
try { wajdExtrasEndOrder(); } catch (error) { console.warn('Wajd end order:', error); }
try { wajdExtrasHeaderAway(); } catch (error) { console.warn('Wajd top bar:', error); }
try { wajdExtrasShareButton(); } catch (error) { console.warn('Wajd share button:', error); }
try { wajdExtrasFooter(); } catch (error) { console.warn('Wajd footer:', error); }
try { wajdExtrasNotFound(); } catch (error) { console.warn('Wajd 404:', error); }
wajdExtrasSectionTotal().catch(error => console.warn('Wajd section total:', error));
wajdExtrasReadingTimes().catch(error => console.warn('Wajd reading times:', error));
wajdExtrasTeasers();
// «سؤال وجواب»: its own look, loaded only on the section and its answers.
// On an answer the theme adds its Q&A classes after this module runs, so look at the post's label instead.
if (document.body.classList.contains('wajd-qa-page')
  || document.querySelector('article.wajd-qa-article, article.post-amp .wajd-post-label[data-wajd-label="إجابات تللينوم"]')) {
  import('./qa.js').then(module => module.wajdQa(WAJD_AUTHOR.photo)).catch(error => console.warn('Wajd Q&A:', error));
}
