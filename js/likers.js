/* «من أعجب بالمقال» — for the blog owner only. core.js imports this file only for that account,
   and the Firestore rules allow only the owner to list likes and read other profiles.
   Nothing is read until the list is opened. */
const WAJD_LIKERS_CSS = `
.wajd-likers-bar{order:1;display:flex;justify-content:center;padding:10px 12px 0}
.wajd-likers-open{border:0;background:none;color:var(--wajd-accent);font:700 14px Tajawal,sans-serif;cursor:pointer;padding:8px 12px;border-radius:999px;text-decoration:underline;text-underline-offset:4px}
.wajd-likers-dialog{position:fixed;inset:0;margin:auto;height:fit-content;width:min(440px,calc(100vw - 28px));max-height:min(620px,calc(100vh - 40px));padding:0;border:1px solid var(--wajd-line);border-radius:18px;background:var(--wajd-paper);color:var(--wajd-ink);font-family:Tajawal,sans-serif;direction:rtl;overflow:hidden}
.wajd-likers-dialog[open]{display:flex;flex-direction:column}
.wajd-likers-dialog::backdrop{background:rgba(0,0,0,.5)}
.wajd-likers-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 18px;border-bottom:1px solid var(--wajd-line)}
.wajd-likers-head h2{margin:0;font:800 18px Tajawal,sans-serif;color:var(--wajd-ink)}
.wajd-likers-close{width:36px;height:36px;border:1px solid var(--wajd-line);border-radius:50%;background:none;color:var(--wajd-ink);font-size:20px;line-height:1;cursor:pointer}
.wajd-likers-body{overflow:auto;padding:6px 18px 16px}
.wajd-likers-list{list-style:none;margin:0;padding:0}
.wajd-likers-list li{display:flex;align-items:center;gap:12px;margin:0;padding:10px 0;border-bottom:1px solid var(--wajd-line)}
.wajd-likers-list li:last-child{border-bottom:0}
.wajd-likers-avatar{flex:0 0 40px;width:40px;height:40px;border-radius:50%;object-fit:cover}
.wajd-likers-copy{min-width:0;display:flex;flex-direction:column;align-items:flex-start}
.wajd-likers-copy strong{font-size:15px;unicode-bidi:isolate;overflow-wrap:anywhere}
.wajd-likers-copy small,.wajd-likers-note{color:var(--wajd-muted);font-size:12.5px}
.wajd-likers-note{margin:12px 0 0;line-height:1.8}
`;

export function wajdLikersSetup({ panel, db, ownerId, avatarFor }) {
  const postId = panel && panel.dataset.postId;
  if (!postId || !/^\d+$/.test(postId) || document.querySelector('.wajd-likers-bar')) return;

  const style = document.createElement('style');
  style.textContent = WAJD_LIKERS_CSS;
  document.head.appendChild(style);

  const make = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (typeof text === 'string') element.textContent = text;
    return element;
  };
  const number = new Intl.NumberFormat('ar-EG');
  const dateFormat = new Intl.DateTimeFormat('ar-EG', { dateStyle:'medium', timeStyle:'short' });

  const bar = make('div', 'wajd-likers-bar');
  const open = make('button', 'wajd-likers-open', 'مَن أعجب بالمقال؟');
  open.type = 'button';
  bar.appendChild(open);
  panel.insertAdjacentElement('afterend', bar);

  const dialog = make('dialog', 'wajd-likers-dialog');
  dialog.setAttribute('aria-label', 'المعجبون بالمقال');
  const head = make('div', 'wajd-likers-head');
  const title = make('h2', '', 'المعجبون');
  const close = make('button', 'wajd-likers-close', '×');
  close.type = 'button';
  close.setAttribute('aria-label', 'إغلاق');
  head.append(title, close);
  const body = make('div', 'wajd-likers-body');
  body.setAttribute('aria-live', 'polite');
  dialog.append(head, body);
  document.body.appendChild(dialog);
  close.addEventListener('click', () => dialog.close());
  // A click on the dimmed area (the dialog element itself) closes it.
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });

  async function load() {
    const { collection, doc, getDoc, getDocs, orderBy, query } = await window.wajdFirebaseModulesPromise;
    const likes = (await getDocs(query(collection(db(), 'articles', postId, 'likes'), orderBy('createdAt', 'desc')))).docs;
    const people = [];
    // Twenty profiles at a time, so a popular article doesn't fire hundreds of requests at once.
    for (let index = 0; index < likes.length; index += 20) {
      people.push(...await Promise.all(likes.slice(index, index + 20).map(async like => {
        const profile = await getDoc(doc(db(), 'profiles', like.id));
        const data = profile.exists() ? profile.data() : {};
        const photo = String(data.photoURL || '');
        const time = like.data().createdAt;
        return {
          isOwner:like.id === ownerId(),
          name:String(data.displayName || '').trim(),
          photo:/^https:\/\/lh\d+\.googleusercontent\.com\//i.test(photo) ? photo : '',
          date:time && time.toDate ? dateFormat.format(time.toDate()) : ''
        };
      })));
    }
    return people;
  }

  function render(people) {
    const known = people.filter(person => person.name);
    const unnamed = people.length - known.length;
    title.textContent = 'المعجبون (' + number.format(people.length) + ')';
    body.textContent = '';
    if (!people.length) { body.appendChild(make('p', 'wajd-likers-note', 'لا توجد إعجابات على هذا المقال بعد.')); return; }
    const list = make('ul', 'wajd-likers-list');
    known.forEach(person => {
      const row = make('li');
      const avatar = make('img', 'wajd-likers-avatar');
      avatar.alt = '';
      avatar.referrerPolicy = 'no-referrer';
      avatar.src = person.photo || avatarFor(person.name);
      avatar.addEventListener('error', () => { avatar.src = avatarFor(person.name); }, { once:true });
      const copy = make('div', 'wajd-likers-copy');
      copy.appendChild(make('strong', '', person.name + (person.isOwner ? ' (أنت)' : '')));
      copy.appendChild(make('small', '', person.date));
      row.append(avatar, copy);
      list.appendChild(row);
    });
    body.appendChild(list);
    if (unnamed) {
      const label = unnamed === 1 ? 'إعجاب واحد' : unnamed === 2 ? 'إعجابان' : number.format(unnamed) + (unnamed <= 10 ? ' إعجابات' : ' إعجابًا');
      body.appendChild(make('p', 'wajd-likers-note', (known.length ? 'وأيضًا ' : '') + label + ' من قرّاء بلا اسم (غالبًا دخلوا دون حساب).'));
    }
  }

  // A browser tab left open can send an outdated sign-in token: renew it and try once more.
  async function loadWithRetry() {
    try { return await load(); }
    catch (error) {
      if (!/permission-denied|unauthenticated/i.test(String(error && (error.code || error.message) || ''))) throw error;
      const { auth } = await window.wajdEnsureFirebaseCore();
      if (!auth.currentUser) throw error;
      await auth.currentUser.getIdToken(true);
      return load();
    }
  }

  // Short cause for a screenshot: the error code and which identity Firebase is using right now.
  async function cause(error) {
    let who = 'غير معروف';
    try {
      const { auth } = await window.wajdEnsureFirebaseCore();
      const user = auth.currentUser;
      who = !user ? 'غير مسجّل' : user.isAnonymous ? 'زائر مجهول' : user.uid === ownerId() ? 'حسابك' : 'حساب آخر';
    } catch (ignored) {}
    return String((error && (error.code || error.name)) || 'unknown').slice(0, 40) + ' · ' + who;
  }

  let loading = false;
  open.addEventListener('click', async () => {
    dialog.showModal();
    if (loading) return;
    loading = true;
    title.textContent = 'المعجبون';
    body.textContent = '';
    body.appendChild(make('p', 'wajd-likers-note', 'جارٍ التحميل…'));
    try { render(await loadWithRetry()); }
    catch (error) {
      console.warn('Wajd likers:', error);
      body.textContent = '';
      body.appendChild(make('p', 'wajd-likers-note', 'تعذّر تحميل القائمة الآن، حدّث الصفحة وحاول مرة أخرى. (' + await cause(error) + ')'));
    }
    finally { loading = false; }
  });
}
