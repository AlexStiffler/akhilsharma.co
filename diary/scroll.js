(() => {
  const end = document.getElementById('continuation');
  if (!end || !window.IntersectionObserver) return;

  const seen = new Set([location.pathname]);
  let previous = document.querySelector('main > nav a[rel="prev"]');
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) loadOlder();
  }, { rootMargin: '400px 0px' });

  async function loadOlder() {
    observer.disconnect();
    const url = new URL(previous.href);
    if (url.origin !== location.origin || seen.has(url.pathname)) return;
    end.textContent = 'Loading older entry…';
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error('Entry unavailable');
      const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
      const article = doc.querySelector('main > article');
      const nav = doc.querySelector('main > nav');
      const title = article?.querySelector('h1');
      if (!title || !nav) throw new Error('Incomplete entry');

      const link = document.createElement('a');
      link.href = url.href;
      link.style.color = 'inherit';
      link.textContent = title.textContent;
      title.replaceChildren(link);
      article.style.cssText = 'border-top:1px solid #ffffff20;margin-top:3rem;padding-top:2rem';
      article.querySelectorAll('img').forEach(img => img.removeAttribute('fetchpriority'));
      previous = nav.querySelector('a[rel="prev"]');
      end.before(article, nav);
      seen.add(url.pathname);
      end.textContent = '';
      if (previous) observer.observe(end);
      else {
        const archive = document.createElement('a');
        archive.href = '/diary/';
        archive.textContent = 'Back to all entries';
        end.append(archive);
      }
    } catch {
      const retry = document.createElement('button');
      retry.textContent = 'Try again';
      retry.onclick = loadOlder;
      end.replaceChildren('Couldn’t load the older entry. ', retry);
    }
  }

  if (previous) observer.observe(end);
})();
