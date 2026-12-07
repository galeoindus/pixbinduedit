/* PixbinduEdit — offline shell.
   Cache-first for the app shell, network-first for everything else.
   The Nirbhar toolkit and the self-hosted fonts are part of the shell, so the
   editor keeps working with the network switched off. */
const VERSION = 'pixbinduedit-v24';

/* Fingerprint of every shell file's contents. The shell is served cache-first,
   so a file that changes without a version bump stays stale for returning
   visitors; `node scripts/shell-fingerprint.mjs` checks this and `--write`
   updates it, and CI runs the check on every push. */
const SHELL_HASH = '494bf6c44f3157d5';
/* 'index.html' is the one key for the document. './' used to be listed beside
   it, so the same page was fetched and stored twice under two keys that then
   drifted apart: navigations rewrote '/' while the offline fallback still read
   the copy frozen at install time. */
const SHELL = [
  'index.html',
  'css/style.css',
  'js/core.js',
  'js/nirbhar.js',
  'js/nirbhar-ui.js',
  'js/nirbhar-worker.js',
  'js/app.js',
  'js/effects-worker.js',
  'fonts/fonts.css',
  'fonts/press-start-2p-400.woff2',
  'fonts/bungee-400.woff2',
  'fonts/lobster-400.woff2',
  'fonts/pacifico-400.woff2',
  'fonts/anton-400.woff2',
  'fonts/righteous-400.woff2',
  'fonts/monoton-400.woff2',
  'fonts/orbitron-700.woff2',
  'fonts/bebas-neue-400.woff2',
  'fonts/caveat-700.woff2',
  'fonts/fredoka-600.woff2',
  'fonts/cinzel-700.woff2',
  'manifest.json',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-192.png',
  'icons/icon-maskable-512.png'
];

/* The shell is fetched with `cache: 'reload'`. A plain addAll is answered from
   the browser's HTTP cache when it can be, which is how a bumped VERSION could
   still install the previous deploy's files and leave an old editor on screen. */
const SHELL_REQUESTS = SHELL.map((path) => new Request(path, { cache: 'reload' }));

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(VERSION).then((cache) => cache.addAll(SHELL_REQUESTS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
      /* js/nirbhar-i18n.js is deliberately not in the shell: it is 440 KB of
         manuals that most visitors never open, and precaching it made every
         first visit pay for it. Warming it here, after the shell is ready and
         the page is interactive, keeps the offline promise without putting it
         on the critical path. */
      .then(() => caches.open(VERSION))
      .then((cache) => cache.add(new Request('js/nirbhar-i18n.js', { cache: 'reload' })))
      .catch(() => {})
  );
});

/* The shell, as absolute URLs, so a request can be matched against it. */
const SHELL_URLS = new Set(SHELL.map((path) => new URL(path, self.location.href).href));

function store(req, res) {
  /* Never cache an error page: one transient 502 on a navigation would then be
     served from the cache for as long as the version lives, so the editor would
     open onto an error offline. */
  if (!res || !res.ok) return res;
  const copy = res.clone();
  caches.open(VERSION).then((cache) => cache.put(req, copy)).catch(() => {});
  return res;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  /* A page navigation is never answered from the cache first: index.html is in
     the shell, and serving the cached copy would keep an old editor on screen
     after a deploy until the cache name changed. */
  const navigation = req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html');

  /* The rest of the shell is cache-first: it is the copy that has to be there
     offline. */
  if (!navigation && SHELL_URLS.has(url.href)) {
    /* A missing script or stylesheet must fail as itself. Answering it with
       index.html gave the browser an HTML document for a .js request, which it
       refuses to execute. */
    event.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((res) => store(req, res))
        .catch(() => new Response('', { status: 504, statusText: 'offline' })))
    );
    return;
  }

  /* Everything else is network-first, so a redeploy is picked up on the next
     visit instead of being masked by a cached copy. A navigation falls back to
     the cached shell, then to index.html, so offline still opens the editor. */
  event.respondWith(
    fetch(req)
      .then((res) => store(req, res))
      .catch(() => caches.match(req).then((hit) => hit || caches.match('index.html')))
  );
});
