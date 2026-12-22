// Kaydulf Consults website server (Cloudflare Worker + KV storage).
// Site files live in KV under "<VERSION>/<path>"; the radio playlist lives under "radio/<path>" so it can change without a site release.
const SEC = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "SAMEORIGIN",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
  "Content-Security-Policy": "object-src 'none'; base-uri 'self'; frame-ancestors 'self'; form-action 'self' https://api.web3forms.com; upgrade-insecure-requests",
  "Cross-Origin-Opener-Policy": "same-origin-allow-popups",
};
const TYPES = { html:"text/html; charset=utf-8", css:"text/css", js:"application/javascript", json:"application/json", xml:"application/xml", txt:"text/plain; charset=utf-8",
  jpg:"image/jpeg", jpeg:"image/jpeg", png:"image/png", svg:"image/svg+xml", webp:"image/webp", ico:"image/x-icon",
  mp4:"video/mp4", webm:"video/webm", mp3:"audio/mpeg", m4a:"audio/mp4", woff2:"font/woff2" };
const typeOf = p => TYPES[(p.split(".").pop() || "").toLowerCase()] || "application/octet-stream";


// ---- Kaydulf Radio submissions (private; stored under "sub/", never served publicly) ----
const MAX = 24 * 1048576;
const j = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...SEC } });
function sniff(b) {
  const u = new Uint8Array(b.slice(0, 12)), s = String.fromCharCode(...u);
  if (s.startsWith("ID3") || (u[0] === 0xff && (u[1] & 0xe0) === 0xe0)) return ["mp3", "audio/mpeg"];
  if (s.startsWith("RIFF") && s.slice(8, 12) === "WAVE") return ["wav", "audio/wav"];
  if (s.slice(4, 8) === "ftyp") return ["m4a", "audio/mp4"];
  return null;
}
async function submit(request, env) {
  try { return await submitInner(request, env); }
  catch (e) { return j({ ok: false, error: "later" }, 503); }
}
async function submitInner(request, env) {
  if (request.method !== "POST") return j({ ok: false, error: "method" }, 405);
  const len = Number(request.headers.get("Content-Length") || 0);
  if (len > MAX + 200000) return j({ ok: false, error: "size" }, 413);
  const ip = request.headers.get("CF-Connecting-IP") || "x";
  const rlKey = new Request("https://" + new URL(request.url).hostname + "/__rl/" + encodeURIComponent(ip));
  if (await caches.default.match(rlKey)) return j({ ok: false, error: "busy" }, 429);
  let f; try { f = await request.formData(); } catch (e) { return j({ ok: false, error: "form" }, 400); }
  const v = k => String(f.get(k) || "").trim().slice(0, 300);
  if (v("bot-field")) return j({ ok: true, id: "KR-" + Date.now() });  // spam trap: bots fill hidden fields
  const linkMode = v("mode") === "link";
  let pending = 0, records = 0, cur;
  try { do { const l = await env.SITE.list({ prefix: "sub/", cursor: cur }); pending += l.keys.filter(k => /\/audio\./.test(k.name)).length; records += l.keys.length; cur = l.list_complete ? null : l.cursor; } while (cur); } catch (e) { if (!linkMode) throw e; }
  if ((!linkMode && pending >= 40) || records >= 500) return j({ ok: false, error: "full" }, 503);
  const file = f.get("file");
  if (!v("artist") || !v("title") || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v("email")) || v("consent") !== "yes" || v("age") !== "yes") return j({ ok: false, error: "fields" }, 400);
  if (linkMode) {
    if (!/^https:\/\/(open\.spotify\.com\/(track|album|playlist)\/|(www\.|m\.|music\.)?youtube\.com\/|youtu\.be\/|(on\.|m\.)?soundcloud\.com\/)/i.test(v("link"))) return j({ ok: false, error: "link" }, 400);
    const id = "KL-" + new Date().toISOString().slice(0, 10).replace(/-/g, "") + "-" + crypto.randomUUID().slice(0, 6).toUpperCase();
    const meta = { id, type: "link", artist: v("artist"), title: v("title"), link: v("link"), email: v("email"), received: new Date().toISOString(), status: "new" };
    try { await env.SITE.put(`sub/${id}/meta.json`, JSON.stringify(meta)); } catch (e) { meta.unsaved = true; }
    await caches.default.put(rlKey, new Response("1", { headers: { "Cache-Control": "max-age=60" } }));
    return j({ ok: true, id: meta.unsaved ? id + "-E" : id });
  }
  if (!file || typeof file === "string") return j({ ok: false, error: "fields" }, 400);
  if (file.size > MAX) return j({ ok: false, error: "size" }, 413);
  const buf = await file.arrayBuffer(), kind = sniff(buf);
  if (!kind) return j({ ok: false, error: "type" }, 415);
  const id = "KR-" + new Date().toISOString().slice(0, 10).replace(/-/g, "") + "-" + crypto.randomUUID().slice(0, 6).toUpperCase();
  const meta = { id, artist: v("artist"), title: v("title"), link: v("link"), email: v("email"), file: file.name.slice(0, 120), bytes: buf.byteLength, ext: kind[0], received: new Date().toISOString(), status: "new" };
  await env.SITE.put(`sub/${id}/audio.${kind[0]}`, buf, { metadata: { ct: kind[1] } });
  await env.SITE.put(`sub/${id}/meta.json`, JSON.stringify(meta), { metadata: meta.status ? { artist: meta.artist.slice(0, 80), title: meta.title.slice(0, 80) } : undefined });
  await caches.default.put(rlKey, new Response("1", { headers: { "Cache-Control": "max-age=60" } }));
  return j({ ok: true, id, by: ip.slice(0, 7) });
}

// ---- Talent to Watch: requests to be featured (private under "twa/"; chosen artists are branded and published to "tw/") ----
const TW_VIDEO = /^https:\/\/((www\.|m\.)?instagram\.com\/|(www\.|vm\.|vt\.|m\.)?tiktok\.com\/|(www\.|m\.)?youtube\.com\/|youtu\.be\/|drive\.google\.com\/|(www\.)?dropbox\.com\/|we\.tl\/|(www\.)?wetransfer\.com\/|(www\.)?icloud\.com\/)/i;
async function feature(request, env) {
  try {
    if (request.method !== "POST") return j({ ok: false, error: "method" }, 405);
    if (Number(request.headers.get("Content-Length") || 0) > 20000) return j({ ok: false, error: "size" }, 413);
    const ip = request.headers.get("CF-Connecting-IP") || "x";
    const rlKey = new Request("https://" + new URL(request.url).hostname + "/__rlf/" + encodeURIComponent(ip));
    if (await caches.default.match(rlKey)) return j({ ok: false, error: "busy" }, 429);
    let f; try { f = await request.formData(); } catch (e) { return j({ ok: false, error: "form" }, 400); }
    const v = (k, n = 200) => String(f.get(k) || "").trim().slice(0, n);
    if (v("bot-field")) return j({ ok: true, id: "TW-" + Date.now() });
    const link = k => { const x = v(k, 300); return /^https:\/\/[^\s<>"]+\.[^\s<>"]+$/i.test(x) ? x : ""; };
    const m = { name: v("name", 80), song: v("song", 120), video: link("video"), instagram: link("instagram"), tiktok: link("tiktok"), stream: link("stream"),
      email: v("email", 120), whatsapp: v("whatsapp", 40), country: v("country", 60), city: v("city", 60), note: v("note", 500) };
    if (!m.name || !m.song || !TW_VIDEO.test(m.video) || !(m.instagram || m.tiktok) || !m.country || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m.email) || v("rights") !== "yes" || v("brand") !== "yes" || v("age") !== "yes") return j({ ok: false, error: "fields" }, 400);
    let n = 0, cur;
    do { const l = await env.SITE.list({ prefix: "twa/", cursor: cur }); n += l.keys.length; cur = l.list_complete ? null : l.cursor; } while (cur);
    if (n >= 1000) return j({ ok: false, error: "full" }, 503);
    const id = "TW-" + new Date().toISOString().slice(0, 10).replace(/-/g, "") + "-" + crypto.randomUUID().slice(0, 6).toUpperCase();
    Object.assign(m, { id, received: new Date().toISOString(), status: "new" });
    await env.SITE.put(`twa/${id}.json`, JSON.stringify(m));
    await caches.default.put(rlKey, new Response("1", { headers: { "Cache-Control": "max-age=60" } }));
    return j({ ok: true, id });
  } catch (e) { return j({ ok: false, error: "later" }, 503); }
}

// ---- Handled waitlist (private under "hdw/"; the product page shows a waitlist until the service launches) ----
const HDW_ROLES = ["Artist manager", "Record label", "Independent artist", "Other"], HDW_PLANS = ["starter", "manager", "label", "unsure"];
async function waitlist(request, env) {
  try {
    if (request.method !== "POST") return j({ ok: false, error: "method" }, 405);
    if (Number(request.headers.get("Content-Length") || 0) > 10000) return j({ ok: false, error: "size" }, 413);
    const ip = request.headers.get("CF-Connecting-IP") || "x";
    const rlKey = new Request("https://" + new URL(request.url).hostname + "/__rlw/" + encodeURIComponent(ip));
    if (await caches.default.match(rlKey)) return j({ ok: false, error: "busy" }, 429);
    let f; try { f = await request.formData(); } catch (e) { return j({ ok: false, error: "form" }, 400); }
    const v = (k, n = 120) => String(f.get(k) || "").trim().slice(0, n);
    if (v("bot-field")) return j({ ok: true, id: "HW-" + Date.now() });
    const m = { name: v("name", 80), company: v("company", 100), email: v("email", 120), whatsapp: v("whatsapp", 40), role: v("role", 40), plan: v("plan", 20) };
    if (!m.name || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m.email) || !HDW_ROLES.includes(m.role) || !HDW_PLANS.includes(m.plan)) return j({ ok: false, error: "fields" }, 400);
    let n = 0, cur;
    do { const l = await env.SITE.list({ prefix: "hdw/", cursor: cur }); n += l.keys.length; cur = l.list_complete ? null : l.cursor; } while (cur);
    if (n >= 3000) return j({ ok: false, error: "full" }, 503);
    const id = "HW-" + new Date().toISOString().slice(0, 10).replace(/-/g, "") + "-" + crypto.randomUUID().slice(0, 6).toUpperCase();
    Object.assign(m, { id, received: new Date().toISOString() });
    await env.SITE.put(`hdw/${id}.json`, JSON.stringify(m));
    await caches.default.put(rlKey, new Response("1", { headers: { "Cache-Control": "max-age=60" } }));
    return j({ ok: true, id });
  } catch (e) { return j({ ok: false, error: "later" }, 503); }
}

// ---- Kaydulf Market: talent applications (private under "mka/"; approved profiles are published to "mk/") ----
const MARKET_LIVE = true; 
const SHOWS_PUBLIC = true;   // flip to true once the first shows are confirmed (until then /shows/ is hidden from search engines)
   // flip to true at public launch; until then the market only answers on staging
const CATS = {"artists": ["Singer / Vocalist", "Rapper", "Singer-songwriter", "Band / Group", "DJ", "Instrumentalist", "Session musician", "Backing vocalist", "Choir / Gospel group", "Spoken word artist / Poet", "MC / Hype man", "Comedian"], "music-makers": ["Producer / Beatmaker", "Songwriter / Topliner", "Composer (film, TV, games)", "Arranger", "Vocal producer", "Recording engineer", "Mix engineer", "Mastering engineer", "Sound designer"], "visual-creative": ["Creative director", "Art director", "Photographer", "Music video director", "Cinematographer / DOP", "Video editor", "Graphic designer / Cover artist", "Motion & 3D artist", "Animator", "Stylist", "Make-up & hair artist", "Set designer"], "live-stage": ["Dancer", "Choreographer", "Music director (live band)", "Live sound engineer", "Lighting designer", "Stage / production manager", "Tour / road manager", "Event host / Compère"], "marketing-digital": ["Social media manager", "Content creator / Influencer", "Digital marketer (ads)", "Community manager", "Web & app developer"], "business": ["Artist manager", "Booking agent", "Publicist / PR", "Entertainment lawyer", "Accountant / Business manager", "Music publisher", "Record label", "Distributor"], "a-and-r": ["A&R", "Talent scout", "Music supervisor (sync)", "Playlist curator", "Radio presenter", "Music journalist / Blogger", "Podcaster"], "brands-events": ["Brand / Agency", "Event organiser / Promoter", "Festival", "Venue", "Recording studio (space for hire)", "Equipment hire"]};   // category -> roles (copied from the site; keep in sync)
const ALL_ROLES = Object.values(CATS).flat();
function sniffImg(b) {
  const u = new Uint8Array(b.slice(0, 12)), s = String.fromCharCode(...u);
  if (u[0] === 0xff && u[1] === 0xd8 && u[2] === 0xff) return ["jpg", "image/jpeg"];
  if (s.startsWith("\x89PNG")) return ["png", "image/png"];
  if (s.startsWith("RIFF") && s.slice(8, 12) === "WEBP") return ["webp", "image/webp"];
  return null;
}
async function join(request, env) {
  try { return await joinInner(request, env); }
  catch (e) { return j({ ok: false, error: "later" }, 503); }
}
async function joinInner(request, env) {
  if (request.method !== "POST") return j({ ok: false, error: "method" }, 405);
  if (Number(request.headers.get("Content-Length") || 0) > 4 * 1048576) return j({ ok: false, error: "size" }, 413);
  const ip = request.headers.get("CF-Connecting-IP") || "x";
  const rlKey = new Request("https://" + new URL(request.url).hostname + "/__rlj/" + encodeURIComponent(ip));
  if (await caches.default.match(rlKey)) return j({ ok: false, error: "busy" }, 429);
  let f; try { f = await request.formData(); } catch (e) { return j({ ok: false, error: "form" }, 400); }
  const v = (k, n = 200) => String(f.get(k) || "").trim().slice(0, n);
  if (v("bot-field")) return j({ ok: true, id: "KM-" + Date.now() });
  const link = k => { const x = v(k, 300); return /^https:\/\/[^\s<>"]+\.[^\s<>"]+$/i.test(x) ? x : ""; };
  const cat = v("cat", 40), role0 = v("role", 60), other = v("roleOther", 40);
  const extra = [...new Set(v("extra", 200).split("|").map(x => x.trim()).filter(x => ALL_ROLES.includes(x) && x !== role0))].slice(0, 2);
  const m = { name: v("name", 80), cat, role: role0 === "Other" ? other : role0, roleOther: role0 === "Other", extra, country: v("country", 60), city: v("city", 60), genres: v("genres", 120), bio: v("bio", 700),
    email: v("email", 120), whatsapp: v("whatsapp", 40), feat: link("feat"),
    links: { spotify: link("spotify"), audiomack: link("audiomack"), boomplay: link("boomplay"), youtube: link("youtube"), instagram: link("instagram"), website: link("website") } };
  if (!m.name || !CATS[cat] || !(CATS[cat].includes(role0) || (role0 === "Other" && other.length >= 2)) || !m.country || m.bio.length < 20 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m.email) || v("consent") !== "yes" || v("age") !== "yes") return j({ ok: false, error: "fields" }, 400);
  const photo = f.get("photo");
  if (!photo || typeof photo === "string") return j({ ok: false, error: "photo" }, 400);
  if (photo.size > 3 * 1048576) return j({ ok: false, error: "size" }, 413);
  const buf = await photo.arrayBuffer(), kind = sniffImg(buf);
  if (!kind) return j({ ok: false, error: "type" }, 415);
  let n = 0, cur;
  do { const l = await env.SITE.list({ prefix: "mka/", cursor: cur }); n += l.keys.length; cur = l.list_complete ? null : l.cursor; } while (cur);
  if (n >= 1600) return j({ ok: false, error: "full" }, 503);
  const id = "KM-" + new Date().toISOString().slice(0, 10).replace(/-/g, "") + "-" + crypto.randomUUID().slice(0, 6).toUpperCase();
  Object.assign(m, { id, ext: kind[0], received: new Date().toISOString(), status: "new" });
  await env.SITE.put(`mka/${id}/photo.${kind[0]}`, buf, { metadata: { ct: kind[1] } });
  await env.SITE.put(`mka/${id}/meta.json`, JSON.stringify(m));
  await caches.default.put(rlKey, new Response("1", { headers: { "Cache-Control": "max-age=60" } }));
  return j({ ok: true, id });
}

// Talent to Watch share previews: each /watch/<artist>/ link shows that artist's cover, name and song in WhatsApp, Instagram and X previews.
async function reelFor(env, slug) {
  try { const d = await env.SITE.get("tw/talent.json", { type: "json", cacheTtl: 60 }); return ((d && d.reels) || []).find(r => r.slug === slug) || null; } catch (e) { return null; }
}
function reelPreview(res, r) {
  const u = `https://kaydulfconsults.com/watch/${r.slug}/`, img = "https://kaydulfconsults.com" + r.poster;
  const title = `${r.name}, "${r.song}" | Talent to Watch on Kaydulf`;
  const desc = `Watch ${r.name} perform "${r.song}" on Kaydulf's Talent to Watch, then follow them on Instagram and TikTok.`;
  const set = (attr, v) => ({ element(e) { e.setAttribute(attr, v); } });
  return new HTMLRewriter()
    .on("title", { element(e) { e.setInnerContent(title); } })
    .on('meta[property="og:title"]', set("content", title)).on('meta[name="twitter:title"]', set("content", title))
    .on('meta[name="description"]', set("content", desc)).on('meta[property="og:description"]', set("content", desc)).on('meta[name="twitter:description"]', set("content", desc))
    .on('meta[property="og:image"]', set("content", img)).on('meta[name="twitter:image"]', set("content", img))
    .on('meta[property="og:image:width"]', set("content", "720")).on('meta[property="og:image:height"]', set("content", "1280"))
    .on('meta[property="og:url"]', set("content", u)).on('link[rel="canonical"]', set("href", u))
    .transform(res);
}

const MANIFEST = {"/lockup.png":["f/ddcf68fe2c460b6cfd536a03147acfbc6d6f7c11","image/png"],"/favicon.png":["f/a26ab979a59bb6d5cb711386a14bf90038d0e777","image/png"],"/404.html":["f/e7ff13c949654ad118815779d609a073cca0e42c","text/html; charset=utf-8"],"/index.html":["f/4d60494d4d765058a15e29ef86be0749f7cab9c1","text/html; charset=utf-8"],"/sitemap.xml":["f/337b5457dec2fedad9955ef7334e6af35381fc6f","application/xml; charset=utf-8"],"/wordmark.png":["f/df7bb821a53afbfd2234733a81906afa4342c326","image/png"],"/wordmark-white.png":["f/501b978e14ce3256f3bd65aef144817cc5512c85","image/png"],"/mark-white.png":["f/b3f9998d9342c18bde60819043e683741772dd15","image/png"],"/apple-touch-icon.png":["f/37fc722b842740e58a5dd67047080313478d6007","image/png"],"/robots.txt":["f/8350033b98aef4f32e50662d435f284f21639983","text/plain; charset=utf-8"],"/share.jpg":["f/d7a420cb3ea49c2cefa9e3d61864382e5adfe3d5","image/jpeg"],"/mark.png":["f/718e2097822bd65c39c7a06c108e2b70b574d5d3","image/png"],"/watch/index.html":["f/150250c9ddfef816c34edb142090c3762150f2bf","text/html; charset=utf-8"],"/watch/submit/index.html":["f/070f6975deeb453097744513594a0455268c1a5d","text/html; charset=utf-8"],"/book/index.html":["f/41c3011510d0f49a797cb6d12d76dd96c65abb09","text/html; charset=utf-8"],"/services/index.html":["f/4686b4ef4f55e9958e69f65c4351e15527e693f0","text/html; charset=utf-8"],"/services/artist-development/index.html":["f/fa506d005d06d373b7e97a129611fc319e37abb6","text/html; charset=utf-8"],"/services/label-catalog/index.html":["f/c852761f5977c9cc68bc1c9b1beb83fab868abd6","text/html; charset=utf-8"],"/services/career-growth/index.html":["f/e4fd817420adf0f63e68c11e418524d95180045e","text/html; charset=utf-8"],"/services/publishing-rights/index.html":["f/3c0f3fc3c88b86d4e649492f835a71210672165c","text/html; charset=utf-8"],"/services/talent-management/index.html":["f/0bd2e0bb377184b8e8d986e75b361e23e6d7fe13","text/html; charset=utf-8"],"/services/brand-partnerships/index.html":["f/e9b9ddc1fc41aad09a2be7cba689858de8527337","text/html; charset=utf-8"],"/services/career-compliance/index.html":["f/f5e18d4dab4ebe429d0e9e4de2ca0479596c3cb1","text/html; charset=utf-8"],"/services/business-structuring/index.html":["f/7c88dd53a7f0f956f313ecd7f3f88b4bb0cbaddd","text/html; charset=utf-8"],"/services/emerging-talent/index.html":["f/dfbe17f179d27da355ba84e862c67dd94c63abc2","text/html; charset=utf-8"],"/services/press-pr/index.html":["f/89ea6656b44696c1a7e4ec07a78cd2549dcc96ed","text/html; charset=utf-8"],"/services/ar-production/index.html":["f/e9be037fb278082df70095b3d13f085dc0e8b7cb","text/html; charset=utf-8"],"/services/brand-positioning/index.html":["f/864061bc831ad29b52b65232d37a7585d270367d","text/html; charset=utf-8"],"/services/sync-playlisting/index.html":["f/864ed2fcc7ad674f0327bb97e842324a16cf3fb6","text/html; charset=utf-8"],"/services/touring-rollout/index.html":["f/9a5bd67f7cbc64736af0108867627cb931822107","text/html; charset=utf-8"],"/shows/index.html":["f/0b94db00a43cbddd90177a4393395d361a876c79","text/html; charset=utf-8"],"/shows/abuja/index.html":["f/dd5f67f5d6d289017f37efb713c694bf7a2a978a","text/html; charset=utf-8"],"/shows/london/index.html":["f/d1bbe00ae1e498d209517be1ad3369b017930f0f","text/html; charset=utf-8"],"/shows/paris/index.html":["f/2e9334b4ddbf77a2c2629387db6969ed1a70a189","text/html; charset=utf-8"],"/shows/lagos/index.html":["f/a25ede248433d3069f98982f8bbd21484e619f1a","text/html; charset=utf-8"],"/submit-music/index.html":["f/eb723e043d6ba973c1ad1329f7e712054312bef0","text/html; charset=utf-8"],"/media/talent-portrait.jpg":["f/a9e741f18cde6674aa1b31e6e905ed09f23df56f","image/jpeg"],"/media/hero-640.webm":["f/b47ff86723042108022ce2cfb4edb81bbe0c5f0e","video/webm"],"/media/studio-console.jpg":["f/903962ba6c612bc688dbfb0ebf221bb1ff238e39","image/jpeg"],"/media/artist-dark.jpg":["f/024cef7a241238d95b159669172c0b03d9e5c5db","image/jpeg"],"/media/culture-1280.mp4":["f/7710d03d6114d3d09bc384b5092dd7df549504ee","video/mp4"],"/media/street-duo.jpg":["f/c0bbd8507dd0bc13da02911196802bda5660dbcb","image/jpeg"],"/media/dance-drums.jpg":["f/8b9c3c536ccf33e0a3e4ec9615d919dbdf01fc20","image/jpeg"],"/media/editorial-profile.jpg":["f/9a9c2c7a328cdf4c15c3038849ccc6a89183e173","image/jpeg"],"/media/singer-red.jpg":["f/dd75e641d6cb8c2ae02b1ee149d3b0ef1bdb3d47","image/jpeg"],"/media/culture-poster.jpg":["f/685e74b137a4c5bda7beee670238670ffe398b20","image/jpeg"],"/media/portrait-bw.jpg":["f/2c5deffb72ae360b87d30b766eee4a57e4aa370f","image/jpeg"],"/media/headphones-style.jpg":["f/5ec2f4a685464a3af78d00c81d5b2a0e0a854ebd","image/jpeg"],"/media/city-abuja.jpg":["f/c89caf34095961f886dfa3b654badf00f083d63b","image/jpeg"],"/media/digital-artist.jpg":["f/833a343c1b9736b219623001c4f8b229aba676f4","image/jpeg"],"/media/singer-mic.jpg":["f/8263dc431ff7adc057d5da611aaba76832ede590","image/jpeg"],"/media/drummer-street.jpg":["f/fa67a839171b38e4f69b787fbff40acd2b92cdc3","image/jpeg"],"/media/club-crowd.jpg":["f/b0f951f12a3531f1e5196f8c76c3320069fe5a26","image/jpeg"],"/media/headphones-bw.jpg":["f/72a72d652335aa8fbfb01f017f846c64af952ae6","image/jpeg"],"/media/singer-studio.jpg":["f/78a3922a2314201aae8542c7b4d0fa6620266897","image/jpeg"],"/media/festival-640.webm":["f/b04b7470584c6f2e7faff214fc956502a996f0f1","video/webm"],"/media/dj-booth.jpg":["f/eacf2d9f0929c72463cda9430eac076a929afe60","image/jpeg"],"/media/city-london.jpg":["f/28e36db932f9f4cf0acbff3cdb7c2537c050bc2e","image/jpeg"],"/media/hero-1280.mp4":["f/7cbade7ccdb7f87a3d733027f86939c3db85644d","video/mp4"],"/media/city-paris.jpg":["f/4e81ee1b974fdc6574a90e9b5a18b589d55ebee4","image/jpeg"],"/media/consult-studio.jpg":["f/ac08e7d42c6fafb182f2da3f1123473d4be23cde","image/jpeg"],"/media/city-lagos.jpg":["f/12aa1739864cb01b29bf55aeedc84da3da8ace46","image/jpeg"],"/media/singers-duo.jpg":["f/cb00224427c14e00a55dca4289293c29b9cbb749","image/jpeg"],"/media/festival-1280.webm":["f/9b2fef90c7405e8d41feb1ab78f0f58db56869a3","video/webm"],"/media/streetwear.jpg":["f/370c5895a635d9ef9b46c66bbbcb819057c9dcde","image/jpeg"],"/media/hero-1280.webm":["f/d363b6f3dc252d7b8336f3b7b43b32451df5ffdd","video/webm"],"/media/hero-640.mp4":["f/8f2f0a6505c174ad874dc0c7b6b3ccbadfbf0f54","video/mp4"],"/media/drummers-nigeria.jpg":["f/e64de1bacf71539714c5910d602607cc2204e295","image/jpeg"],"/media/culture-1280.webm":["f/2298a58d996c9a768ec505e05bd43d5b7c1dfe54","video/webm"],"/media/festival-1280.mp4":["f/3fc2011ccc94a99e3e71312de21ecc72df42c4d6","video/mp4"],"/media/business-street.jpg":["f/2b9a9d844b353681ae914487bc45fa1203dd1bad","image/jpeg"],"/media/festival-stage.jpg":["f/59485fadebe0a31e338ea5790ed682fc67bab5ff","image/jpeg"],"/media/festival-poster.jpg":["f/bfef4ffb518bfccefc4080fd1ecda4f19b3c9932","image/jpeg"],"/media/concert-lasers.jpg":["f/fe83d69e28db57e19bf4b3dabc5bad5513933ef2","image/jpeg"],"/media/drummer-stage.jpg":["f/086815b135b4bd8a0c50c4a6bab74cb748a234d1","image/jpeg"],"/media/hero-poster.jpg":["f/9be8a47883577968a18f4e3f4374502973e77e79","image/jpeg"],"/media/festival-640.mp4":["f/908a18e9adfc4fc6c7c9224589c42f63bf662dd7","video/mp4"],"/media/singer-club.jpg":["f/e635c63054d1b6b8acf54d3530c9720c2385f05a","image/jpeg"],"/media/festival-hands.jpg":["f/546e17889eb3451336e2fe0877b8292fe1a4b6c0","image/jpeg"],"/media/howto/book.mp4":["f/c8d7c600a77082271e539323ae64a58dd478e99a","video/mp4"],"/media/howto/submit.webm":["f/0a589ef4c72b9368f01251cbf9352b99eda588da","video/webm"],"/media/howto/shows.webm":["f/d26ab29bd5298405d857748d6eb51aeb8cd3ec0c","video/webm"],"/media/howto/shows-poster.jpg":["f/371e9d09e13e41698039045d6de6d55e51faaf8f","image/jpeg"],"/media/howto/submit.mp4":["f/ffed813c5496f3ea3a17d0302d63f5b2c199d317","video/mp4"],"/media/howto/book-poster.jpg":["f/a432ad5ad4d95348332e1af6505d5cf2cad67816","image/jpeg"],"/media/howto/submit-poster.jpg":["f/13e4ee2691c5940782aee8b8c344b7ea5e8bb327","image/jpeg"],"/media/howto/book.webm":["f/1802d1e5d24f937d4bb900905c35cb4963ce727e","video/webm"],"/media/howto/shows.mp4":["f/17482d1bf353dcbff36aced52319465772cfd060","video/mp4"],"/media/music/money.mp3":["f/ee48e1bdaddce1eb05efc092f6f112db2ef3a6d4","audio/mpeg"],"/media/fonts/instrument-sans-latin-ext-standard-normal.woff2":["f/f21fc6486d81d72d2f8c389ac41befccf199b9c0","font/woff2"],"/media/fonts/bricolage-grotesque-latin-ext-standard-normal.woff2":["f/e1a04c169c022f63ad24fc1b6fbd932dee1ded62","font/woff2"],"/media/fonts/jetbrains-mono-vietnamese-400-normal.woff2":["f/efc9e0df126ca6dd1c37a022bfe1d664d23b3fca","font/woff2"],"/media/fonts/archivo-latin-standard-normal.woff2":["f/e3a28eade21a900c7155a247757f4b2834c07bb7","font/woff2"],"/media/fonts/jetbrains-mono-latin-ext-400-normal.woff2":["f/505dfba8ecbe77e82765f36d317ed7ef4ac42719","font/woff2"],"/media/fonts/instrument-serif-latin-ext-400-normal.woff2":["f/290e6267dd833bf5f899eba4c29ad0a9b09dbe53","font/woff2"],"/media/fonts/unbounded-latin-ext-800-normal.woff2":["f/c623718098663cd545bfd3329f30d79bff46c076","font/woff2"],"/media/fonts/instrument-serif-latin-400-normal.woff2":["f/5eb09b5ac0e28b67c2f041c8ba6d244604ca0c09","font/woff2"],"/media/fonts/jetbrains-mono-latin-400-normal.woff2":["f/14425ba9c695763c1547f48a206b7aa60350a33a","font/woff2"],"/media/fonts/jetbrains-mono-latin-500-normal.woff2":["f/cb182feeed4d798ff6961d3c79f7026279448fca","font/woff2"],"/media/fonts/bricolage-grotesque-latin-standard-normal.woff2":["f/a756882d8a7802ebd4663b4544a62ebedafc7227","font/woff2"],"/media/fonts/instrument-sans-latin-standard-normal.woff2":["f/8b74e9bc6e415d564a5ffd32125c92ffd50b1635","font/woff2"],"/media/fonts/instrument-serif-latin-400-italic.woff2":["f/5a51946dfffa82972bc98745359c46761515641f","font/woff2"],"/media/fonts/bricolage-grotesque-vietnamese-standard-normal.woff2":["f/ee5fe4a5cec44fe749450889c91b3bccdb0254f9","font/woff2"],"/media/fonts/unbounded-latin-ext-700-normal.woff2":["f/886ac002ab58cad1db918be20757a20c2a2abae4","font/woff2"],"/media/fonts/archivo-latin-ext-standard-normal.woff2":["f/5717f37059660ca5c899bad6c48ee22c3ac55cb3","font/woff2"],"/media/fonts/unbounded-vietnamese-800-normal.woff2":["f/f581d893c27caaca1d37abf029678cddbe1e88fa","font/woff2"],"/media/fonts/instrument-serif-latin-ext-400-italic.woff2":["f/d0014821252a8a770bf7551641572f239a8ede83","font/woff2"],"/media/fonts/unbounded-latin-800-normal.woff2":["f/fe6d4ea7ed9647abf1e100a703786338d7898d56","font/woff2"],"/media/fonts/unbounded-latin-700-normal.woff2":["f/477fa23002517a32f232316d859e7b672a044f20","font/woff2"],"/media/fonts/jetbrains-mono-vietnamese-500-normal.woff2":["f/bb7b98e92899b511e8f3e99c924142f4421896b2","font/woff2"],"/media/fonts/archivo-vietnamese-standard-normal.woff2":["f/332e6f66de84927cdffc60894e4e186ced783f5c","font/woff2"],"/media/fonts/unbounded-vietnamese-700-normal.woff2":["f/555c025f3b62c971a296cc9c0081062333259315","font/woff2"],"/media/fonts/jetbrains-mono-latin-ext-500-normal.woff2":["f/879df9319f1cbf633bee1dd489e376a9e1e8c458","font/woff2"],"/contact/index.html":["f/072be1fdd82e7d5d883eedffa62c62158ee9397d","text/html; charset=utf-8"],"/terms/index.html":["f/2237bba47929a353d18aa4d67904fc3c281f11be","text/html; charset=utf-8"],"/privacy/index.html":["f/74b1566d5502ded707701d3fddb657eb192438ec","text/html; charset=utf-8"],"/about/index.html":["f/213aea25b6e6ea8e6140eca2887b7e5cf4db5ece","text/html; charset=utf-8"],"/faq/index.html":["f/a172d54e14a6a27007de1d8f286fd532e7879d83","text/html; charset=utf-8"],"/insights/index.html":["f/cc92f50c685f0a9300e76d38809159c61d82adf7","text/html; charset=utf-8"],"/insights/spotify-editorial-playlist-pitch/index.html":["f/eee900ae5b9167baf13bc3ea3e8a74f232bf5116","text/html; charset=utf-8"],"/insights/sync-basics/index.html":["f/073ba45257e358bafaafcc0970fd3a911a17ebd1","text/html; charset=utf-8"],"/insights/release-rollout-checklist/index.html":["f/b4cdf372f0d2ebc09cdaf7b733f1c2331d957055","text/html; charset=utf-8"],"/insights/splits-masters-publishing/index.html":["f/e149aa267f96e623f6669706a9315cb6fcedfdb0","text/html; charset=utf-8"],"/insights/promote-music-independent-artist/index.html":["f/dda891644aee4101f7e6a89feabe5b3fec004994","text/html; charset=utf-8"],"/insights/single-rollout/index.html":["f/475271aada64386ee9c0377aab2fd52e69995c4e","text/html; charset=utf-8"],"/insights/touring-abroad/index.html":["f/2fe36d53438d4165f45ce6ad135c52637c04be72","text/html; charset=utf-8"],"/market/index.html":["f/8b2d18ad36f8656ef656d155b1e74de7e1881333","text/html; charset=utf-8"],"/market/marketing-digital/index.html":["f/3802d8ae774d5c69773af2868ef6bc753775c333","text/html; charset=utf-8"],"/market/brands-events/index.html":["f/7574c467aa6f2684d5fc7666e8b0485e7f889b15","text/html; charset=utf-8"],"/market/business/index.html":["f/db5647c011190f0f2018c73ee0a5257d3ff30288","text/html; charset=utf-8"],"/market/artists/index.html":["f/68a917b6f146911ad5046742acd3450ba766bd45","text/html; charset=utf-8"],"/market/music-makers/index.html":["f/d7cbc14463486c82f6e7ffac5adbfcbd5f1ef399","text/html; charset=utf-8"],"/market/visual-creative/index.html":["f/8dda00dc1ce0cdef24a35d709cef869d28ab2bff","text/html; charset=utf-8"],"/market/a-and-r/index.html":["f/5793df5787c75207e73e2a0b6f7125f6e8c913ec","text/html; charset=utf-8"],"/market/live-stage/index.html":["f/719dca0663d537e88f6a647120218211f1062d2e","text/html; charset=utf-8"],"/market/join/index.html":["f/d1dcb53ae9f91015d8679733b6c1b5d64074e11c","text/html; charset=utf-8"]};
const INLINE_FEATURED = null;  // used when set; lets featured songs change without storage writes  // path -> [content key, content type]; written by publish.py
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.hostname === "www.kaydulfconsults.com") { url.hostname = "kaydulfconsults.com"; return Response.redirect(url.toString(), 301); }
    const staging = url.hostname.startsWith("staging.");
    const hideShows = !SHOWS_PUBLIC && url.pathname.startsWith("/shows/");
    const out = r => { if (!staging && !hideShows) return r; const h = new Headers(r.headers); h.set("X-Robots-Tag", "noindex, nofollow"); return new Response(r.body, { status: r.status, headers: h }); };
    const market = staging || MARKET_LIVE;
    if (url.pathname === "/api/submit") return out(await submit(request, env));
    if (url.pathname === "/api/feature") return out(await feature(request, env));
    if (url.pathname === "/api/waitlist") return out(await waitlist(request, env));
    if (url.pathname === "/api/join") return out(market ? await join(request, env) : new Response("Not found", { status: 404 }));
    if (request.method !== "GET" && request.method !== "HEAD") return new Response("Method not allowed", { status: 405, headers: { Allow: "GET, HEAD" } });

    let path; try { path = decodeURIComponent(url.pathname); } catch (e) { return new Response("Bad request", { status: 400 }); }
    if (path.includes("..")) return new Response("Bad request", { status: 400 });
    // Bots probing for WordPress/PHP/config files: this site has none, so answer at once without any storage or cache work.
    if (/(^|\/)(wp-(admin|includes|content|json)|xmlrpc\.php|wlwmanifest\.xml|phpmyadmin|cgi-bin)(\/|$)|\.(php\d?|aspx?|jsp|cgi|env|sql|bak)$|(^|\/)\.(env|git|aws|ssh)(\/|$)/i.test(path))
      return out(new Response("Not found", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=86400", ...SEC } }));
    if (path === "/radio/featured.json" && INLINE_FEATURED) return out(new Response(JSON.stringify(INLINE_FEATURED), { headers: { "Content-Type": "application/json", "Cache-Control": "public, max-age=60", ...SEC } }));
    const isRadio = path.startsWith("/radio/") || path.startsWith("/booking/") || (market && path.startsWith("/mk/")) || path.startsWith("/sh/") || path.startsWith("/tw/");
    let key, mct;
    if (isRadio) key = path.slice(1);
    else { const m = MANIFEST[path.endsWith("/") ? path + "index.html" : path]; if (m) { key = m[0]; mct = m[1]; } }
    if (!key && /^\/watch\/[a-z0-9-]+\/?$/.test(path) && MANIFEST["/watch/index.html"]) { key = MANIFEST["/watch/index.html"][0]; mct = MANIFEST["/watch/index.html"][1]; }  // one reel per artist, drawn by the site's app
    if (!key && market && /^\/market\/[a-z0-9-]+\/?$/.test(path) && MANIFEST["/market/index.html"]) { key = MANIFEST["/market/index.html"][0]; mct = MANIFEST["/market/index.html"][1]; }  // talent profiles are drawn by the site's app

    // Serve from the edge cache when possible (cuts storage reads); Range requests are sliced from the full cached body.
    const cache = caches.default;
    const cacheKey = new Request(`https://${url.hostname}/__c/${key}`);
    let res = key ? await cache.match(cacheKey) : null;   // no file for this address: skip the cache check (it was being logged as /__c/undefined)
    if (!res) {
      if (!key && !isRadio && MANIFEST[path + "/index.html"]) { url.pathname = path + "/"; return Response.redirect(url.toString(), 301); }  // "/about" -> "/about/"
      let obj = key ? await env.SITE.getWithMetadata(key, { type: "arrayBuffer", cacheTtl: isRadio ? 60 : 86400 }) : { value: null };
      if (!obj.value) {
        const nf = MANIFEST["/404.html"] ? await env.SITE.get(MANIFEST["/404.html"][0], { cacheTtl: 86400 }) : null;
        return out(new Response(nf || "Not found", { status: 404, headers: { "Content-Type": TYPES.html, ...SEC } }));
      }
      const ct = mct || (obj.metadata && obj.metadata.ct) || typeOf(key);
      const long = /^(image|video|audio|font)\//.test(ct) && (!isRadio || /^\/tw\/[vp]\//.test(path));   // reel files have a content hash in their name
      res = new Response(obj.value, { headers: { "Content-Type": ct, "Cache-Control": long ? "public, max-age=2592000" : isRadio ? "public, max-age=300" : "public, max-age=0, must-revalidate", "Accept-Ranges": "bytes", ...SEC } });
      ctx.waitUntil(cache.put(cacheKey, res.clone()));
    }

    const wm = path.match(/^\/watch\/([a-z0-9-]+)\/?$/);
    if (wm && wm[1] !== "submit") { const r = await reelFor(env, wm[1]); if (r) { const h = new Headers(res.headers); h.set("Cache-Control", "public, max-age=0, must-revalidate"); res = reelPreview(new Response(res.body, { status: res.status, headers: h }), r); } }
    const range = request.headers.get("Range");
    if (range && /^bytes=\d*-\d*$/.test(range)) {
      const buf = await res.arrayBuffer(), size = buf.byteLength;
      let [s, e] = range.slice(6).split("-");
      let start = s === "" ? Math.max(0, size - Number(e)) : Number(s);
      let end = s === "" || e === "" ? size - 1 : Math.min(Number(e), size - 1);
      if (start > end || start >= size) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
      const h = new Headers(res.headers); h.set("Content-Range", `bytes ${start}-${end}/${size}`); h.set("Content-Length", String(end - start + 1));
      return out(new Response(request.method === "HEAD" ? null : buf.slice(start, end + 1), { status: 206, headers: h }));
    }
    if (request.method === "HEAD") return out(new Response(null, { status: res.status, headers: res.headers }));
    return out(res);
  }
};
