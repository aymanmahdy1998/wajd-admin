// «سؤال وجواب» (إجابات تللينوم): the list reads as short conversations, and the answer page shows the question as text.
// Only that section uses this file; loaded by extras.js. No Firebase reads.
import { WAJD_TEASERS } from './teasers.js';

// The question exactly as it arrived, by post id. A new answer without an entry simply keeps the screenshot.
export const WAJD_QUESTIONS = {
  '6955120820549046439': 'كنت عايزة أسألك على حاجة لو تقدر تفيدني\nالتسجيل في الجيل الصاعد فتح مرة أخرى وهو على أساس كان لتمنتاشر سنة لكن صاحباتي قالولي رفعوا السن لعشرين فكنت حابة أسجل عشان هو مدة مش طويلة زي البناء، ولا أستنى البناء المنهجي وخلاص، وبما إن حضرتك درست في الرواق، فأنهو أفضل شئ أبدأ أتعلم فيه',
  '2237759063063782600': 'ليه أنتوا كرجالة بتخافوا أوي من أمر الطاعة للزوج 👀 وبتتشددوا عليها أوي كده'
};

const CSS = `
.wajd-qa-bubble{position:relative;margin:14px 0 0;padding:12px 15px;border:1px solid var(--wajd-line);border-radius:4px 18px 18px 18px;background:rgba(149,83,64,.07);color:var(--wajd-ink);font:500 15px/1.85 Tajawal,sans-serif;white-space:pre-line;overflow-wrap:anywhere}
.wajd-qa-bubble small{display:block;margin-bottom:3px;color:var(--wajd-accent);font:800 11.5px/1.6 Tajawal,sans-serif}
.wajd-qa-bubble p,body.post .post-body .wajd-qa-bubble p{margin:0!important;padding:0!important}
/* list */
body.wajd-qa-page .wajd-qa-hero{padding:18px 20px!important;margin-bottom:16px!important}
body.wajd-qa-page .wajd-qa-eyebrow{display:none}
body.wajd-qa-page .wajd-qa-title{font-size:26px!important}
body.wajd-qa-page .wajd-qa-intro{margin:6px 0 0;font-size:13px!important;line-height:1.8!important}
body.wajd-qa-page #Blog1 article.posts{padding:18px!important}
body.wajd-qa-page #Blog1 article.posts:after{display:none}
body.wajd-qa-page #Blog1 .post-info .Date{font-size:12px!important}
body.wajd-qa-page #Blog1 .rnav-title{font-size:20px!important;line-height:1.7!important}
body.wajd-qa-page #Blog1 .rnav-title:before{display:none}
body.wajd-qa-page #Blog1 .wajd-qa-bubble p{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden;white-space:normal}
body.wajd-qa-page #Blog1 .Short_content{display:flex!important;align-items:center;gap:10px;margin:14px 0 0!important;color:var(--wajd-ink)!important;font:500 15px/1.8 Tajawal,sans-serif!important;height:auto!important}
body.wajd-qa-page #Blog1 .Short_content:before{display:none}
body.wajd-qa-page #Blog1 .Short_content img{flex:0 0 auto;width:34px;height:34px;margin:0;border-radius:50%;object-fit:cover}
body.wajd-qa-page .wajd-qa-card-actions{justify-content:space-between!important;align-items:center!important;margin-top:12px!important;padding-top:10px;border-top:1px solid var(--wajd-line)}
body.wajd-qa-page .wajd-qa-card-actions .wajd-qa-read{flex:0 0 auto!important;min-height:36px;padding:0!important;border:0!important;background:none!important;box-shadow:none!important;color:var(--wajd-accent)!important;font-size:14px!important;font-weight:800!important}
body.wajd-qa-page .wajd-qa-card-actions .wajd-qa-read::after{content:'\\2190';margin-inline-start:6px}
body.wajd-qa-page .wajd-qa-card-actions .wajd-qa-share{min-height:34px;font-size:12px}
/* answer page */
.wajd-qa-question-card.wajd-qa-has-text{padding:0!important;border:0!important;background:none!important;box-shadow:none!important}
.wajd-qa-has-text .wajd-qa-question-head,body.post .post-body .wajd-qa-question-card.wajd-qa-has-text:not(.wajd-qa-show-image) .wajd-qa-question-media{display:none!important}
.wajd-qa-has-text .wajd-qa-bubble{margin:0;padding:15px 18px;font-size:17px;line-height:1.9;text-align:start}
.wajd-qa-original{display:block;margin:6px 0 10px;padding:4px 0;border:0;background:none;color:var(--wajd-muted);font:600 12.5px/1.6 Tajawal,sans-serif;text-decoration:underline;cursor:pointer}
.wajd-qa-answer-mark img{width:100%!important;height:100%!important;margin:0!important;border-radius:50%;object-fit:cover}
.wajd-qa-answer-heading{margin-bottom:14px!important}
.wajd-qa-answer-heading small{font-size:12px!important}
.wajd-qa-answer-heading strong{font-size:15px!important}
`;

function bubble(text) {
  const box = document.createElement('div');
  box.className = 'wajd-qa-bubble';
  const label = document.createElement('small'), body = document.createElement('p');
  label.textContent = 'سؤال وصلني';
  body.textContent = text;
  box.append(label, body);
  return box;
}

function avatar(src) {
  const image = document.createElement('img');
  image.src = src; image.alt = 'أيمن المهدي'; image.loading = 'lazy';
  return image;
}

function list(photo) {
  document.querySelectorAll('body.wajd-qa-page article.posts[data-post-id]').forEach(card => {
    const id = card.dataset.postId, question = WAJD_QUESTIONS[id], teaser = WAJD_TEASERS[id];
    const info = card.querySelector('.post-info'), answer = card.querySelector('.Short_content');
    if (!info || !answer || card.dataset.wajdQa) return;
    card.dataset.wajdQa = 'true';
    if (question) info.insertAdjacentElement('afterend', bubble(question));
    const text = document.createElement('span');
    text.textContent = teaser || answer.textContent.trim();
    answer.replaceChildren(avatar(photo), text);
  });
}

function post(photo) {
  if (!document.body.classList.contains('post')) return true;
  const article = document.querySelector('article.wajd-qa-article');
  if (!article) return false; // the theme has not marked the answer yet
  const heading = article.querySelector('.wajd-qa-answer-heading');
  if (!heading) return false; // the theme has not arranged the page yet
  const mark = heading.querySelector('.wajd-qa-answer-mark');
  if (mark) mark.replaceChildren(avatar(photo));
  // Blank lines typed at the start of the post left a large gap above the answer.
  const body = article.querySelector('.wajd-qa-answer-body');
  while (body && body.firstElementChild && !body.firstElementChild.textContent.trim()
    && !body.firstElementChild.querySelector('img,iframe,video')) body.firstElementChild.remove();
  const holder = article.querySelector('[data-post-id]') || article.closest('[data-post-id]') || document.querySelector('[data-post-id]');
  const question = holder && WAJD_QUESTIONS[holder.dataset.postId];
  const card = article.querySelector('.wajd-qa-question-card');
  if (!question || !card || card.classList.contains('wajd-qa-has-text')) return true;
  card.classList.add('wajd-qa-has-text');
  const toggle = document.createElement('button');
  toggle.type = 'button'; toggle.className = 'wajd-qa-original';
  const label = () => { toggle.textContent = card.classList.contains('wajd-qa-show-image') ? 'إخفاء الصورة' : 'صورة السؤال كما وصلني'; };
  toggle.addEventListener('click', () => { card.classList.toggle('wajd-qa-show-image'); label(); });
  label();
  card.prepend(bubble(question), toggle);
  return true;
}

export function wajdQa(photo) {
  if (!document.getElementById('wajd-qa-styles')) {
    const style = document.createElement('style');
    style.id = 'wajd-qa-styles';
    style.textContent = CSS;
    document.head.appendChild(style);
  }
  list(photo);
  let tries = 0;
  const wait = () => { if (!post(photo) && ++tries < 40) setTimeout(wait, 150); };
  wait();
}
