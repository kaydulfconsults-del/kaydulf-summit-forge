
(() => {
const EMAIL = "hello@kaydulfconsults.com";
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* ---------- content ---------- */
const SIDES = [
 {id:"a", name:"Side A", title:"The artist", blurb:"Who you are, how you sound and where you're going."},
 {id:"b", name:"Side B", title:"The business", blurb:"Ownership, structure and paperwork, done properly."},
 {id:"c", name:"Side C", title:"The reach", blurb:"Getting the music into the right rooms and markets."}
];
const SERVICES = [
 {slug:"artist-development", side:"a", title:"Artist Development", line:"Identity, sound, performance and posture. The long work of becoming an artist.",
  what:"We work on who you are as an artist before we work on how you're sold. That means sound direction, live show, visual identity and how you talk about your music, built together over months rather than in a single workshop.",
  get:["Artist audit across music, visuals, live and online presence","Sound and repertoire direction with your producers","Live performance and stage plan","A 12-month development roadmap with checkpoints"],
  for:"Emerging and mid-career artists preparing a debut project or a reset.", time:"3–6 months, then ongoing"},
 {slug:"talent-management", side:"a", title:"Talent Management", line:"Day-to-day representation for artists, producers, songwriters and creative founders.",
  what:"We act as your manager. We run the calendar, negotiate offers, coordinate your team and keep the long-term plan in view when short-term decisions come up.",
  get:["Offer review and negotiation","Team coordination across label, agent, publisher and PR","Calendar, budgets and release scheduling","Monthly reporting and quarterly strategy reviews"],
  for:"Artists and producers with momentum who need full-time representation.", time:"Ongoing retainer"},
 {slug:"ar-production", side:"a", title:"A&R & Production Direction", line:"Curating producers, sessions and bodies of work that travel beyond the continent.",
  what:"We help shape the record: which songs make the cut, which producers and writers fit, and how a project holds together from the first track to the last.",
  get:["Song selection and project sequencing","Producer, writer and feature matchmaking","Session planning in Paris, Lagos or remote","Mix and master reference checks"],
  for:"Artists in pre-production for a single, EP or album.", time:"6–16 weeks per project"},
 {slug:"brand-positioning", side:"a", title:"Brand Positioning", line:"A premium artist identity and narrative rooted in African heritage.",
  what:"We define the story you tell and the image that carries it, so press, brands and audiences describe you the way you would.",
  get:["Positioning statement and artist narrative","Visual identity direction and moodboards","Bio, one-sheet and press kit","Social content pillars and tone of voice"],
  for:"Artists and labels whose image hasn't caught up with their music.", time:"4–8 weeks"},
 {slug:"career-growth", side:"a", title:"Career Growth Strategy", line:"A multi-year plan that compounds influence, catalog and income.",
  what:"We map where your career should be in three years and work backwards: releases, markets, revenue streams and the team you'll need at each stage.",
  get:["Three-year career map with yearly targets","Revenue mix review across streaming, live, publishing and brands","Market priority plan","Quarterly progress reviews"],
  for:"Established artists and producers planning their next stage.", time:"6 weeks to plan, then quarterly"},
 {slug:"emerging-talent", side:"a", title:"Emerging Talent Discovery", line:"Scouting and incubating the next generation of African voices.",
  what:"We scout new artists and producers and give the most promising a structured first year: development, first releases and introductions to the right partners.",
  get:["Open submission review","Incubation for selected talent","First-release plan","Introductions to labels, publishers and live partners"],
  for:"New artists with original music and a clear point of view.", time:"12-month incubation"},
 {slug:"label-catalog", side:"b", title:"Label & Catalog Strategy", line:"Imprint structure, release calendars and catalog building made for longevity.",
  what:"We help independent labels decide what to release, when and how, and make sure every release adds lasting value to the catalog.",
  get:["Label structure and deal-term review","Annual release calendar","Catalog audit covering metadata, ownership and performance","Distribution and partner selection"],
  for:"Independent labels and artist-owned imprints.", time:"6–10 weeks, then quarterly"},
 {slug:"publishing-rights", side:"b", title:"Publishing & Rights", line:"Splits, registrations, masters and trademarks protected end to end.",
  what:"We make sure every song and recording you own is documented, registered and collecting. Most lost income starts with a missing split sheet or a wrong registration.",
  get:["Signed split sheets for every release","Work and recording registrations (ISWC, ISRC)","Collecting society memberships, such as SACEM in France","Trademark search and filing coordination"],
  for:"Writers, producers and labels with releases out or on the way.", time:"4–8 weeks, then per release"},
 {slug:"business-structuring", side:"b", title:"Creative Business Structuring", line:"Entities, contracts and governance built for music careers.",
  what:"We set up the business behind the artist: the right company structure, clean contracts and simple governance, so money and decisions flow the way they should.",
  get:["Entity structure recommendation, with your accountant","Contract templates for producers, features and management","Revenue split and payment flows","Coordination with lawyers in each market"],
  for:"Artists, producers and founders earning in more than one country.", time:"4–8 weeks"},
 {slug:"career-compliance", side:"b", title:"Career Compliance", line:"Visas, royalty collection, neighbouring rights and clean paperwork across borders.",
  what:"We keep the paperwork in order: visas for touring, neighbouring-rights claims, tax forms for foreign income and the documents partners ask for.",
  get:["Visa and work-permit planning for tours","Neighbouring-rights registrations","Withholding-tax and foreign-income paperwork, with your accountant","Contract and document archive"],
  for:"Artists who perform and earn outside their home country.", time:"Ongoing"},
 {slug:"press-pr", side:"c", title:"Press & Public Relations", line:"Earned media and tastemaker placements across Europe, Africa and the diaspora.",
  what:"We plan and run press campaigns around releases and milestones, pitching journalists, radio, podcasts and tastemakers who match your sound.",
  get:["Campaign plan and press release","Media list across Europe, Africa and the diaspora","Interview preparation","Coverage report"],
  for:"Artists and labels with a release or milestone to announce.", time:"6–10 weeks per campaign"},
 {slug:"sync-playlisting", side:"c", title:"Sync, Editorial & Playlisting", line:"Pitching to streaming editors, music supervisors and brands.",
  what:"We pitch your music where it gets heard: streaming editorial teams, independent curators, and music supervisors for film, TV, ads and games.",
  get:["Streaming editorial pitches ahead of release","Curator and DJ servicing","Sync-ready catalog: instrumentals, stems, metadata","Pitches to music supervisors and agencies"],
  for:"Artists and labels with finished, cleared music.", time:"From 6 weeks before release"},
 {slug:"touring-rollout", side:"c", title:"Touring & Global Rollout", line:"Routing, partners and rollout strategy from Africa to Europe and the Americas.",
  what:"We plan how your music and your live show move between markets: which cities first, which promoters and agents, and how releases and dates support each other.",
  get:["Market sequencing plan","Agent and promoter introductions","Tour routing and budget review","Release and tour timeline, aligned"],
  for:"Artists ready to play outside their home market.", time:"3–6 months before dates"},
 {slug:"brand-partnerships", side:"c", title:"Cultural Brand Partnerships", line:"Aligning artists and labels with brands that respect the culture.",
  what:"We find brand partners that fit your story, negotiate fair terms and protect your image in every campaign.",
  get:["Brand-fit shortlist","Partnership proposals and decks","Fee and usage-rights negotiation","Campaign approvals and delivery"],
  for:"Artists with a clear identity and an engaged audience.", time:"4–12 weeks per partnership"}
];
SERVICES.forEach((s,i) => s.no = "KDF-" + String(i+1).padStart(2,"0"));

const STATS = [["10+","Fast-rising artists supported"],["30+","Release campaigns rolled out"],["10+","Countries reached, including France, the US, the UK, Ghana and Kenya"],["1 day","To reply to every enquiry"]];
const TEAM = [{name:"Samuel Janda", initials:"SJ", role:"Media Strategist", country:"Nigeria", bio:"Samuel is a professional media analyst and growth strategist. He has grown several media pages to millions of engagements, and leads how our clients build and grow their audiences online."},
 {name:"Solomon Kingsley", initials:"SK", role:"Business Developer & Talent Manager", country:"France", bio:"Solomon brings years of hands-on talent management, having planned and delivered release rollouts from first single to full campaign. He currently manages a roster of DJs, music artists and digital artists across Nigeria and the diaspora, and leads business development and artist partnerships at Kaydulf."},
 {name:"Samuel Asaju", initials:"SA", role:"Creative Director", country:"France", bio:"Samuel is a renowned fashion designer and creative director. His work has built a strong audience and brand partnerships with names including Visa and JFK Airport, and he has worked with international stars such as Rema and Burna Boy. At Kaydulf he leads creative direction, shaping how the artists we work with look, present themselves and partner with brands."},
 {name:"Olivier Kilanga", initials:"OK", role:"Lead Photographer", country:"France", bio:"Olivier is a Paris-based photographer who uses his lens to tell visual stories. He shoots and directs imagery for the artists and labels we work with, from press portraits and cover art to campaign and behind-the-scenes content, so every release has a visual identity to match its sound."},
 {name:"Uzochukwu Angela", initials:"UA", role:"PR & Talent Discovery", country:"Nigeria", bio:"Uzo has worked across the music industry, from on-air personality to talent manager, and has managed artists including Skales and Shoday. That range brings a sharp ear for new talent and a deep understanding of how careers are built. At Kaydulf, Uzo leads PR and talent discovery, working hands-on to find the next voices and get them heard."},
 {name:"Fisayo", initials:"F", role:"Head of Legal", country:"Nigeria", bio:"Fisayo leads everything legal at Kaydulf, from drafting, reviewing and signing artist, label and partnership contracts to the legal analysis and framework behind every deal and business decision. The aim is simple: every agreement protects the artist and holds up in every market they work in."},
 {name:"David Ngamau", initials:"DN", role:"A&R (East Africa)", country:"Kenya", bio:"Based in Nairobi, David leads A&R for East Africa, scouting artists and connecting Kaydulf clients with the region's venues, promoters and creative scene. That presence on the ground opens doors to shows, collaborations and new talent across Kenya and the wider region."}];
const FLAGS = {Nigeria:["#008751","#FFFFFF","#008751"], France:["#0055A4","#FFFFFF","#EF4135"],
  Kenya:'<rect width="3" height="2" fill="#FFFFFF"/><rect width="3" height=".6" fill="#000000"/><rect y=".68" width="3" height=".64" fill="#BB0000"/><rect y="1.4" width="3" height=".6" fill="#006600"/><ellipse cx="1.5" cy="1" rx=".27" ry=".56" fill="#000000"/><ellipse cx="1.5" cy="1" rx=".13" ry=".5" fill="#BB0000"/><ellipse cx="1.5" cy="1" rx=".04" ry=".22" fill="#FFFFFF"/>'};
const flag = c => FLAGS[c] ? `<svg class="flag" viewBox="0 0 3 2" role="img" aria-label="${c}">${typeof FLAGS[c] === "string" ? FLAGS[c] : FLAGS[c].map((col,i)=>`<rect x="${i}" width="1" height="2" fill="${col}"/>`).join("")}</svg>` : "";
const IG = "https://www.instagram.com/kaydulfconsults/";

const STEPS = [
 ["Listen","We audit the music, the team, the numbers and the paperwork, and agree on what success looks like."],
 ["Plan","A written roadmap with milestones, owners and dates. You know what happens next and who does it."],
 ["Release","We run the work: sessions, registrations, pitches, campaigns and dates, to a senior standard."],
 ["Compound","We measure, review each quarter and build the next layer of audience, catalog and income."]
];

const NOTES_ALL = [
{slug:"promote-music-independent-artist", on:"2026-12-02", tag:"Marketing", rt:"7 min read", title:"How to promote your music as an independent African artist in 2027",
  body:`<p>Promoting music without a label is not about doing everything. It is about doing a few things well, in the right order, and repeating them for every release. This is the plan we use with independent artists, broken into steps you can start this week.</p>
<h2>1. Get your foundations right before you spend anything</h2>
<p>Every campaign sends people somewhere. Make sure that place is ready.</p>
<ul><li><strong>Streaming profiles:</strong> claim Spotify for Artists, Apple Music for Artists, Audiomack and Boomplay. Add a current photo, a short bio and links to your socials.</li><li><strong>One link for everything:</strong> use a smart link or link-in-bio page that sends fans to every platform.</li><li><strong>Consistent name and spelling:</strong> the same artist name and photo everywhere, so fans and algorithms can find you.</li><li><strong>An email or WhatsApp list:</strong> social platforms change; a list of real fans you can message directly is yours.</li></ul>
<h2>2. Know exactly who you are making noise for</h2>
<p>"Everyone" is not an audience. Write down three things: the artists your fans already listen to, the cities where your streams come from, and the platforms those listeners use most. Your streaming dashboards show the second; your comments and DMs show the first and third. Every decision below gets easier once this is clear.</p>
<h2>3. Plan releases, not random drops</h2>
<p>A song released without a plan disappears in a week. Decide the release date at least six weeks ahead so you have time to deliver to your distributor, pitch to playlists, prepare content and book press. Releasing a song every six to eight weeks keeps you visible without burning out your audience.</p>
<h2>4. Make content before release day</h2>
<p>Short video is still the strongest discovery tool for new music. Before the song comes out, prepare at least ten short clips: a hook performance, a behind-the-scenes studio moment, a lyric clip, a dance or trend idea, and a story about why you made the song. Post them in the weeks around release, not all on one day.</p>
<h2>5. Pitch to playlists, DJs and press</h2>
<ul><li><strong>Editorial playlists:</strong> pitch the unreleased song through Spotify for Artists at least seven days before release.</li><li><strong>Independent curators and DJs:</strong> send a short, personal message with a private link, not a mass email.</li><li><strong>Blogs and radio:</strong> a one-page press kit with your story, photo and links makes it easy for media to say yes.</li></ul>
<h2>6. Collaborate to borrow new audiences</h2>
<p>Features, remixes, live sessions and joint content with artists who share your sound put you in front of fans who already like your type of music. Choose collaborators whose audience is slightly bigger than yours or in a market you want to reach.</p>
<h2>7. Measure, then double down</h2>
<p>After each release, look at what actually worked: which videos brought listeners, which cities grew, which playlists added you. Do more of that next time and drop what did not move the numbers.</p>
<div class="callout">Want a plan built around your music? <a href="#book">Book a free 30-minute consultation</a> with the Kaydulf team, or <a href="#submit-music">submit your song to Kaydulf Radio</a>.</div>`},
{slug:"spotify-editorial-playlist-pitch", on:"2026-12-09", tag:"Playlisting", rt:"6 min read", title:"How to pitch your song to Spotify editorial playlists",
  body:`<p>Spotify's editors pick songs for playlists like Afro Hits, Hot Hits Naija and many genre and mood lists. Independent artists can pitch to them directly and for free. There is no guarantee, but a good pitch gives your song a fair chance and helps it reach your followers even if editors pass.</p>
<h2>What you need first</h2>
<ul><li>A <strong>Spotify for Artists</strong> account connected to your artist profile.</li><li>Your song <strong>delivered to your distributor early</strong>, so it appears in Spotify for Artists as an upcoming release.</li><li>A <strong>release date at least one week away</strong>. Spotify asks for pitches at least seven days before release; two to four weeks gives editors more time.</li></ul>
<h2>How to submit the pitch</h2>
<ol><li>Open Spotify for Artists and go to your upcoming release.</li><li>Choose the song you want to pitch. You can pitch one song from each release.</li><li>Fill in the details: genre, sub-genre, moods, instruments, song style and the language.</li><li>Write the pitch description and submit.</li></ol>
<h2>Write a description that helps an editor</h2>
<p>Editors read many pitches, so be specific and short. Cover these points in a few sentences:</p>
<ul><li><strong>The sound:</strong> describe it in plain words, for example "mid-tempo Afrobeats with highlife guitar and a gospel choir outro".</li><li><strong>The story:</strong> what the song is about and why it matters to you.</li><li><strong>The plan:</strong> what you are doing to promote it, such as a music video, press features, radio, a live session or a content campaign.</li><li><strong>Proof of momentum:</strong> real numbers only, such as growth in monthly listeners or a city where your music is picking up.</li></ul>
<h2>Fill in the details carefully</h2>
<p>Genres and moods help Spotify route your pitch to the right editors. Choose the closest options, not the biggest ones. Getting the language and region right matters for African music, because many editorial playlists are organised by market.</p>
<h2>Even if editors say no, the pitch still works</h2>
<p>Pitching at least a week ahead means the song is lined up for your followers' Release Radar. That is why every release should be pitched, even if you do not expect a big playlist.</p>
<h2>After release</h2>
<ul><li>Share your Spotify link first in your marketing, so listening activity builds where editors can see it.</li><li>Encourage fans to save the song and follow you, not just to stream it once.</li><li>Pitch to independent curators and DJs as well. Their playlists can lead to more listeners and stronger signals.</li></ul>
<div class="callout">Our team pitches to editors, curators and DJs as part of <a href="#service-sync-playlisting">Sync, Editorial &amp; Playlisting</a>. <a href="#book">Book a free consultation</a> to plan your next pitch.</div>`},
{slug:"release-rollout-checklist", on:"2026-12-16", tag:"Strategy", rt:"6 min read", title:"Your next release: a 6-week rollout checklist",
  body:`<p>Most songs that fail were not bad songs. They were released without enough time to prepare. Use this checklist to plan your next single, counting back from release day.</p>
<h2>Six weeks before</h2>
<ul><li>Finish the master, artwork and all credits: writers, producers, featured artists and splits.</li><li>Sign split sheets with everyone involved.</li><li>Choose the release date and confirm it does not clash with a big release in your genre.</li><li>Write down the goal: new listeners, a new city, playlist adds, or bookings.</li></ul>
<h2>Five weeks before</h2>
<ul><li>Deliver the song to your distributor with correct metadata and lyrics.</li><li>Plan your content calendar: at least ten short videos for the weeks around release.</li><li>Book the shoot for the music video, visualiser or photos.</li></ul>
<h2>Four weeks before</h2>
<ul><li>Pitch the song to editorial playlists through Spotify for Artists and Apple Music for Artists.</li><li>Prepare a one-page press kit: short bio, story behind the song, photos and a private listening link.</li><li>Set up a pre-save or smart link.</li></ul>
<h2>Three weeks before</h2>
<ul><li>Start teasing: studio clips, a snippet of the hook, behind-the-scenes moments.</li><li>Send private links to DJs, curators, bloggers and radio presenters, one personal message at a time.</li></ul>
<h2>Two weeks before</h2>
<ul><li>Announce the release date and artwork.</li><li>Line up collaborations: creators, dancers or artists who can make content with the song.</li><li>Prepare your release-day posts, captions and stories in advance.</li></ul>
<h2>Release week</h2>
<ul><li>Post on every platform with one clear link.</li><li>Message your email and WhatsApp list personally.</li><li>Go live or share a performance clip within the first days.</li><li>Thank everyone who shares the song, publicly.</li></ul>
<h2>The four weeks after</h2>
<p>This is where most artists stop, and where the song can still grow. Keep posting content, release a remix, acoustic or live version, push in a second market, and check your data every week to see what is working.</p>
<div class="callout">Want us to run the rollout with you? See <a href="#service-press-pr">Press &amp; Public Relations</a> and <a href="#service-touring-rollout">Touring &amp; Global Rollout</a>, or <a href="#book">book a free consultation</a>.</div>`},
{slug:"grow-tiktok-instagram-musician", on:"2026-12-23", tag:"Social", rt:"6 min read", title:"How to grow on TikTok and Instagram as a musician",
  body:`<p>Short video is where most new fans discover music today. The good news for independent artists: you do not need a big budget, you need a repeatable system. Here is a simple one.</p>
<h2>Pick one main platform and do it properly</h2>
<p>Posting the same clip everywhere is fine, but choose one platform to study closely. Learn what performs there, reply to comments and post consistently. TikTok and Instagram Reels are the strongest for music discovery; YouTube Shorts is a good third.</p>
<h2>Use five content pillars</h2>
<ul><li><strong>The hook:</strong> perform the catchiest 10–15 seconds of the song in different settings.</li><li><strong>The story:</strong> why you wrote it, who it is about, what it means.</li><li><strong>The process:</strong> studio sessions, beat-making, writing, rehearsals.</li><li><strong>The person:</strong> your humour, your city, your daily life. Fans follow people, not songs.</li><li><strong>The community:</strong> duets, stitches, reacting to fans using your sound.</li></ul>
<h2>Make your sound easy to use</h2>
<p>Upload your official song so it is available as a sound on TikTok and Instagram, and use that sound in your own posts. Create a simple idea others can copy: a dance move, a caption challenge, a transition or a lyric moment. The easier it is to join in, the more people will.</p>
<h2>Post consistently, not constantly</h2>
<p>Three to five good posts a week beats ten rushed ones. Batch-record on one day: film several versions of the same idea in different outfits or locations so you always have content ready.</p>
<h2>The first three seconds decide everything</h2>
<ul><li>Start with the hook or a strong line of text, not a long intro.</li><li>Add on-screen captions; many people watch with the sound off at first.</li><li>Keep it short and end in a way that makes people replay.</li></ul>
<h2>Turn viewers into fans</h2>
<p>Views are not the goal. Fans are. Reply to comments with video, pin your best posts, put one clear link in your bio and invite people to your email or WhatsApp list. When a video takes off, follow it quickly with more content in the same style.</p>
<h2>Track what works</h2>
<p>Each week, look at which posts brought followers and streams, not just views. Repeat those formats and drop the rest.</p>
<div class="callout">Need a content plan for your next release? <a href="#book">Book a free 30-minute consultation</a>, or <a href="#submit-music">submit your song to Kaydulf Radio</a>.</div>`},
 {slug:"splits-masters-publishing", tag:"Rights", rt:"6 min read", title:"Splits, masters and publishing: the basics every African artist needs",
  body:`<p>Every song you release carries two separate sets of rights. The <strong>composition</strong> (melody and lyrics) belongs to the songwriters and their publishers. The <strong>master</strong> (the recording itself) belongs to whoever paid for and owns the recording, often a label or the artist's own company. Each earns money in different ways, and each has to be registered on its own.</p>
<h2>Agree the splits before release</h2>
<p>A split sheet lists every writer and producer on a song and the percentage each one owns. Sign it in the session or straight after, while everyone remembers who did what. Disputes over splits are one of the most common reasons royalties sit unpaid.</p>
<h2>Register the song and the recording</h2>
<ul><li>Songs are registered with a collecting society for authors and composers, such as SACEM in France, and receive an ISWC code.</li><li>Recordings receive an ISRC code, usually issued through your distributor or label.</li><li>Performers and producers of recordings can also collect neighbouring rights when the recording is played on radio, TV or in public. In France this runs through bodies such as ADAMI and SPEDIDAM for performers, and SCPP or SPPF for producers.</li></ul>
<h2>Keep the metadata identical everywhere</h2>
<p>Use the same spelling of names, the same titles and the same splits on your distributor, your society and your contracts. Small mismatches are enough to stop a payment matching to the right person.</p>
<div class="callout">This note is general guidance. Rules and societies differ by country, so confirm the details for your situation before you sign or register.</div>`},
 {slug:"single-rollout", tag:"Strategy", rt:"5 min read", title:"Rolling out a single across three markets",
  body:`<p>A release that works in Lagos will not automatically land in Paris or London. Each market has its own press, radio, DJs and playlists. A rollout plan decides where you push first and how each market feeds the next.</p>
<h2>Start six weeks out</h2>
<ul><li>Deliver the final master, artwork and metadata to your distributor early. Streaming services ask for unreleased music to be pitched to their editors before release day, and earlier pitches get more consideration.</li><li>Book press and radio conversations so features land in release week.</li><li>Service the record to DJs and tastemakers in your lead market first.</li></ul>
<h2>Pick a lead market</h2>
<p>Choose the market where you already have the most listeners or the strongest partners. Momentum there gives press and curators in the next market a reason to pay attention.</p>
<h2>Plan the second and third weeks</h2>
<p>Most releases fade because nothing happens after release day. Plan a remix, a live session, a video or a regional press push for the weeks that follow, one market at a time.</p>`},
 {slug:"touring-abroad", tag:"Touring", rt:"7 min read", title:"Touring abroad as an African artist: paperwork first",
  body:`<p>Whether the next show is in London, New York, Toronto, Nairobi or Dubai, most international tours that fall apart do so over paperwork, not demand. Start the administrative work as early as the booking work, and plan each country on its own terms.</p>
<h2>Every region has its own visa rules</h2>
<ul><li><strong>Europe:</strong> many African passport holders need a Schengen visa to perform in most EU countries. Short stays are limited to 90 days in any 180-day period across the Schengen area.</li><li><strong>United Kingdom:</strong> the UK runs its own system, separate from Schengen, with specific routes for paid creative work.</li><li><strong>United States:</strong> performing usually needs a work visa, such as the O or P categories, based on a petition filed by a US sponsor and approved before the visa interview. Allow several months.</li><li><strong>Within Africa:</strong> rules vary by region. West African citizens can travel visa-free across ECOWAS countries, while other routes need visas or permits arranged in advance.</li></ul>
<p>Keep contracts, invitation letters and proof of past performances ready for every application.</p>
<h2>Check work rules country by country</h2>
<p>Some countries treat a paid performance as work that needs extra authorisation, even on a short visit or a showcase. Your promoter or agent in each country should confirm what is required before you travel.</p>
<h2>Plan for tax on fees</h2>
<p>The United States and many European countries withhold tax on performance fees paid to foreign artists. Ask each promoter how much will be withheld and keep the certificates, since your accountant may be able to offset them at home.</p>
<h2>Equipment, crew and timing</h2>
<p>Instruments and gear crossing borders may need customs documents. List every item and serial number before you travel. Build buffer days into routing for visa appointments, flight changes and time zones, especially on tours that cross continents.</p>
<div class="callout">Requirements change often and depend on nationality and destination. Check the official guidance for every country on your route before booking flights.</div>`},
 {slug:"sync-basics", tag:"Sync", rt:"5 min read", title:"How sync works: getting African music into film, TV and ads",
  body:`<p>A sync placement is when a song is licensed to play alongside moving images: a film, a series, an advert or a game. It can pay an upfront fee and royalties when the work is broadcast, and it introduces your music to audiences who would never find it on a playlist.</p>
<h2>Two licences, every time</h2>
<p>A music supervisor needs permission for the <strong>composition</strong>, usually from the publisher, and for the <strong>master</strong>, usually from the label. If one person or company can approve both, the song is called one-stop, and supervisors working to tight deadlines prefer it.</p>
<h2>Make the music easy to license</h2>
<ul><li>Prepare instrumentals and clean versions of every track.</li><li>Keep stems available for editors.</li><li>Fill in full metadata: writers, publishers, splits, contact details and lyrics.</li><li>Have your splits signed so nobody blocks approval later.</li></ul>
<h2>Pitch with a reason</h2>
<p>Supervisors receive large volumes of music. Short, targeted pitches that match a specific brief or show work better than sending your whole catalogue.</p>`}
];
const NOTES = NOTES_ALL.filter(n => { if (!n.on) return true; const today = new Intl.DateTimeFormat("en-CA",{timeZone:"Africa/Lagos",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date()); return n.on <= today; }).sort((a,b) => (b.on||"").localeCompare(a.on||""));

const FAQ = [
 ["Are you a record label?","No. Kaydulf is a music marketing agency. We don't sign artists or own their music. Independent artists and record labels hire us for specific services, and you keep ownership of your music and rights."],
 ["Who do you work with?","African and African-diaspora artists, producers, songwriters, DJs, independent labels and cultural founders, from emerging to established."],
 ["Where are you based?","We are headquartered in Nigeria, with team members in Paris and Nairobi and partners across Africa, Europe and North America. Meetings happen by video anywhere, or in person."],
 ["Do I need to be signed or already releasing?","No. Many of our clients are independent. What matters is original music, a clear point of view and the commitment to build over time."],
 ["What genres do you work in?","Afrobeats, Amapiano, Afro-house, Afro-soul, hip-hop and R&B, gospel, and the wider African creative scene."],
 ["Do you help with publishing and royalties?","Yes. We organise split sheets, registrations, collecting society memberships and neighbouring rights, and coordinate with your lawyers and accountants where needed."],
 ["Can you help me tour abroad?","Yes. We plan international routing and market order across Africa, Europe, the UK and North America, introduce agents and promoters, and help prepare the visa and tax paperwork that touring needs."],
 ["How is pricing structured?","It depends on scope. Projects have a fixed fee and timeline. Ongoing work runs on a monthly retainer. We confirm the price in writing after the consultation, before any work starts."],
 ["Do you sign NDAs?","Yes, on request, before we hear any unreleased music or see any contracts."],
 ["How quickly can we start?","We confirm a start date during the consultation. If your release date is close, we tell you straight away whether we can meet it."],
 ["How do I book a consultation?","Use the booking page to choose a session type and a few times that suit you. We reply within one business day to confirm."]
];

const VALUES = [
 ["Afrocentric by conviction","We exist to put African voices, sounds and stories in the rooms that have ignored them."],
 ["Two continents, one team","Team members in Europe and Africa, with direct access to media, festivals and brand partners in each."],
 ["Built by insiders","Practitioners who have managed artists, run labels and shipped releases across continents."],
 ["Artist-first","We sit on the artist's side of the table. Decisions protect the long career."],
 ["Catalog over hype","We build bodies of work that keep earning, not moments that disappear in a season."],
 ["Discreet and long-term","A deliberately small client list, and relationships measured in years."]
];

const CITIES = [["Lagos","Africa/Lagos"],["Nairobi","Africa/Nairobi"],["London","Europe/London"],["New York","America/New_York"]];

/* ---------- MEDIA: replace these paths with your own footage and photos ---------- */
const MEDIA = {
  // Each video has a WebM and an MP4 file; the browser plays whichever it supports.
  heroVideo:       {webm:"media/hero-1280.webm", mp4:"media/hero-1280.mp4"}, // desktop hero loop (muted, ~16s)
  heroVideoMobile: {webm:"media/hero-640.webm",  mp4:"media/hero-640.mp4"},  // lighter loop for phones
  heroPoster:      "media/hero-poster.jpg", // shown first, and whenever video can't play
  cultureVideo:    {webm:"media/culture-1280.webm", mp4:"media/culture-1280.mp4"},
  culturePoster:   "media/culture-poster.jpg",
  servicesVideo:   {desktop:{webm:"media/festival-1280.webm", mp4:"media/festival-1280.mp4"}, mobile:{webm:"media/festival-640.webm", mp4:"media/festival-640.mp4"}}, // Services page header loop; poster is media/festival-poster.jpg
  posMain:  {src:"media/editorial-profile.jpg", alt:"Profile portrait of a woman in sunglasses and a gold chain against a warm sky", cap:"Fig. 01 — Editorial portrait"},
  posInset: {src:"media/dj-booth.jpg", alt:"Black-and-white photo of a DJ in sunglasses at the decks", cap:"Fig. 02 — The booth"}
};
const CAMPAIGNS = [
  {cat:"Release campaign", title:"The Debut EP Rollout", desc:"A 12-week plan that takes a first project from the studio to three markets: pitching, press, DJ servicing and content, in the right order.", img:"media/artist-dark.jpg", alt:"An artist in sunglasses, a denim jacket and a silver chain, lit by amber light", link:"service-press-pr"},
  {cat:"Creative direction", title:"Street to Stage", desc:"A visual identity built from the artist's own neighbourhood: styling, shoot direction and cover art that travel.", img:"media/street-duo.jpg", alt:"Two young men in streetwear posing on a Nigerian street at golden hour", link:"service-brand-positioning"},
  {cat:"Club & DJ campaign", title:"After Dark", desc:"An Afro-house single pushed through DJ pools, club nights and short-form video before it reaches playlists.", img:"media/club-crowd.jpg", alt:"Black-and-white photo of a packed club crowd dancing", link:"service-sync-playlisting"},
  {cat:"Brand positioning", title:"Heritage, Remixed", desc:"Positioning a traditional sound for a new generation, from the story in the press kit to the first festival booking.", img:"media/dance-drums.jpg", alt:"Black-and-white photo of a dancer beside traditional drums", link:"service-artist-development"}
];
const HOME_SERVICES = [
  {t:"Music Marketing & Promotion", d:"Campaigns that put each release in front of press, radio, DJs and the communities that matter.", link:"service-press-pr", img:"media/club-crowd.jpg"},
  {t:"Artist Development & Strategy", d:"Sound, identity and a long-term plan, built with the artist rather than for them.", link:"service-artist-development", img:"media/portrait-bw.jpg"},
  {t:"Digital Campaigns", d:"Streaming pitches, social content and creator partnerships timed to every release.", link:"service-sync-playlisting", img:"media/street-duo.jpg"},
  {t:"Brand Positioning", d:"A clear story and image that press, brands and fans can repeat.", link:"service-brand-positioning", img:"media/editorial-profile.jpg"},
  {t:"Release Strategy", d:"Lead times, pitching windows, market order, and a plan for the weeks after release day.", link:"service-label-catalog", img:"media/concert-lasers.jpg"},
  {t:"Audience Growth", d:"Turning listeners into a community that streams, buys tickets and shows up.", link:"service-career-growth", img:"media/streetwear.jpg"},
  {t:"Creative Direction", d:"Shoots, cover art and video treatments that look the way the music sounds.", link:"service-ar-production", img:"media/dance-drums.jpg"},
  {t:"Distribution & Market Positioning", d:"Choosing partners and markets so the music lands where it can grow, from Lagos to London.", link:"service-touring-rollout", img:"media/dj-booth.jpg"}
];
/* Image library: file name -> description. Swap files in media/ to replace any photo. */
const IMGS = {
  "consult-studio":"A studio microphone in soft haze and window light",
  "artist-dark":"An artist in sunglasses, a denim jacket and a silver chain, lit by amber light",
  "digital-artist":"A young man in a VR headset lit by red studio light",
  "talent-portrait":"Black-and-white portrait of a young man in a dark sleeveless zip-up top",
  "festival-poster":"A huge festival crowd under red stage lights",
  "drummers-nigeria":"Traditional drummers and dancers in striped robes at a festival in Nigeria",
  "concert-lasers":"Black-and-white photo of a concert crowd under laser lights",
  "city-lagos":"Illustration of the Lekki–Ikoyi Link Bridge in Lagos at sunset",
  "city-abuja":"Illustration of Aso Rock and the National Mosque in Abuja at dusk",
  "city-london":"Illustration of Tower Bridge in London at night",
  "city-paris":"Illustration of the Eiffel Tower in Paris lit gold at night",
  "headphones-bw":"Black-and-white portrait of a man with headphones",
  "singer-mic":"Close-up of a singer at a vintage microphone under blue light",
  "singer-club":"A singer with afro hair performing in a club under purple light",
  "singer-studio":"A woman in a headwrap singing into a studio microphone",
  "singer-red":"A singer in a red dress performing with a microphone",
  "singers-duo":"Two women singing and laughing together on stage",
  "business-street":"A man in a suit with earbuds on a phone call outdoors",
  "festival-hands":"A festival crowd raising their hands toward a lit stage",
  "festival-stage":"A crowd in front of a stage lit with blue light panels",
  "studio-console":"A producer with headphones at a studio mixing console",
  "headphones-style":"A stylish man in a suit and headphones posing against a white backdrop",
  "drummer-street":"Black-and-white photo of a drummer playing in the street",
  "club-crowd":"Black-and-white photo of a packed club crowd dancing",
  "dance-drums":"Black-and-white photo of a dancer beside traditional drums",
  "portrait-bw":"Black-and-white portrait of a young man in a white vest",
  "street-duo":"Two young men in streetwear posing on a Nigerian street at golden hour",
  "editorial-profile":"Profile portrait of a woman in sunglasses and a gold chain",
  "dj-booth":"Black-and-white photo of a DJ in sunglasses at the decks",
  "drummer-stage":"Drummer in a patterned shirt performing on stage",
  "streetwear":"A young man in streetwear standing by a fence"
};
const img = (k, cls="", lazy=true) => `<img${cls?` class="${cls}"`:""} src="media/${k}.jpg" alt="${esc(IMGS[k]||"")}"${lazy?' loading="lazy"':' fetchpriority="high"'}>`;
const PAGE_IMG = {about:"drummers-nigeria", services:"concert-lasers", insights:"headphones-bw", faq:"singer-mic", contact:"singer-club", book:"consult-studio", privacy:"club-crowd", terms:"club-crowd", notfound:"dance-drums"};
const SIDE_IMG = {a:"singer-red", b:"business-street", c:"festival-stage"};
const SERVICE_IMG = {"artist-development":"portrait-bw","talent-management":"street-duo","ar-production":"studio-console","brand-positioning":"editorial-profile","career-growth":"festival-hands","emerging-talent":"talent-portrait","label-catalog":"dj-booth","publishing-rights":"headphones-bw","business-structuring":"business-street","career-compliance":"drummer-street","press-pr":"singer-club","sync-playlisting":"singer-mic","touring-rollout":"festival-stage","brand-partnerships":"headphones-style"};
const NOTE_IMG = {"promote-music-independent-artist":"singer-club","spotify-editorial-playlist-pitch":"headphones-style","release-rollout-checklist":"studio-console","grow-tiktok-instagram-musician":"digital-artist","splits-masters-publishing":"studio-console","single-rollout":"festival-hands","touring-abroad":"festival-stage","sync-basics":"singer-mic"};
/* ---------- About: origin & reach map (Equal Earth projection, Natural Earth land) ---------- */
const WORLD = {"w": 1000, "h": 640, "land": "M425,649L425,649L425,650L420,650L415,650L412,649L410,649L416,649L421,649L422,648L423,648ZM195,648L191,648L187,647L185,647L184,647L182,646L187,646L190,647L193,647ZM457,646L460,646L461,647L462,648L463,649L459,649L456,649L452,650L447,650L442,650L439,649L438,649L443,648L445,648L446,647L447,646L448,646L450,646L453,645ZM266,637L269,637L272,637L272,638L270,638L266,638L263,637L262,636ZM255,637L260,638L259,638L255,637L251,637L252,636ZM316,633L319,634L321,633L324,635L322,634L319,635L316,634L313,635L310,634L307,633L308,633L312,633ZM389,631L390,632L391,633L391,634L388,634L386,635L383,635L383,634L380,634L378,634L375,634L374,633L376,632L378,631L381,632L380,630L380,629L378,627L378,626L380,626L382,627L384,628L386,629L387,630ZM182,653L182,653L185,653L186,653L190,654L197,654L202,654L211,654L217,654L227,654L233,654L238,654L244,654L235,654L228,653L225,653L219,653L218,652L217,651L212,651L210,650L205,650L211,650L216,650L220,650L223,650L226,649L227,649L225,648L221,648L217,648L212,648L208,647L203,647L200,647L196,646L193,645L189,644L190,644L193,644L197,644L200,644L203,645L207,644L209,644L211,644L213,643L216,643L215,642L213,641L212,641L214,640L217,641L220,641L222,640L225,640L228,640L231,639L232,639L235,639L237,639L239,639L242,639L246,639L249,639L251,639L255,639L259,639L262,639L266,639L269,639L273,639L274,638L277,638L280,638L283,638L284,637L287,638L289,639L291,639L293,639L297,640L300,640L304,640L307,640L310,640L313,640L317,640L321,641L321,640L318,639L316,638L313,638L311,637L309,636L306,635L308,635L312,635L315,635L318,636L321,636L323,637L327,637L329,637L332,636L335,636L338,637L341,636L341,635L344,636L348,636L350,636L353,637L357,637L360,637L363,638L364,637L365,636L368,637L371,637L374,637L376,638L379,638L381,637L383,637L386,636L389,636L392,636L394,635L395,635L395,634L393,633L392,632L390,631L389,630L387,629L386,628L386,627L386,626L386,625L386,624L384,623L383,621L384,620L384,619L385,618L386,617L388,617L388,615L389,615L390,614L393,614L394,613L395,612L397,612L399,611L399,610L401,610L403,610L403,611L401,612L400,613L398,612L396,613L394,613L393,614L392,615L393,616L394,617L396,618L394,619L392,619L391,620L390,621L390,622L390,623L392,624L394,625L396,626L399,627L401,628L402,629L403,630L405,630L407,631L409,633L410,634L411,635L412,636L413,637L412,638L412,639L409,639L408,640L407,640L404,641L401,641L399,642L396,642L395,643L391,643L387,643L383,643L379,643L381,644L385,644L388,645L390,645L388,646L384,646L381,646L381,647L382,647L385,648L386,648L390,649L395,649L399,649L403,650L407,650L413,650L419,651L423,651L428,652L430,652L432,652L434,652L438,652L441,651L446,651L450,651L455,651L461,651L466,651L467,651L470,650L475,650L480,650L484,650L489,650L493,649L497,649L495,649L494,648L493,647L489,648L484,648L480,648L479,647L479,646L483,645L486,645L489,644L492,644L493,643L496,643L499,643L501,642L505,642L508,642L511,642L514,641L516,641L519,640L521,640L523,639L524,638L521,638L522,637L523,636L525,636L528,635L530,634L532,633L533,632L535,632L538,632L539,633L542,633L542,632L543,631L546,631L546,632L549,632L553,632L556,631L559,632L560,633L562,632L565,631L568,631L570,631L573,630L576,630L578,629L579,628L581,629L584,629L586,630L587,631L590,630L591,629L594,628L597,629L598,630L600,629L603,628L606,628L608,628L611,629L614,629L615,630L617,630L619,630L622,630L625,630L628,630L631,629L633,629L636,628L638,628L641,628L643,627L645,626L646,625L649,625L650,626L652,627L654,626L656,627L658,628L660,627L662,626L664,626L667,625L670,625L673,624L675,623L677,623L680,622L682,623L685,622L687,621L689,621L691,620L692,619L695,618L697,618L700,617L703,617L705,617L707,618L709,618L709,620L710,621L712,621L715,622L716,622L718,623L720,623L722,623L725,622L727,622L730,623L732,623L734,623L737,623L737,626L737,627L736,628L733,628L730,629L730,630L733,630L732,631L730,632L728,633L730,634L733,634L736,634L738,633L739,632L741,631L743,630L744,629L746,628L748,628L751,628L754,628L757,627L759,626L760,625L763,624L766,624L768,623L770,622L772,622L774,621L777,621L779,621L782,621L785,621L787,620L790,618L790,619L790,620L792,621L795,621L797,621L800,621L802,621L804,621L806,621L808,622L810,621L813,621L816,621L818,621L821,620L823,619L825,619L831,616L832,617L833,618L834,619L836,620L838,620L841,620L844,620L847,620L850,619L853,618L856,618L858,617L860,618L860,619L861,620L864,620L865,620L867,621L870,621L873,621L876,620L879,619L882,619L884,620L886,620L889,619L891,619L893,620L895,620L898,619L902,619L904,619L907,619L910,619L913,618L915,617L917,616L917,617L916,618L916,619L916,620L917,620L920,620L924,620L926,620L930,620L932,620L936,620L938,620L939,621L937,622L938,623L939,624L941,624L944,625L947,625L949,626L952,626L955,625L956,626L957,626L958,627L961,627L963,628L963,629L965,629L965,630L967,630L970,630L973,630L976,630L978,631L981,631L982,632L984,632L985,633L983,634L980,634L977,635L975,636L972,637L968,637L965,638L961,639L959,639L956,640L953,641L951,642L949,642L947,643L946,644L946,645L945,645L945,646L949,646L949,647L944,647L940,647L936,647L932,648L930,649L928,649L926,650L929,650L929,651L930,651L932,652L934,652L937,652L942,652L942,653L948,653L949,653L956,653L961,653L964,654L967,653L971,653L972,653L973,653L974,653L977,654L980,653L981,653L988,653L982,656L585,656L189,656ZM354,577L359,580L364,581L364,582L361,583L359,581L359,583L357,584L353,583L351,582L347,582L342,580L338,578L332,574L334,574L340,577L345,578L345,577L345,574L347,572L349,573L351,575ZM377,567L380,569L380,570L376,571L374,570L372,572L370,570L373,568L376,569ZM770,562L766,562L766,560L767,558L768,557L769,559L772,559L772,560ZM1029,525L1031,526L1033,526L1036,525L1038,525L1035,530L1033,532L1030,535L1030,534L1025,537L1023,537L1024,533L1025,530L1026,527L1027,525ZM1119,526L1118,527L1122,526L1122,527L1120,529L1117,531L1113,534L1109,536L1109,538L1106,538L1102,540L1099,542L1093,546L1089,548L1087,549L1084,549L1083,548L1080,548L1081,546L1085,543L1093,539L1095,538L1099,537L1104,534L1107,532L1111,529L1114,528L1116,526L1120,524ZM1140,505L1139,509L1141,506L1142,508L1140,511L1142,512L1144,513L1147,511L1148,511L1144,515L1141,518L1139,518L1137,519L1136,521L1135,522L1132,524L1128,527L1124,529L1124,528L1123,527L1128,524L1129,521L1127,519L1128,518L1131,516L1134,513L1136,510L1137,507L1138,506L1137,504L1137,501L1138,497L1140,497L1140,499L1142,501ZM1148,440L1147,441L1145,439L1143,437L1142,435L1141,431L1141,430L1142,430L1144,431L1145,433L1146,434L1147,437ZM1197,416L1198,418L1197,420L1194,421L1192,420L1193,418L1195,416L1196,417ZM1205,412L1202,414L1199,415L1199,413L1201,412L1203,411L1205,410L1206,410L1205,412ZM1160,412L1159,413L1158,410L1159,409ZM1160,404L1159,408L1158,408L1157,407L1158,403ZM732,398L732,404L733,406L732,408L732,410L731,407L730,408L730,412L730,414L729,415L728,419L726,425L724,432L721,441L719,447L717,453L714,454L710,456L709,455L706,453L705,451L705,446L704,443L704,439L705,436L707,435L707,433L709,429L710,426L709,424L709,421L709,417L710,414L711,411L713,410L715,409L716,409L718,409L720,406L723,403L724,400L724,398L725,399L728,395L728,392L729,390L730,392L731,394ZM1075,399L1075,402L1078,401L1079,403L1080,405L1079,407L1079,411L1079,413L1080,414L1080,418L1079,421L1079,424L1082,427L1084,429L1086,431L1085,432L1086,435L1086,440L1087,439L1088,441L1089,441L1088,446L1090,449L1090,451L1092,454L1091,458L1090,461L1089,464L1088,468L1086,472L1085,474L1082,478L1081,481L1078,484L1074,488L1071,491L1068,494L1065,496L1062,500L1059,502L1057,506L1054,509L1054,510L1051,512L1047,512L1043,514L1040,515L1037,517L1035,515L1034,515L1036,512L1033,513L1029,516L1026,515L1025,514L1023,514L1021,513L1020,510L1021,507L1022,505L1021,503L1018,502L1020,500L1021,497L1018,500L1015,501L1018,498L1020,496L1022,493L1023,490L1019,494L1016,495L1013,499L1011,497L1012,495L1012,491L1011,490L1012,489L1009,486L1006,486L1004,484L998,484L992,486L988,487L985,487L980,489L977,490L975,493L973,494L970,495L968,495L965,494L962,495L960,495L957,497L956,497L954,498L951,500L949,500L947,500L944,497L943,496L944,493L946,493L947,492L947,490L949,487L950,484L950,479L950,477L951,474L951,471L951,470L950,468L951,464L950,460L950,458L951,460L951,456L953,457L953,459L954,457L953,453L953,452L953,450L954,447L955,446L956,444L957,441L959,438L958,441L961,438L964,436L966,434L969,433L971,432L972,433L975,431L978,430L978,429L980,429L981,429L986,428L988,425L990,423L992,420L993,418L994,416L997,412L998,416L999,415L999,413L1000,410L1002,411L1003,407L1005,405L1007,403L1009,402L1009,401L1010,401L1011,400L1012,400L1014,399L1017,401L1018,404L1020,404L1023,405L1022,402L1025,398L1027,397L1026,395L1028,393L1031,391L1033,391L1036,390L1036,388L1034,386L1036,386L1038,387L1040,389L1043,390L1044,390L1046,391L1048,390L1050,390L1051,389L1052,392L1050,394L1049,396L1047,396L1047,398L1046,401L1044,403L1044,405L1046,407L1049,409L1050,411L1052,414L1053,414L1055,415L1055,416L1058,418L1061,416L1062,414L1064,412L1065,409L1067,405L1067,403L1067,401L1067,398L1069,395L1069,394L1069,392L1071,389L1072,387L1072,385L1074,383L1074,386L1074,389L1075,389L1075,392L1076,394L1075,397ZM1146,382L1147,384L1144,384L1143,381L1145,382ZM994,381L992,381L987,378L991,377L993,378L994,380ZM1142,379L1140,379L1138,379L1138,378L1138,376L1140,377L1142,378ZM1145,378L1144,379L1142,375L1142,372L1143,372L1144,376ZM1007,381L1004,382L1004,381L1004,379L1006,376L1010,374L1011,373L1014,372L1016,372L1018,371L1019,372L1018,373L1013,376L1010,377ZM984,370L985,372L988,371L989,374L984,375L982,375L980,375L981,372L983,372ZM1003,370L1002,373L996,375L991,374L992,372L995,371L997,373L999,372ZM1139,372L1139,373L1137,371L1135,369L1134,367L1136,368L1139,370ZM1131,367L1131,367L1129,366L1128,364L1128,363L1130,365ZM950,364L958,364L959,362L965,365L966,368L972,369L976,372L972,374L968,372L964,372L961,372L957,371L953,369L950,368L949,369L942,367L942,365L938,364L941,360L946,360L949,362L950,362ZM1047,361L1045,365L1045,361L1046,359L1047,357L1048,359ZM1126,364L1124,365L1123,363L1122,360L1121,356L1122,355L1122,357L1123,358L1125,361L1126,363ZM1112,357L1110,358L1109,359L1107,360L1105,362L1103,362L1100,360L1098,359L1099,357L1102,358L1104,358L1105,355L1105,358L1107,357L1109,356L1111,354L1111,351L1113,351L1114,352L1113,354ZM1021,347L1019,349L1017,348L1016,346L1020,346ZM1033,346L1034,349L1031,347L1028,347L1026,347L1023,347L1024,344L1029,344ZM1116,353L1115,354L1115,351L1114,349L1112,347L1110,345L1108,344L1109,343L1111,344L1112,345L1113,346L1115,348L1116,350ZM1047,336L1047,344L1051,347L1054,342L1059,339L1062,339L1065,340L1068,342L1072,343L1078,346L1085,349L1087,352L1089,354L1090,357L1095,360L1096,363L1093,364L1093,367L1096,370L1098,376L1100,375L1099,378L1102,378L1101,379L1104,381L1104,383L1101,383L1101,382L1098,381L1094,381L1092,377L1090,375L1088,370L1084,368L1081,370L1078,371L1078,375L1075,377L1073,376L1069,376L1066,372L1063,371L1062,372L1057,372L1059,368L1062,367L1061,361L1060,357L1053,353L1050,352L1044,348L1043,350L1042,351L1041,349L1041,347L1038,344L1042,342L1045,342L1045,341L1039,341L1038,338L1035,337L1033,335L1038,334L1040,332L1046,334ZM1013,323L1011,328L1008,329L1004,328L998,328L995,329L994,333L997,337L999,335L1006,333L1006,335L1004,335L1003,338L1000,340L1003,346L1002,348L1005,353L1005,357L1003,358L1001,356L1004,352L1000,354L999,353L1000,351L997,348L997,343L995,345L995,351L995,358L992,358L991,357L992,352L992,348L990,347L989,344L991,341L991,337L993,329L994,327L997,323L1000,325L1005,326L1009,325L1013,322ZM1026,324L1026,329L1024,328L1024,331L1025,334L1024,335L1023,331L1021,325L1022,321L1023,319L1024,322L1026,322ZM940,359L936,359L933,355L929,351L927,348L925,344L923,340L920,333L917,329L916,325L914,321L911,318L909,313L906,311L902,305L901,303L904,303L910,304L913,309L916,312L918,314L922,320L926,320L929,323L931,327L934,330L932,334L935,335L936,335L936,339L938,342L940,342L942,345L941,352ZM986,321L990,326L986,326L985,330L985,334L981,337L981,342L979,350L979,348L974,351L973,348L970,347L969,346L964,347L963,345L960,345L957,345L957,338L955,337L953,332L953,328L953,323L955,320L958,322L961,321L962,317L963,316L968,314L970,311L972,307L973,305L976,303L979,299L980,295L982,295L984,298L984,300L987,301L990,303L990,305L987,305L988,308L986,309L984,314L987,319ZM1015,288L1016,291L1017,294L1016,299L1014,294L1013,296L1014,300L1013,302L1009,299L1007,296L1008,293L1006,291L1005,293L1003,293L1000,296L1000,294L1001,290L1003,288L1005,287L1006,289L1009,287L1009,285L1012,285L1011,281L1014,284L1015,286ZM849,299L846,300L844,296L843,289L844,281L847,284L849,287L851,292L851,298ZM323,280L320,280L321,278L321,276L323,276L324,276ZM1006,279L1004,280L1004,283L1003,285L1000,281L1001,280L1001,279L1001,276L1003,275L1003,279L1005,274ZM986,283L981,288L983,285L985,282L987,278L988,273L990,277L987,280ZM997,271L999,272L1002,272L1002,274L1000,276L998,278L998,276L998,273ZM1010,269L1012,275L1009,274L1009,275L1010,278L1009,279L1008,276L1007,276L1006,273L1008,273L1008,271L1005,267L1009,267ZM995,265L994,269L992,267L990,263L993,263ZM989,238L991,240L992,238L993,240L993,242L995,245L994,249L993,251L993,255L994,259L996,259L998,259L1003,261L1003,264L1004,265L1004,267L1001,265L999,262L999,264L996,261L993,262L991,261L990,259L991,258L990,257L990,258L988,255L987,253L986,249L987,250L986,243L986,238ZM311,240L310,241L307,241L305,241L305,239L306,238L308,238L310,239ZM269,241L268,242L266,241L265,240L265,238L267,238L268,238L270,239L272,240L272,241ZM287,232L290,232L290,231L293,232L295,233L296,233L296,234L298,234L298,236L300,236L301,238L300,240L298,239L296,239L295,239L294,239L293,240L293,239L291,239L289,243L288,242L288,240L286,240L284,240L282,240L280,240L279,239L279,237L283,238L285,238L287,237L285,235L286,233L284,233L285,231ZM949,237L946,240L943,238L942,234L943,232L947,230L949,231L950,232L949,235ZM-13,235L-14,236L-15,235L-14,234L-14,232L-14,232L-13,231L-13,230L-12,230L-12,230L-11,231L-11,231L-10,232L-10,233L-10,234L-12,235ZM-12,228L-14,228L-14,227L-14,227L-14,226L-14,226L-13,226L-12,227ZM-14,225L-14,226L-16,226L-16,225ZM-17,225L-17,225L-17,225L-19,225L-19,223L-19,223L-17,223L-17,223ZM-22,221L-22,222L-23,221L-23,221L-22,220L-21,220ZM264,218L265,219L269,219L270,220L272,223L274,225L275,225L277,226L276,227L279,228L281,230L281,231L278,231L276,232L273,231L268,232L271,229L270,228L268,227L267,226L266,223L264,223L261,222L260,221L256,220L255,219L256,218L253,218L250,220L248,221L248,222L246,222L244,222L246,220L248,219L249,217L252,217L254,216L255,216L258,216L261,216ZM273,213L272,213L272,210L271,209L272,206L273,206L274,210ZM983,217L982,221L979,217L978,214L979,209L980,206L983,207L983,210ZM275,199L271,200L271,198L273,198L275,198ZM278,199L277,203L276,202L277,200L276,198L276,197ZM1010,164L1011,166L1010,169L1008,167L1007,168L1007,171L1005,170L1004,168L1004,165L1006,165L1007,163ZM668,158L666,159L666,160L666,161L663,163L661,162L661,160L662,160L663,159L665,159ZM631,157L633,159L636,159L638,159L638,160L640,159L640,161L635,161L635,160L631,159ZM603,146L602,150L603,151L602,153L600,152L598,151L593,149L594,147L598,147L601,147ZM582,133L584,136L584,142L582,142L581,143L580,142L580,137L579,134L581,135ZM1024,151L1025,155L1027,157L1027,160L1023,162L1018,162L1015,168L1012,166L1010,162L1005,163L1002,166L998,166L1003,169L1004,177L1003,179L1000,177L999,173L997,171L994,168L996,167L997,164L999,162L1000,159L1006,157L1010,158L1009,150L1013,152L1015,148L1016,146L1015,141L1012,136L1011,133L1014,133L1020,139L1022,142L1021,146ZM584,129L583,133L581,132L580,129L581,127L583,126ZM1014,121L1017,122L1018,120L1022,125L1018,126L1018,130L1011,127L1013,132L1009,132L1006,128L1005,124L1008,124L1005,118L1004,115L1011,119ZM353,111L355,112L358,111L356,113L354,113L351,112L351,110L353,109ZM363,101L362,101L358,100L356,98L358,97L361,98L363,100ZM171,103L169,104L165,102L165,100L164,99L164,98L162,97L162,95L163,94L166,95L167,96L170,96L170,97L170,99L171,101ZM383,95L380,98L382,97L384,97L383,99L385,100L387,99L389,100L387,103L390,102L389,105L389,107L387,111L385,111L383,110L385,107L385,106L380,110L378,109L381,108L378,107L375,107L369,107L369,106L371,104L370,103L374,101L380,94L383,92L386,91L387,91L386,92ZM162,82L165,82L160,86L160,89L159,89L159,87L159,85L159,84L160,83L161,81ZM992,94L1001,101L996,100L999,106L1005,110L1007,113L1003,110L1003,113L1000,110L997,106L993,102L992,99L987,94L982,90L978,85L979,83L976,81L977,81L980,83L984,87L988,90ZM535,89L529,91L525,90L528,86L527,82L531,80L534,78L536,78L539,80L537,83L537,85ZM593,76L591,79L588,77L588,76L592,74ZM116,71L111,72L111,71L112,70L116,68L119,68L120,68L120,69ZM548,66L545,69L548,69L551,69L550,72L547,75L550,75L552,80L554,80L556,85L557,86L560,87L560,89L558,90L559,92L556,94L552,94L547,95L546,95L543,96L541,96L538,97L537,97L542,93L544,92L540,91L539,90L542,88L541,86L542,84L546,84L547,82L545,80L541,79L541,78L542,77L541,76L539,77L540,74L538,72L540,68L542,66L545,66ZM93,61L90,62L89,61L89,60L93,60L94,60ZM340,54L338,56L337,55L337,54L339,53L340,53ZM335,52L330,54L328,54L328,53L332,52L335,52ZM99,50L99,50L101,50L100,51L97,51L99,50ZM1074,51L1072,51L1070,50L1068,50L1067,50L1065,49L1068,49L1069,49L1071,50L1074,51ZM334,43L333,45L335,44L336,45L338,46L340,47L339,48L341,48L342,49L339,50L335,49L335,48L331,50L326,51L326,49L322,50L326,48L329,46L332,43ZM521,41L520,43L522,45L518,47L510,49L508,50L504,49L497,48L500,47L495,46L500,45L500,44L494,43L497,42L501,41L504,43L509,42L512,42L517,41ZM362,39L359,39L359,38L362,36L364,36L366,37L365,38L364,38ZM713,133L715,136L717,136L718,137L715,138L715,141L715,143L714,144L715,146L716,149L719,150L722,152L727,153L732,152L732,151L731,148L731,143L728,142L728,139L726,138L726,135L729,136L732,134L729,132L727,129L725,130L725,134L724,131L723,130L724,128L723,127L719,125L716,121L714,120L714,119L717,119L716,116L719,116L722,116L722,112L720,110L717,110L714,109L711,111L708,112L707,114L705,115L702,119L706,123L706,126L711,131ZM111,42L111,42ZM1059,42L1059,44L1055,44L1060,47L1057,47L1053,46L1048,45L1046,44L1042,44L1040,44L1037,43L1036,42L1033,43L1037,44L1037,45L1036,47L1032,46L1037,48L1043,51L1045,51L1048,53L1042,53L1038,55L1036,56L1035,58L1034,60L1035,61L1028,59L1024,62L1021,60L1020,62L1016,61L1018,64L1018,67L1020,68L1024,69L1030,74L1027,74L1030,77L1032,79L1029,81L1033,85L1029,86L1032,90L1031,93L1028,91L1021,85L1011,77L1007,72L1007,70L1005,68L1009,68L1008,63L1009,60L1011,57L1007,53L1004,53L1006,56L1003,59L996,55L990,56L990,62L995,64L989,65L985,65L983,63L978,62L976,64L967,63L959,64L957,71L954,79L959,80L962,82L966,83L966,81L969,81L978,85L980,89L981,92L985,97L989,103L989,109L990,112L989,117L988,122L987,124L985,126L983,127L979,124L977,128L977,129L976,129L975,130L975,132L977,135L976,136L976,138L974,138L973,140L974,141L974,142L975,143L978,145L984,150L986,153L989,158L989,160L986,161L984,163L982,163L980,161L979,158L975,153L977,152L973,148L971,147L971,148L970,149L970,148L969,147L967,147L967,145L968,144L967,144L967,141L966,140L964,140L962,139L958,140L956,142L953,143L954,141L953,140L954,137L951,134L949,136L947,139L946,142L943,142L942,144L945,147L948,148L949,150L953,151L955,148L959,150L961,150L963,152L959,153L958,156L956,158L956,161L960,163L964,168L967,172L971,176L972,179L971,180L973,183L975,184L976,188L976,192L975,192L974,197L973,203L971,209L968,213L964,218L960,218L958,220L957,219L955,221L951,223L947,224L947,229L945,230L944,226L944,224L939,223L937,223L933,228L931,232L931,235L935,241L940,247L944,250L946,254L950,263L950,272L948,275L944,278L941,282L937,287L935,284L936,280L933,278L930,277L928,274L926,269L922,267L919,267L919,263L916,263L916,269L915,276L914,280L915,284L917,284L919,289L920,293L922,296L925,296L927,299L928,299L930,302L932,306L932,309L932,311L932,313L932,316L934,317L935,322L935,324L933,324L929,320L925,316L924,314L922,310L921,306L920,303L920,300L919,298L917,296L917,293L914,290L912,288L912,291L911,288L911,285L912,280L911,277L912,273L910,270L910,265L908,262L906,256L905,250L902,246L900,248L897,252L895,251L892,250L893,244L891,240L887,234L887,232L885,232L882,228L880,225L880,223L878,220L876,218L873,217L874,219L873,222L871,221L871,222L870,221L869,221L868,223L866,223L862,224L863,227L861,230L856,233L853,239L851,242L848,245L848,248L846,249L843,251L842,251L841,255L843,261L843,265L842,270L843,278L841,279L839,282L841,284L837,285L836,289L835,290L831,286L829,279L827,274L826,271L823,266L822,260L821,257L817,250L814,241L812,235L812,229L810,224L805,227L803,227L797,221L799,219L797,217L793,213L790,212L788,209L785,205L778,206L773,206L768,207L761,205L757,204L753,203L751,198L749,197L746,198L743,200L738,198L734,195L731,193L728,189L724,183L723,183L720,182L719,184L717,184L718,186L718,187L720,190L721,194L723,195L724,197L727,199L727,201L727,202L728,204L729,205L729,207L730,208L729,205L730,202L731,202L732,203L733,206L732,209L733,211L734,210L734,212L737,211L740,211L742,211L744,208L746,205L748,202L749,200L749,201L749,203L749,204L750,207L752,211L754,212L757,213L759,214L761,216L762,218L763,219L764,220L763,223L762,224L761,226L760,229L758,229L758,230L757,232L758,235L758,236L756,236L754,238L754,240L753,241L751,241L750,242L750,244L748,246L746,245L744,247L742,247L740,249L739,251L739,252L736,254L730,257L727,260L725,261L724,260L722,262L720,263L717,263L716,264L715,265L714,265L714,267L712,267L711,267L708,267L707,264L707,261L706,260L705,256L704,254L705,254L704,252L705,251L705,249L704,247L703,245L702,243L700,241L698,237L697,233L694,230L693,229L690,225L689,221L689,218L687,213L685,211L683,210L682,208L682,207L680,204L679,203L678,199L675,196L673,192L671,192L672,190L672,188L672,186L671,188L671,191L670,194L669,194L668,193L666,191L663,184L663,185L665,189L667,194L670,201L672,204L673,207L677,212L676,213L676,216L681,220L681,221L683,226L682,227L683,232L685,238L686,239L688,241L691,246L692,251L694,253L699,258L701,261L704,263L705,265L707,267L708,268L708,270L705,271L707,273L708,274L709,276L711,278L713,278L716,277L720,276L723,274L725,274L726,273L728,273L730,273L731,272L733,272L735,270L736,270L736,271L736,274L736,277L736,279L735,284L733,290L731,296L728,303L725,309L721,316L717,320L712,325L708,329L704,335L703,337L702,338L700,340L699,343L698,343L697,346L696,348L695,352L693,353L692,360L692,362L694,364L694,366L693,369L693,370L693,372L694,376L696,380L697,382L697,384L697,389L697,393L697,401L698,403L696,407L695,410L692,413L689,415L685,417L680,423L679,424L676,427L675,428L674,432L676,435L676,438L676,439L677,439L676,444L676,446L676,447L676,449L674,451L671,452L667,455L665,457L665,459L666,459L666,461L664,465L664,469L663,471L660,473L659,474L658,476L657,479L654,482L650,487L648,489L645,491L641,493L639,493L639,495L637,494L635,495L631,494L629,495L628,494L624,496L621,497L619,499L618,499L616,497L615,497L614,495L614,496L613,494L613,492L612,489L613,488L613,484L611,480L610,476L607,470L605,466L603,463L603,458L602,455L601,448L601,442L600,439L599,437L597,433L595,428L595,424L592,420L591,416L591,413L592,409L593,404L593,402L594,398L595,396L597,392L598,390L599,386L599,384L598,382L597,379L596,376L596,375L597,373L596,368L595,365L593,362L594,361L593,359L592,355L589,350L585,345L583,341L581,336L581,334L582,332L582,329L583,325L582,324L584,319L584,315L583,311L581,310L580,308L579,308L579,306L576,308L574,308L573,309L570,309L568,306L567,302L564,299L561,299L558,299L555,299L552,300L546,303L544,305L541,306L537,305L536,305L533,304L531,304L526,305L524,306L520,308L519,308L518,308L515,306L511,302L508,299L506,296L505,296L502,294L500,291L500,289L499,286L498,283L496,281L495,280L494,279L494,277L493,276L492,275L491,273L489,273L488,271L488,270L487,269L487,268L487,264L487,262L486,258L484,257L486,256L488,252L489,250L488,247L489,245L490,240L490,235L490,233L490,230L489,228L488,226L488,224L488,222L490,221L491,218L491,216L492,213L495,210L496,209L497,206L497,204L499,201L501,199L504,194L506,193L509,192L512,189L514,188L517,184L517,178L518,174L519,172L521,169L525,166L527,165L530,160L531,157L534,157L536,159L539,159L542,160L544,160L547,157L551,157L553,155L556,153L562,153L568,152L569,153L573,151L576,151L577,152L580,152L583,150L586,151L586,153L589,151L589,152L587,154L587,156L588,157L588,161L586,164L586,166L588,166L589,168L590,169L594,171L596,170L599,171L603,173L605,177L608,178L613,180L617,182L618,181L620,179L619,175L620,173L622,171L625,170L629,171L631,173L632,173L633,174L636,175L637,176L642,176L645,177L649,179L651,179L653,178L654,177L657,176L660,177L661,179L662,178L665,179L667,179L669,178L670,176L670,174L671,170L671,169L672,166L673,162L673,159L673,157L672,155L673,153L671,154L668,153L666,155L661,156L658,153L654,153L654,155L651,155L648,153L644,153L642,149L639,146L641,143L639,141L642,137L647,137L648,133L654,134L658,131L662,130L667,130L673,133L678,134L682,134L684,134L688,132L688,130L687,127L685,126L683,125L682,124L677,120L673,119L670,116L672,116L674,112L672,111L677,109L676,108L674,109L671,109L669,110L666,111L664,112L664,115L666,116L669,115L669,117L666,118L662,120L660,119L660,117L656,116L657,115L660,114L659,113L654,112L653,110L650,111L650,113L647,116L648,117L646,118L645,118L645,123L643,124L642,127L644,130L644,132L647,133L647,134L643,134L641,136L639,138L638,136L638,135L636,135L634,134L630,136L632,138L631,139L629,139L627,136L627,137L627,140L629,142L628,143L630,145L632,146L632,149L629,148L630,150L628,150L629,154L627,154L624,152L623,149L622,146L621,144L619,141L619,140L618,140L618,139L616,137L616,135L616,132L616,131L616,130L615,130L614,129L612,128L609,126L607,125L604,124L602,120L601,118L601,117L599,116L598,118L597,117L597,115L598,115L595,114L592,116L593,118L592,119L593,121L596,123L598,127L602,130L604,130L605,131L604,132L607,133L610,135L613,137L613,138L612,139L611,137L608,137L606,139L609,141L608,143L607,144L605,147L604,148L604,146L605,144L605,143L604,140L603,138L602,138L601,136L598,135L597,133L594,133L592,131L589,128L587,126L586,122L584,121L582,120L580,121L578,122L577,123L574,125L568,124L563,125L562,128L562,130L559,133L555,134L555,136L552,138L551,141L552,144L550,146L549,149L547,150L544,153L540,153L537,153L535,155L533,156L532,156L530,154L530,152L527,151L525,152L523,152L522,152L522,149L522,146L521,146L520,144L521,141L522,140L523,138L524,135L524,133L523,132L523,130L524,127L522,126L527,123L531,123L535,123L539,124L542,124L547,124L549,121L550,113L547,109L545,107L540,105L540,102L544,102L549,103L548,98L551,100L559,97L560,94L562,93L565,92L566,91L569,85L573,84L576,84L576,83L579,83L579,84L582,82L581,81L581,79L580,76L580,73L580,72L581,71L583,71L584,70L587,69L587,70L586,72L586,73L588,73L587,74L586,74L584,77L585,78L585,80L588,81L588,82L591,81L592,80L596,82L597,83L599,82L604,80L607,79L610,80L611,80L614,80L614,79L618,78L617,75L617,72L618,70L621,69L623,71L626,71L626,68L626,66L625,67L623,66L623,64L626,63L630,62L633,63L636,63L639,61L635,59L630,60L626,61L621,61L619,60L617,59L617,55L615,53L616,51L619,49L624,46L626,45L626,44L622,42L617,43L615,45L615,47L611,49L606,52L605,57L607,59L610,61L607,64L604,65L604,71L602,74L599,74L597,77L594,77L593,74L590,70L588,65L586,63L580,67L577,67L573,66L572,62L571,55L574,52L581,50L586,47L591,43L597,37L602,35L608,32L614,31L618,31L621,29L626,29L630,29L639,30L635,31L639,33L641,32L645,33L653,34L663,37L666,38L666,40L664,42L660,42L648,40L646,40L650,43L652,47L656,48L658,49L658,47L656,46L657,45L664,47L666,46L664,44L669,41L672,41L674,42L675,40L673,38L673,37L671,35L678,36L680,38L677,38L678,39L680,40L684,40L684,38L689,37L697,34L699,35L697,36L700,36L702,36L706,35L710,34L713,36L715,34L712,33L713,32L721,33L725,33L736,36L737,35L733,34L733,33L730,33L730,32L727,30L727,29L730,27L730,25L732,24L738,25L740,26L739,28L741,29L743,30L745,34L748,36L748,37L746,41L749,42L750,41L752,40L752,39L753,37L751,36L751,34L748,34L746,32L746,30L742,28L745,26L743,25L745,25L747,26L747,28L750,29L748,27L752,26L757,26L762,27L758,25L756,23L760,22L766,23L771,22L768,21L770,20L773,20L776,19L782,19L783,18L789,18L791,18L795,17L800,17L799,17L801,16L806,15L810,16L808,16L813,16L815,17L817,17L823,17L830,18L833,18L833,19L831,20L826,21L825,22L829,22L833,23L834,22L837,24L838,23L841,23L849,23L851,24L862,24L860,23L866,23L869,23L875,24L878,26L878,27L883,29L889,30L888,27L893,28L896,27L902,28L903,27L908,28L903,26L905,25L929,26L933,28L943,29L952,29L958,29L961,30L964,32L968,33L971,32L975,32L981,33L985,33L993,35L995,34L990,32L989,31L999,32L1004,32L1013,33L1019,34L1029,36L1040,39L1043,41L1046,41L1042,39L1050,40L1059,42ZM316,34L313,35L311,34L308,34L306,33L309,32L312,31L314,32L315,32L316,33ZM1007,28L1010,29L1008,30L1006,29ZM1007,28L1007,28L1009,28L1014,28L1015,29L1013,29L1010,29ZM330,33L327,35L333,33L334,35L331,37L332,39L337,37L341,35L344,32L347,32L351,32L353,34L352,35L348,36L349,38L347,39L340,41L336,42L334,41L332,42L327,45L326,46L321,48L317,48L313,49L311,51L308,52L302,54L296,58L292,61L289,64L292,65L291,68L290,71L295,70L299,72L301,73L302,75L305,76L307,77L311,77L314,78L312,81L310,85L310,89L312,93L315,91L319,87L321,82L320,80L326,78L331,75L334,73L336,71L336,68L334,65L340,61L341,58L344,53L346,53L351,54L353,54L356,53L358,54L360,56L360,57L364,57L363,60L361,64L363,65L364,67L369,65L374,61L377,60L377,63L378,67L379,71L377,74L380,76L381,78L385,79L387,80L386,83L388,83L389,85L387,89L384,90L382,92L376,93L371,96L365,97L359,96L355,96L351,96L347,99L342,101L335,106L330,110L333,109L341,104L349,101L353,100L355,102L351,105L350,109L350,112L353,114L359,114L364,109L363,112L364,114L359,116L351,119L347,120L342,123L340,123L341,120L348,116L343,116L340,117L339,118L335,120L331,122L327,123L324,126L323,128L323,131L324,131L324,129L325,130L324,131L322,132L320,132L318,133L316,133L314,133L311,134L316,134L317,134L312,136L309,136L310,135L308,136L309,137L307,140L303,143L304,142L303,142L302,141L302,143L303,144L302,145L300,147L297,151L299,148L298,146L299,142L298,144L297,147L295,146L297,148L296,152L296,154L295,158L292,161L288,163L285,165L283,166L281,167L280,169L275,172L272,174L270,177L268,180L268,183L268,187L268,191L268,193L268,198L267,201L266,203L264,206L263,207L262,206L262,204L261,203L260,199L259,195L259,193L261,190L261,188L259,184L258,183L254,185L253,185L252,183L250,182L246,182L243,182L241,182L239,183L239,184L238,186L239,187L238,187L237,187L235,188L233,187L231,185L228,185L226,184L223,185L220,186L216,189L212,191L209,194L207,196L206,199L206,201L206,203L203,207L202,210L200,217L199,219L199,222L199,224L199,228L200,231L201,234L201,237L205,238L206,240L210,239L212,238L215,237L218,236L220,234L222,232L223,227L224,226L227,225L231,224L234,224L236,223L237,224L236,227L234,230L232,233L233,233L232,236L230,239L229,238L229,239L229,240L228,242L228,243L227,245L228,245L227,248L226,249L225,249L224,251L225,252L225,251L226,252L227,252L228,251L229,251L230,251L231,252L233,251L234,251L235,250L236,251L237,251L238,251L238,250L240,251L241,251L242,252L242,253L244,254L244,255L244,256L244,257L244,259L243,260L242,262L242,265L242,266L241,268L241,269L240,271L240,272L239,273L239,275L240,275L241,278L242,280L243,282L244,284L244,285L246,285L247,286L249,286L251,284L253,283L254,282L256,282L256,283L258,283L260,284L261,285L262,287L264,287L267,283L269,283L269,281L270,277L272,275L275,275L275,274L278,274L281,271L282,270L285,268L286,268L287,270L286,271L285,272L283,273L284,275L284,278L282,281L283,285L285,284L286,281L285,279L285,275L290,273L290,271L291,269L292,273L295,273L297,276L297,277L300,277L304,277L306,279L309,280L311,278L311,277L316,277L320,277L317,278L318,280L321,281L323,283L324,287L326,287L327,288L329,290L331,293L331,296L333,296L335,298L336,300L340,301L341,300L344,300L348,301L349,302L352,303L356,307L356,309L357,309L358,312L360,321L362,321L362,325L359,329L361,330L367,331L367,336L370,333L375,335L381,338L383,341L382,343L387,342L394,345L399,344L405,349L410,354L413,356L416,356L417,357L419,364L419,367L418,375L417,378L412,385L410,391L407,395L406,395L406,399L407,408L406,416L406,419L405,421L405,427L402,434L402,438L400,441L399,443L395,443L390,445L388,447L384,449L380,453L378,457L378,461L379,463L379,468L379,470L377,473L375,481L373,485L371,487L370,491L369,494L368,497L365,499L362,498L360,499L357,497L354,497L352,495L352,497L357,501L358,504L360,506L361,508L359,514L355,516L349,517L345,516L347,519L347,522L348,524L347,526L344,527L340,525L339,526L341,530L344,532L345,530L347,533L345,534L343,536L344,541L344,543L341,543L340,545L340,548L345,551L348,552L349,555L346,558L346,562L344,564L344,566L347,570L350,572L349,572L346,572L345,573L343,574L345,577L343,577L339,576L334,574L329,572L327,569L327,567L324,564L320,558L319,554L321,551L315,549L317,546L315,539L319,540L317,532L314,531L315,536L313,535L311,529L309,521L310,518L307,514L305,509L306,509L306,502L306,495L305,488L302,481L302,477L300,471L301,466L299,456L298,447L297,436L295,428L294,421L289,418L289,416L281,411L274,406L270,403L268,399L269,397L265,391L260,382L256,372L254,370L253,366L250,363L247,361L248,358L246,354L247,350L250,347L251,343L251,341L249,343L247,341L248,340L247,335L248,335L249,331L250,328L250,326L252,325L255,323L254,322L256,321L256,319L256,317L258,317L260,313L261,311L260,310L261,307L260,302L261,301L261,297L260,294L258,292L258,290L259,288L258,288L257,286L256,285L254,285L253,287L252,288L251,289L250,290L252,292L251,293L250,294L248,294L248,291L247,292L246,291L246,289L244,289L243,289L242,289L242,290L241,289L239,288L239,287L239,286L239,285L238,284L237,283L236,282L235,281L235,280L235,281L234,282L233,281L232,280L232,279L232,278L232,276L231,276L232,275L231,273L230,271L229,269L228,268L226,266L227,265L227,266L228,265L227,264L226,263L226,264L224,264L222,264L221,263L219,263L218,262L216,261L214,261L212,260L211,258L208,252L206,251L203,249L201,250L198,252L196,252L194,251L191,250L188,248L185,247L182,245L179,242L179,241L177,241L173,239L172,237L169,234L168,231L168,229L169,228L169,227L170,226L171,224L170,222L170,220L170,218L168,213L166,209L165,206L163,204L162,203L164,200L162,199L161,197L162,193L160,193L159,191L158,188L158,187L158,183L158,180L159,178L157,176L156,176L155,175L153,177L153,179L152,183L152,185L153,188L154,189L154,191L154,194L155,195L155,197L156,199L156,203L156,206L156,208L156,210L157,210L158,213L159,215L158,216L156,217L156,214L154,212L152,209L151,208L152,205L153,202L151,201L150,199L149,199L149,198L147,197L146,194L148,194L150,192L151,190L149,187L148,185L148,183L148,180L148,176L148,172L149,169L148,167L147,166L147,165L145,165L144,164L141,163L141,162L142,160L141,155L142,149L143,148L142,147L142,143L143,140L143,137L146,134L148,130L150,127L154,123L160,115L164,110L165,106L166,104L167,104L170,105L169,109L171,108L173,104L174,101L171,97L171,96L166,94L168,91L170,88L168,87L171,84L170,81L171,79L171,78L170,77L172,73L172,71L174,67L172,67L167,67L165,66L163,62L161,62L158,61L154,61L150,59L149,58L145,59L142,61L141,61L136,62L132,63L128,64L131,62L136,59L141,58L141,57L135,59L130,61L123,63L123,65L117,67L112,69L107,70L105,71L98,73L95,75L89,76L88,76L84,77L79,78L75,79L69,81L69,80L75,78L79,77L85,75L89,75L92,73L99,71L100,70L104,69L108,67L112,65L108,66L107,65L104,66L105,65L102,66L104,64L99,65L97,65L100,63L102,62L102,61L97,62L97,60L96,59L99,57L99,56L103,54L108,52L112,51L114,51L115,51L120,50L121,50L125,49L126,48L126,47L130,46L128,46L124,47L122,47L121,47L117,47L114,46L115,45L115,43L120,42L129,41L131,41L128,42L134,42L134,40L133,39L134,38L133,37L131,36L135,34L140,34L145,33L148,32L153,31L156,30L163,29L165,29L171,28L174,29L173,30L175,29L179,29L178,30L181,30L184,30L188,31L193,31L194,32L198,31L201,32L203,32L207,33L209,34L211,34L215,33L219,32L223,33L228,32L233,31L233,32L236,31L238,30L240,31L241,33L246,31L244,33L248,33L250,32L253,32L255,33L260,34L263,34L265,34L267,36L262,37L266,38L273,37L276,37L277,38L281,37L280,36L283,35L286,35L288,35L290,35L290,37L294,36L297,38L301,37L305,37L306,36L309,35L312,36L309,39L313,36L315,37L319,34L318,32L317,31L320,29L325,27L328,27L329,28L329,31L326,32ZM282,24L279,25L286,24L287,26L292,24L293,25L292,27L295,26L296,24L298,24L300,24L302,25L301,27L299,29L302,30L305,31L304,33L299,33L300,34L298,35L293,34L290,34L287,34L281,35L273,35L269,35L269,34L267,33L264,34L264,32L266,31L270,31L274,31L277,31L273,30L268,30L264,30L264,29L271,28L267,28L264,28L268,26L271,25L280,24ZM306,23L302,25L300,23L302,23L305,23ZM374,24L374,25L371,25L369,25L366,25L365,25L364,24L364,23L366,23L371,23ZM349,24L350,25L354,24L361,23L363,25L361,26L367,26L370,25L374,26L376,27L376,28L381,28L382,29L387,30L389,31L389,34L384,35L388,37L392,37L394,40L398,40L395,42L388,45L386,44L384,41L380,42L379,43L380,45L383,46L383,47L383,50L381,52L378,51L373,49L375,52L376,54L376,55L369,53L365,52L363,50L364,49L361,48L359,46L358,47L350,48L348,46L352,44L357,44L363,44L363,43L365,41L370,39L371,37L368,35L363,34L366,34L364,32L362,32L361,31L359,32L354,32L345,32L341,31L337,30L336,30L340,28L336,28L338,26L342,24L346,23L353,23ZM317,23L320,23L324,23L321,24L323,25L320,27L315,28L313,28L313,27L309,25L310,25L314,25L313,24ZM911,24L907,24L902,24L901,24L902,23L905,22L910,23ZM332,25L328,27L325,26L326,24L327,23L329,22L332,22L337,22L341,22L336,24ZM261,28L252,29L253,28L249,27L251,26L255,24L260,23L259,22L268,21L271,22L277,22L278,22L280,23L276,24L268,25L262,27ZM922,20L921,21L917,21L911,20L910,19L915,19ZM337,20L334,21L331,21L329,20L331,19L335,19L337,20ZM907,19L908,20L899,20L895,21L889,20L888,18L891,18L897,18ZM329,17L330,18L329,19L326,20L322,20L319,20L321,19L317,19L319,18L321,18L325,17L329,17ZM305,18L305,18L307,18L310,18L309,19L306,20L298,20L290,21L287,21L294,20L282,20L280,20L286,18L289,17L294,18L297,19L301,19L300,17L303,17L305,17ZM704,30L703,30L694,30L693,29L688,28L687,27L690,26L689,25L693,23L691,23L695,21L694,20L699,19L706,18L714,17L718,17L722,16L724,17L723,18L715,19L708,20L702,22L700,24L697,26L698,28ZM339,16L341,17L346,17L347,17L345,18L348,18L349,19L352,19L355,19L359,19L364,19L368,19L370,19L370,20L367,21L363,21L361,21L353,21L348,21L345,21L339,20L340,19L341,18L339,18L335,17L332,17L334,16ZM290,15L288,17L285,17L282,17L277,18L273,18L270,18L276,17L283,15L286,15ZM342,15L341,15L337,15L341,15L342,15ZM304,15L299,16L296,15L299,15L303,14L306,15ZM619,15L614,16L610,15L612,15L610,14L615,14L616,14ZM307,14L304,14L300,14L301,14L304,13L305,13ZM338,14L335,15L333,14L334,13L337,13L338,13L340,14ZM329,14L329,15L326,15L322,14L317,14L320,13L318,13L319,13L323,13L328,13ZM806,14L794,15L796,13L797,12L799,13L806,13ZM604,12L612,13L606,14L605,15L603,15L602,17L599,17L594,16L596,15L592,15L588,13L586,12L592,12L594,12L597,12L598,11L601,11ZM620,11L625,11L622,12L615,12L608,12L604,12L602,11L609,11L612,11L615,11ZM679,11L676,11L674,11L671,12L669,11L670,11L665,11L669,10L672,10L673,11L674,10L676,10L680,11ZM793,13L788,13L781,13L777,12L774,11L771,11L776,10L780,10L786,11L792,12ZM362,12L364,12L360,13L355,14L350,14L346,14L344,13L345,13L347,12L343,12L341,12L341,11L343,11L345,10L347,10L352,10L354,11L358,11L361,11ZM409,8L415,8L419,8L423,8L423,9L417,9L411,9L409,10L414,10L408,10L404,11L399,12L394,12L392,12L385,13L388,13L386,13L387,14L384,14L380,15L378,15L374,16L378,16L378,17L370,18L365,17L358,18L354,17L350,17L351,16L355,16L356,15L357,15L363,15L361,14L357,14L360,13L364,13L366,12L363,12L363,11L369,11L371,11L375,11L370,11L362,11L359,10L357,10L355,9L359,9L361,9L366,9L370,8L373,8L375,9L377,8L380,8L384,8L391,8L392,8L399,8L404,8ZM502,7L516,8L511,9L503,9L490,9L491,9L499,9L506,9L511,9L512,9L510,10L516,10L527,9L533,9L535,10L525,11L524,11L516,11L521,11L518,12L516,13L516,15L518,16L514,16L510,17L514,18L514,20L512,20L514,22L509,22L511,23L510,23L507,24L503,24L506,25L505,26L501,25L499,26L503,26L505,28L506,30L501,30L499,29L497,28L497,30L494,31L500,31L504,31L496,33L488,35L480,36L478,36L474,37L470,40L463,42L461,42L457,43L453,44L450,46L449,48L447,50L441,52L441,55L439,57L436,61L432,61L429,58L423,58L421,56L421,53L419,49L418,47L420,45L418,42L420,40L419,39L423,36L428,35L430,34L431,32L428,33L426,33L424,33L421,32L422,31L424,29L426,29L431,30L428,29L426,28L423,28L422,27L426,25L425,24L424,23L423,21L421,20L421,19L416,18L411,18L405,18L399,18L397,17L394,16L400,16L405,16L395,15L391,15L392,14L401,13L411,12L412,12L406,11L409,11L417,10L421,10L420,9L426,9L433,9L440,9L442,9L449,8L454,9L457,9L461,9L456,9L457,8L465,8L473,8L476,7L484,7Z", "africa": "M693,353L692,360L692,362L694,364L694,366L693,369L693,370L693,372L694,376L696,380L697,382L697,384L697,389L697,393L697,401L698,403L696,407L695,410L692,413L689,415L685,417L680,423L679,424L676,427L675,428L674,432L676,435L676,438L676,439L677,439L676,444L676,446L676,447L676,449L674,451L671,452L667,455L665,457L665,459L666,459L666,461L664,465L664,469L663,471L660,473L659,474L658,476L657,479L654,482L650,487L648,489L645,491L641,493L639,493L639,495L637,494L635,495L631,494L629,495L628,494L624,496L621,497L619,499L618,499L616,497L615,497L614,495L614,496L613,494L613,492L612,489L613,488L613,484L611,480L610,476L610,476L607,470L605,466L603,463L603,458L602,455L601,448L601,442L600,439L599,437L597,433L595,428L595,424L592,420L591,416L591,413L592,409L593,404L593,402L594,398L595,396L597,392L598,390L599,386L599,384L598,382L597,379L596,376L596,375L597,373L596,368L595,365L593,362L594,361L593,359L592,355L589,350L585,345L583,341L581,336L581,334L582,332L582,329L583,325L582,324L584,319L584,315L583,311L581,310L580,308L579,308L579,306L576,308L574,308L573,309L570,309L568,306L567,302L564,299L561,299L558,299L555,299L552,300L546,303L544,305L541,306L537,305L536,305L533,304L531,304L526,305L524,306L520,308L519,308L518,308L515,306L511,302L508,299L506,296L505,296L502,294L500,291L500,289L499,286L498,283L496,281L495,280L494,279L494,277L493,276L492,275L491,273L489,273L488,271L488,270L487,269L487,268L487,264L487,262L486,258L484,257L486,256L488,252L489,250L488,247L489,245L490,240L490,235L490,233L490,230L489,228L488,226L488,224L488,222L490,221L491,218L491,216L492,213L495,210L496,209L497,206L497,204L499,201L501,199L504,194L504,194L506,193L509,192L512,189L514,188L517,184L517,178L518,174L519,172L521,169L525,166L527,165L530,160L531,157L534,157L536,159L539,159L542,160L544,160L547,157L551,157L553,155L556,153L562,153L568,152L569,153L573,151L576,151L577,152L580,152L583,150L586,151L586,153L589,151L589,152L587,154L587,156L588,157L588,161L586,164L586,166L588,166L589,168L590,169L594,171L596,170L599,171L603,173L605,177L608,178L613,180L617,182L618,181L620,179L619,175L620,173L622,171L625,170L629,171L631,173L632,173L633,174L636,175L637,176L642,176L645,177L649,179L651,179L653,178L654,177L657,176L660,177L661,179L662,178L665,179L667,179L669,178L671,185L672,186L671,188L671,191L670,194L669,194L668,193L666,191L663,184L663,185L665,189L667,194L670,201L672,204L673,207L677,212L676,213L676,216L681,220L681,221L683,226L682,227L683,232L685,238L686,239L688,241L691,246L692,251L694,253L699,258L701,261L704,263L705,265L707,267L708,268L708,270L705,271L707,273L708,274L709,276L711,278L713,278L716,277L720,276L723,274L725,274L726,273L728,273L730,273L731,272L733,272L735,270L736,270L736,271L736,274L736,277L736,279L735,284L733,290L731,296L728,303L725,309L721,316L717,320L712,325L708,329L704,335L703,337L702,338L700,340L699,343L698,343L697,346L696,348L695,352ZM730,392L731,394L732,398L732,404L733,406L732,408L732,410L731,407L730,408L730,412L730,414L729,415L728,419L726,425L724,432L721,441L719,447L717,453L714,454L710,456L709,455L706,453L705,451L705,446L704,443L704,439L705,436L707,435L707,433L709,429L710,426L709,424L709,421L709,417L710,414L711,411L713,410L715,409L716,409L718,409L720,406L723,403L724,400L724,398L725,399L728,395L728,392L729,390Z", "pts": {"Lagos": [561, 297.9], "Accra": [547.7, 302.4], "Dakar": [485, 257.2], "Kinshasa": [605.1, 352.7], "Nairobi": [685.2, 336.9], "Johannesburg": [649.3, 459.3], "Casablanca": [525.4, 167.5], "London": [554.8, 91.9], "Paris": [561.8, 102.2], "New York": [310, 135.9], "Toronto": [298, 123.4], "Dubai": [746.1, 206.4], "Berlin": [595.7, 88]}, "arcs": [{"from": "Lagos", "to": "London", "d": "M561,297.9 Q603.2,193.5 554.8,91.9"}, {"from": "Lagos", "to": "New York", "d": "M561,297.9 Q471.1,161.7 310,135.9"}, {"from": "Accra", "to": "Toronto", "d": "M547.7,302.4 Q462.2,158.0 298,123.4"}, {"from": "Accra", "to": "London", "d": "M547.7,302.4 Q504.9,195.6 554.8,91.9"}, {"from": "Dakar", "to": "Paris", "d": "M485,257.2 Q489.3,162.8 561.8,102.2"}, {"from": "Kinshasa", "to": "Paris", "d": "M605.1,352.7 Q638.6,217.9 561.8,102.2"}, {"from": "Nairobi", "to": "Dubai", "d": "M685.2,336.9 Q686.9,258.3 746.1,206.4"}, {"from": "Nairobi", "to": "London", "d": "M685.2,336.9 Q673.9,185.7 554.8,91.9"}, {"from": "Johannesburg", "to": "New York", "d": "M649.3,459.3 Q550.8,223.0 310,135.9"}, {"from": "Johannesburg", "to": "Berlin", "d": "M649.3,459.3 Q704.2,261.9 595.7,88"}, {"from": "Casablanca", "to": "Paris", "d": "M525.4,167.5 Q529.2,126.8 561.8,102.2"}], "origins": ["Lagos", "Accra", "Dakar", "Kinshasa", "Nairobi", "Johannesburg", "Casablanca"]};
const reachMap = () => {
  const O = new Set(WORLD.origins);
  const POS = {London:[-9,-7,"end"], Paris:[-9,12,"end"], Berlin:[9,-6,"start"], Toronto:[-9,-6,"end"], "New York":[-9,12,"end"], Dakar:[-9,4,"end"], Accra:[-9,10,"end"], Casablanca:[-9,4,"end"]};
  const lab = (name, [x,y]) => { const [dx,dy,a] = POS[name] || [9,4,"start"]; return `<text x="${x+dx}" y="${y+dy}" text-anchor="${a}">${name}</text>`; };
  return `<svg class="reach-svg" viewBox="0 0 ${WORLD.w} ${WORLD.h}" role="img" aria-label="Map tracing routes from Lagos, Accra, Dakar, Kinshasa, Nairobi, Johannesburg and Casablanca to London, Paris, Berlin, Dubai, New York and Toronto">
    <defs><pattern id="dotgrid" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="1.6" cy="1.6" r="1.25"/></pattern></defs>
    <path class="land" d="${WORLD.land}"/><path class="africa" d="${WORLD.africa}"/>
    ${WORLD.arcs.map((a,i) => `<path class="arc" pathLength="1" style="--d:${(i*0.14).toFixed(2)}s" d="${a.d}"/>`).join("")}
    ${Object.entries(WORLD.pts).map(([n,pt]) => `<g class="${O.has(n) ? "pt origin" : "pt dest"}"><circle cx="${pt[0]}" cy="${pt[1]}" r="${O.has(n) ? 4.5 : 3.2}"/>${O.has(n) ? `<circle class="ring" cx="${pt[0]}" cy="${pt[1]}" r="4.5"/>` : ""}${lab(n, pt)}</g>`).join("")}
  </svg>`;
};
const FRAMES = [
  {k:"digital-artist",   cap:"3D & digital art"},
  {k:"talent-portrait",  cap:"Portrait, new talent"},
  {k:"dj-booth",         cap:"Behind the decks"},
  {k:"festival-hands",   cap:"Festival night"}
];
const aboutOpen = () => `
<header class="ab-hero grain" aria-labelledby="ab-h">
  <div class="ab-light" aria-hidden="true"></div>
  <div class="wrap ab-wrap">
    <div class="ab-top k-label"><span>Index 01 — About</span><span>Music marketing &amp; creative growth</span></div>
    <div class="ab-stage">
      <h1 id="ab-h" class="ab-h" aria-label="Rooted in Africa. Built for the world.">
        <span class="ln" aria-hidden="true"><span>Rooted <em>in</em></span></span>
        <span class="ln l2" aria-hidden="true"><span>Africa.</span></span>
        <span class="ln" aria-hidden="true"><span>Built <em>for</em></span></span>
        <span class="ln l4" aria-hidden="true"><span>The world<b>.</b></span></span>
      </h1>
      <figure class="ab-plate p1">${img("singer-club","",false)}<figcaption class="k-label"><span>Pl. 01</span><span>On stage</span></figcaption></figure>
      <figure class="ab-plate p2">${img("studio-console","",false)}<figcaption class="k-label"><span>Pl. 02</span><span>The console</span></figcaption></figure>
    </div>
    <div class="ab-foot k-label"><span>Africa <i aria-hidden="true">→</i> World</span><span class="ab-coords">Africa → Europe → Americas</span><a class="scroll-ind" href="#about" data-scroll="ab-story"><i aria-hidden="true"></i>Read</a></div>
  </div>
</header>

<section class="ab-story" id="ab-story">
  <div class="wrap ab-story-grid">
    <p class="k-label ab-idx rv">01 — Who we are</p>
    <div class="ab-copy">
      <p class="ab-lead rv">Kaydulf Consults is a music marketing and creative growth agency championing independent artists, emerging talent, and forward-thinking record labels.</p>
      <p class="ab-body rv">Born from Africa's rich musical culture and driven by a global vision, we help artists turn <span>sound into identity</span>, <span>creativity into momentum</span>, and <span>music into movements</span> that travel beyond borders.</p>
      <blockquote class="ab-quote rv"><p>We believe great music deserves to be heard — regardless of where it comes from.</p></blockquote>
      <p class="ab-close rv"><span class="k-poster">From local roots to global recognition.</span><b class="k-poster">We build the bridge.</b></p>
    </div>
  </div>
  <div class="wrap ab-strip">${FRAMES.map((f,i) => `<figure class="frame f${i+1} rv">${img(f.k)}<figcaption class="k-label"><span>Fr. 0${i+1}</span><span>${esc(f.cap)}</span></figcaption></figure>`).join("")}</div>
</section>

<section class="ab-reach" aria-labelledby="reach-h">
  <div class="wrap reach-grid">
    <div class="reach-side rv">
      <p class="k-label reach-idx">02 — Origin &amp; reach</p>
      <h2 id="reach-h" class="k-poster">The sound starts here.<br><em>It travels everywhere.</em></h2>
      <p>The music begins in Lagos, Accra, Dakar, Kinshasa, Nairobi, Johannesburg and Casablanca. It finds audiences in London, Paris, Berlin, Dubai, New York and Toronto. We plan the route between them.</p>
      <dl class="reach-stats">${STATS.slice(0,3).map(([v,l]) => `<div><dt class="k-poster">${v}</dt><dd>${esc(l)}</dd></div>`).join("")}</dl>
    </div>
    <figure class="reach-map rv" id="reachMap">${reachMap()}<figcaption class="k-label"><span><i class="lg o"></i>Origin</span><span><i class="lg d"></i>Audience</span></figcaption></figure>
  </div>
</section>`;
const TICKER = ["Afrobeats","Amapiano","Afro-house","Alté","Highlife","Gengetone","Afro-soul","Afro-fusion","Gospel","Hip-hop & R&B"];

/* ---------- views ---------- */
const trackRow = s => `<a class="track" href="#service-${s.slug}"><span class="no">${s.no}</span><span><span class="t">${esc(s.title)}</span><span class="d" style="display:block">${esc(s.line)}</span></span><span class="len">${esc(s.time)}</span><span class="arr" aria-hidden="true">↗</span></a>`;
const tracklist = () => `<div class="sides">${SIDES.map(sd => `<div class="side side-img-wrap" id="side-${sd.id}"><figure class="side-fig">${img(SIDE_IMG[sd.id])}<figcaption><span class="k-label">${sd.name}</span><b class="k-poster">${sd.title}</b><span>${esc(sd.blurb)}</span></figcaption></figure><div class="side-body"><h3><span class="eyebrow">${sd.name}</span>${sd.title}</h3>${SERVICES.filter(s=>s.side===sd.id).map(trackRow).join("")}</div></div>`).join("")}</div>`;
const author = () => TEAM.find(m => m.name === "Solomon Kingsley");
const byline = () => { const a = author(); return `<div class="byline"><span class="mono" aria-hidden="true">${a.initials}</span><div><p class="by-name">${flag(a.country)}<span>By <a href="#about">${esc(a.name)}</a></span></p><p class="by-role">${esc(a.role)}</p></div></div>`; };
const noteCard = n => `<a class="note note-img" href="#note-${n.slug}"><span class="thumb">${img(NOTE_IMG[n.slug])}</span><span><span class="tag">${n.tag}</span><h3>${esc(n.title)}</h3><span class="rt">By ${esc(author().name)} · ${n.rt}</span></span></a>`;
const faqList = items => `<div class="faq">${items.map(([q,a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>`;
const stats = () => `<div class="stats">${STATS.map(([v,l]) => `<div class="stat"><b>${v}</b><span>${l}</span></div>`).join("")}</div>`;
const steps = () => `<div class="steps">${STEPS.map(([t,d],i) => `<div class="step"><span class="n">0${i+1}</span><h3>${t}</h3><p>${d}</p></div>`).join("")}</div>`;
const cta = () => `<section class="band cta-img grain">${img("festival-stage","cta-bg")}<div class="wrap cta"><div><p class="eyebrow">Start the conversation</p><h2 style="margin-top:14px">Ready to take your sound further?</h2></div><div class="btns"><a class="btn btn-gold" href="#book">Book a consultation</a><a class="btn btn-line" href="#contact">Send a message</a></div></div></section>`;
const PLATE_IMGS = new Set(["talent-portrait"]); // low-res or portrait photos shown as a framed plate instead of full-bleed
const IMG_POS = {"consult-studio":"80% 40%","city-lagos":"66% 50%","city-abuja":"62% 50%","city-london":"68% 50%","city-paris":"68% 50%"}; // where to aim the crop on narrow screens
const phead = (crumb, eyebrow, h1, lead, pic, vid) => `<header class="phead img grain${vid ? " has-vid" : ""}${PLATE_IMGS.has(pic) ? " plate-mode" : ""}"${IMG_POS[pic] ? ` style="--pos:${IMG_POS[pic]}"` : ""}>${img(pic || "club-crowd","ph-bg",false)}${vid ? `<video class="ph-vid" muted loop playsinline preload="none" aria-hidden="true" poster="media/${pic}.jpg"></video><button class="vid-toggle k-label ph-toggle" type="button" hidden>Pause video</button>` : ""}<div class="ph-shade" aria-hidden="true"></div><div class="wrap"><p class="crumbs"><a href="#home">Home</a> / ${crumb}</p><p class="eyebrow ph-eyebrow">${eyebrow}</p><h1 class="k-poster">${h1}</h1>${lead ? `<p class="lead">${lead}</p>` : ""}</div></header>`;

const V = {};
V.home = () => {
  const tick = TICKER.map(t => `<span class="k-poster">${t} <em>✦</em></span>`).join("");
  return `
<section class="hero2 grain" aria-label="Introduction">
  <div class="hero-media" aria-hidden="true"><img src="${MEDIA.heroPoster}" alt="" fetchpriority="high"><video id="heroVid" muted loop playsinline preload="none" poster="${MEDIA.heroPoster}"></video></div>
  <div class="hero-shade" aria-hidden="true"></div>
  <div class="hero-meta"><div class="wrap k-label"><span>Music marketing &amp; artist development</span><span class="right">Independent culture / Global impact</span></div></div>
  <div class="hero-inner"><div class="wrap">
    <h1 class="hero-drop" aria-label="Culture, music, discover. We move African music forward.">
      <span class="drops k-poster" aria-hidden="true"><span class="dw"><span>Culture</span></span><span class="dw hl"><span>Music</span></span><span class="dw outline"><span>Discover</span></span></span>
      <span class="hero-line" aria-hidden="true">We move African music forward.</span>
    </h1>
    <div class="hero-sub">
      <div><p class="tag">Independent artists. Bold campaigns. Culture beyond borders.</p><p class="small">Music marketing, artist strategy and creative positioning built to take African talent further.</p></div>
      <div class="hero-ctas"><a class="k-btn fill" href="#services">Explore what we do <span aria-hidden="true">→</span></a><a class="k-btn line" href="#contact">Work with us</a></div>
    </div>
  </div></div>
  <div class="hero-foot"><div class="wrap k-label">
    <span class="live">Available for new campaigns</span>
    <span class="hero-clocks" id="clocks" aria-label="Local times in our markets"></span>
    <span class="hero-tools"><button class="vid-toggle k-label" id="vidToggle" type="button" hidden>Pause video</button><a class="scroll-ind" href="#home" data-scroll="pos"><i aria-hidden="true"></i>Scroll</a></span>
  </div></div>
</section>

<div class="ticker" role="img" aria-label="Genres we work in: ${TICKER.join(", ")}"><div class="ticker-track" aria-hidden="true">${tick}${tick}</div></div>
<section style="padding-block:clamp(28px,5vw,48px) 0"><div class="wrap">${handledPromo("home")}</div></section>

<section class="pos" id="pos">
  <div class="wrap">
    <p class="k-label rv" style="color:var(--orange);margin-bottom:24px">Our position</p>
    <h2 class="pos-h k-poster rv"><span class="ln">The music is global.</span><span class="ln">The opportunity is <span class="hl">now.</span></span></h2>
    <div class="pos-grid">
      <div class="pos-copy rv">
        <p>African music has outgrown its regional borders. Afrobeats fills arenas in London, Amapiano plays in clubs from Johannesburg to New York, and Kenyan sounds travel on short-form video.</p>
        <p><strong>But attention is not a career.</strong> Artists still need clear positioning, a real strategy, consistent marketing and the right creative execution to turn a moment into lasting growth.</p>
        <p>That is the work we do, for independent artists and the labels behind them.</p>
        <p><a class="link-arrow" href="#about">Meet the team ↗</a></p>
      </div>
      <figure class="pos-fig rv">
        <img class="main" src="${MEDIA.posMain.src}" alt="${esc(MEDIA.posMain.alt)}" loading="lazy" width="1120" height="1400">
        <img class="inset" src="${MEDIA.posInset.src}" alt="${esc(MEDIA.posInset.alt)}" loading="lazy" width="1400" height="933">
        <figcaption class="cap k-label"><span>${MEDIA.posMain.cap}</span></figcaption>
      </figure>
    </div>
  </div>
</section>

<section class="work" aria-labelledby="work-h">
  <div class="wrap">
    <div class="work-head rv">
      <div><p class="k-label" style="color:var(--amber)">How we run campaigns</p><h2 id="work-h" class="k-poster">Campaigns built to travel.</h2></div>
      <p class="work-note">Four campaign formats we run most often. Each one is built from the services behind it.</p>
    </div>
    <div class="work-grid">${CAMPAIGNS.map((c,i) => `
      <a class="case rv" href="#${c.link}">
        <div class="case-img"><span class="num k-poster" aria-hidden="true">0${i+1}</span><img src="${c.img}" alt="${esc(c.alt)}" loading="lazy"></div>
        <div class="case-meta k-label"><span class="cat">${esc(c.cat)}</span></div>
        <h3>${esc(c.title)}</h3><p>${esc(c.desc)}</p>
        <span class="go k-label">View the approach <span aria-hidden="true">→</span></span>
      </a>`).join("")}
    </div>
  </div>
</section>

<section class="svc" aria-labelledby="svc-h">
  <div class="wrap">
    <div class="svc-head rv"><div><p class="k-label">What we do</p><h2 id="svc-h" class="k-poster">Eight ways we<br>move the music.</h2></div><a class="link-arrow" href="#services">Full service list ↗</a></div>
    <div class="svc-grid">
      <div class="svc-list" id="svcList">${HOME_SERVICES.map((v,i) => `
        <a class="svc-row${i===0?" on":""}" href="#${v.link}" data-i="${i}"><span class="n">0${i+1}</span><span><span class="t k-poster">${esc(v.t)}</span><span class="d" style="display:block">${esc(v.d)}</span></span><span class="a" aria-hidden="true">↗</span></a>`).join("")}
      </div>
      <figure class="svc-panel" aria-hidden="true"><div class="frame">${HOME_SERVICES.map((v,i) => `<img src="${v.img}" alt="" loading="lazy" class="${i===0?"on":""}">`).join("")}</div><figcaption class="k-label"><span id="svcCap">01 / ${esc(HOME_SERVICES[0].t)}</span><span>08</span></figcaption></figure>
    </div>
  </div>
</section>

<section class="culture grain" id="culture" style="background-image:url('${MEDIA.culturePoster}')" aria-label="Local sound, global movement">
  <video id="cultureVid" muted loop playsinline preload="none" aria-hidden="true"></video>
  <div class="wrap">
    <h2 class="k-poster rv"><span class="ln">Local sound.</span><span class="ln">Global movement.</span></h2>
    <p class="cap k-label"><span>Cultural dance, Nigeria</span></p>
  </div>
</section>

<section class="kr-cta grain" aria-labelledby="kr-h">
  <div class="kr-bg" aria-hidden="true"><div class="kr-eq">${Array.from({length:28},(_,i)=>`<i style="--i:${i}"></i>`).join("")}</div></div>
  <div class="wrap kr-grid">
    <div class="rv">
      <p class="k-label" style="color:var(--amber)">Kaydulf Radio · For artists</p>
      <h2 id="kr-h" class="k-poster"><span class="ln">Get your song</span><span class="ln">on <span class="hl">Kaydulf</span></span><span class="ln hl">Radio.</span></h2>
    </div>
    <div class="kr-side rv">
      <p>Every visitor to this site hears the Kaydulf Radio playlist, with a <strong>Stream it</strong> button straight to your fan link. Send us your song, and the team reviews every submission personally.</p>
      <ul class="kr-steps"><li><b>01</b>Upload your song, title and fan link</li><li><b>02</b>We listen and review, privately</li><li><b>03</b>Selected songs go on air across the site</li></ul>
      <div class="noise-acts"><a class="k-btn fill" href="#submit-music">Submit your music <span aria-hidden="true">→</span></a><span class="alt">Free · Every song is reviewed</span></div>
    </div>
  </div>
</section>

<section class="feat" id="featured" hidden aria-labelledby="feat-h">
  <div class="wrap">
    <div class="feat-head">
      <div><p class="k-label" style="color:var(--amber)">Featured on Kaydulf</p><h2 id="feat-h" class="k-poster">Press play.<br>Every play counts.</h2></div>
      <p class="feat-note">Songs from artists we champion, played through Spotify, YouTube and SoundCloud, so every play counts on their profile. Kaydulf Radio pauses while you listen and picks up again after.</p>
    </div>
    <div class="feat-grid" id="featGrid"></div>
    <p class="feat-cta"><a class="link-arrow" href="#submit-music">Are you an artist? Get featured ↗</a></p>
  </div>
</section>

<section class="fnotes">
  <div class="wrap fn-grid">
    <div class="rv"><p class="k-label">Insights</p><h2 class="k-poster">Field notes.</h2><p style="margin-top:16px;color:#5B544A;max-width:34ch">Practical guides on rights, releases, touring and sync from the Kaydulf team.</p><p style="margin-top:20px"><a class="link-arrow" href="#insights">All insights ↗</a></p></div>
    <div class="fn-list rv">${NOTES.map(n => `<a class="fn" href="#note-${n.slug}"><span class="k-label">${n.tag}</span><span><span class="t">${esc(n.title)}</span><span class="by">By ${esc(author().name)} · ${n.rt}</span></span><span aria-hidden="true">↗</span></a>`).join("")}</div>
  </div>
</section>

<section class="noise grain" aria-labelledby="noise-h">
  <div class="wrap">
    <h2 id="noise-h" class="k-poster rv"><span class="ln">Let's make</span><span class="ln">some <span class="hl">noise.</span></span></h2>
    <div class="noise-row rv">
      <p>Have a release, an artist, or an idea that deserves to go further? Let's build the campaign.</p>
      <div class="noise-acts"><a class="k-btn fill" href="#contact">Start a conversation <span aria-hidden="true">→</span></a><span class="alt">or <a href="#book">book a 30-minute call</a></span></div>
    </div>
  </div>
</section>`;
};

V.about = () => `${aboutOpen()}
<section class="band" id="team-sec"><div class="wrap">
  <div class="sec-head"><div><p class="eyebrow">The team</p><h2>The people behind the work.</h2></div><p class="lead" style="max-width:44ch">A results-driven team that works hands-on. We judge our work by what changes for the artist: releases delivered, audiences grown and deals closed.</p></div>
  <div class="team">${TEAM.map(m => `<div class="member"><span class="mono" aria-hidden="true">${m.initials}</span><div><h3 class="mname">${flag(m.country)}${esc(m.name)}</h3><p class="role">${esc(m.role)}</p><p>${esc(m.bio)}</p></div></div>`).join("")}</div>
</div></section>
<section><div class="wrap">
  <div class="sec-head"><div><p class="eyebrow">What we stand for</p><h2>Six principles we work by.</h2></div></div>
  <div class="values">${VALUES.map(([t,d]) => `<div class="value"><h3>${t}</h3><p>${d}</p></div>`).join("")}</div>
</div></section>
<section class="band"><div class="wrap">
  <div class="sec-head"><div><p class="eyebrow">How we work</p><h2>Four stages, every engagement.</h2></div><a class="link-arrow" href="#services">See services ↗</a></div>
  ${steps()}
</div></section>
${cta()}`;

V.services = () => `${phead("Services","Services","Everything an artist or label needs to go global.","Fourteen services arranged like a double LP. Side A builds the artist, Side B secures the business, Side C takes the music to new markets. Choose one, or let us combine them into a plan.", "festival-poster", MEDIA.servicesVideo)}
<section><div class="wrap">${tracklist()}</div></section>${cta()}`;

V.service = slug => {
  const i = SERVICES.findIndex(s => s.slug === slug); if (i < 0) return null;
  const s = SERVICES[i], sd = SIDES.find(x => x.id === s.side);
  const prev = SERVICES[(i - 1 + SERVICES.length) % SERVICES.length], next = SERVICES[(i + 1) % SERVICES.length];
  return `${phead(`<a href="#services">Services</a> / ${esc(s.title)}`, `${s.no} · ${sd.name}: ${sd.title}`, esc(s.title), esc(s.line), SERVICE_IMG[s.slug])}
<section><div class="wrap">
  <div class="detail">
    <div class="prose"><p>${esc(s.what)}</p><h2>What you get</h2><ul>${s.get.map(g=>`<li>${esc(g)}</li>`).join("")}</ul></div>
    <aside class="aside"><dl><div><dt>Best for</dt><dd>${esc(s.for)}</dd></div><div><dt>Typical timeline</dt><dd>${esc(s.time)}</dd></div><div><dt>Works well with</dt><dd>${SERVICES.filter(x=>x.side===s.side&&x.slug!==s.slug).slice(0,2).map(x=>`<a class="link-arrow" href="#service-${x.slug}">${esc(x.title)}</a>`).join("<br>")}</dd></div></dl>
      <a class="btn btn-gold" href="#book" data-service="${s.slug}">Book a consultation</a><a class="btn btn-line" href="#contact" data-interest="${esc(s.title)}">Ask a question</a></aside>
  </div>
  <nav class="pager" aria-label="More services"><a href="#service-${prev.slug}"><span>← Previous</span><b>${esc(prev.title)}</b></a><a class="next" href="#service-${next.slug}"><span>Next →</span><b>${esc(next.title)}</b></a></nav>
</div></section>`;
};

V.insights = () => `${phead("Insights","Insights","Field notes from the industry.","Practical guides on rights, releases, touring and sync for African artists and the teams around them.", PAGE_IMG.insights)}
<section><div class="wrap"><div class="notes">${NOTES.map(noteCard).join("")}</div></div></section>${cta()}`;

V.note = slug => {
  const i = NOTES.findIndex(n => n.slug === slug); if (i < 0) return null;
  const n = NOTES[i], next = NOTES[(i + 1) % NOTES.length];
  return `${phead(`<a href="#insights">Insights</a> / ${n.tag}`, `${n.tag} · ${n.rt}`, esc(n.title), "", NOTE_IMG[n.slug])}
<section><div class="wrap"><article class="article">${byline()}${n.body}${["release-rollout-checklist","single-rollout"].includes(n.slug) ? handledPromo("note") : ""}</article>
<nav class="pager" aria-label="More notes"><a href="#insights"><span>← Back</span><b>All notes</b></a><a class="next" href="#note-${next.slug}"><span>Next note →</span><b>${esc(next.title)}</b></a></nav></div></section>${cta()}`;
};


/* ---------- Handled: the WhatsApp release assistant for music managers (product page at /handled/) ---------- */
// Product name and links live ONLY here, so the name can be swapped (e.g. to "Tarskman") in one place.
const HANDLED = {
  name: "Handled",
  // false = pre-launch: every button opens the waitlist form below. Set to true once the two links below are real.
  live: false,
  // PLACEHOLDER — replace [HANDLED-SERVER] with the real sign-up server once it is live:
  signup: plan => `https://[HANDLED-SERVER]/signup?plan=${plan}`,
  // PLACEHOLDER — replace [HANDLED-WHATSAPP-NUMBER] with the WhatsApp number (digits only, with country code):
  whatsapp: "https://wa.me/[HANDLED-WHATSAPP-NUMBER]?text=new%20release"
};
const hdBtn = (plan, cls, label, wa) => HANDLED.live
  ? `<a class="btn ${cls}" href="${wa ? HANDLED.whatsapp : HANDLED.signup(plan)}" target="_blank" rel="noopener">${label}</a>`
  : `<a class="btn ${cls}" href="#handled" data-scroll="hdw" data-plan="${plan}">${label}</a>`;
const HANDLED_PLANS = [["starter","Starter","₦15,000","1 artist"],["manager","Manager","₦40,000","Up to 5 artists"],["label","Label","₦100,000","Up to 20 artists"]];
const handledPromo = (where) => `<aside class="hd-promo" style="margin:40px 0 8px;padding:28px 30px;border:1px solid var(--gold);border-radius:var(--radius);background:var(--panel)"><p class="eyebrow">New from Kaydulf Consults</p><h2 style="margin:8px 0 10px;font-size:clamp(22px,3vw,28px);line-height:1.15">${where === "note" ? "Run this rollout from WhatsApp." : `Your release, handled.`}</h2><p>${esc(HANDLED.name)} plans your rollout, chases your team on WhatsApp and runs your Meta ads, so you can focus on your artist.</p><a class="btn btn-gold" style="margin-top:16px" href="#handled">See ${esc(HANDLED.name)} →</a></aside>`;
V.handled = () => { const N = esc(HANDLED.name), ext = 'target="_blank" rel="noopener"';
  return `<style>
.hd-btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:26px}
.hd-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px}
.hd-grid .card h3{font-size:22px;margin:10px 0 10px}.hd-grid .card p{color:var(--muted);margin:0}
.hd-num{font:500 12px var(--mono);letter-spacing:.12em;color:var(--gold)}
.hd-steps{counter-reset:s;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px;list-style:none;padding:0;margin:0}
.hd-steps li{counter-increment:s;padding:22px 24px;border:1px solid var(--line);border-radius:var(--radius);background:var(--panel);font-weight:600;font-size:18px}
.hd-steps li::before{content:"0" counter(s);display:block;font:500 12px var(--mono);letter-spacing:.12em;color:var(--gold);margin-bottom:10px}
.hd-price{display:flex;flex-direction:column;gap:6px}.hd-price .amt{font:800 40px var(--display,inherit);line-height:1.05;margin:6px 0 0}.hd-price .per{color:var(--muted);font-size:14px}.hd-price .btn{margin-top:18px;align-self:flex-start}
.hd-price.hd-pop{border-color:var(--gold);box-shadow:0 0 0 1px var(--gold) inset}
.hd-ads{margin-top:18px}
.hd-sec{padding-block:clamp(36px,6vw,64px)}.hd-sec h2{margin:8px 0 22px}
.hd-foot{color:var(--muted);font-size:14px;margin-top:28px}
.hd-promo{margin:40px 0 8px;padding:28px 30px;border:1px solid var(--gold);border-radius:var(--radius);background:var(--panel)}.hd-promo h2{margin:8px 0 10px;font-size:26px}.hd-promo p{margin:0 0 16px}
</style>
${phead(N, `${N} · by Kaydulf Consults${HANDLED.live ? "" : " · Launching soon"}`, "Your release, handled.", `${N} plans your rollout, chases your team on WhatsApp and runs your Meta ads, so you can focus on your artist. A WhatsApp assistant for music managers. No app to download.`, "studio-console")}
<section class="hd-sec"><div class="wrap"><div class="hd-btns" style="margin-top:0">${HANDLED.live ? hdBtn("manager","btn-gold",`Join ${N}`) + hdBtn("manager","btn-line","Start on WhatsApp",true) : `${hdBtn("manager","btn-gold","Join the waitlist")}<a class="btn btn-line" href="#handled" data-scroll="hd-pricing">See pricing</a>`}</div>${HANDLED.live ? "" : `<p class="muted" style="margin-top:14px">${N} is launching soon. Join the waitlist and we'll message you as soon as your spot opens.</p>`}</div></section>
<section class="hd-sec" style="padding-top:0"><div class="wrap"><p class="eyebrow">What it does</p><h2>One chat for the whole release.</h2>
<div class="hd-grid">
 <div class="card"><span class="hd-num">01</span><h3>Release plan in minutes</h3><p>Send the release date and budget. Get the full rollout plan, built from the Kaydulf playbook.</p></div>
 <div class="card"><span class="hd-num">02</span><h3>Your team, chased for you</h3><p>Your designer, videographer, content creator and PR get WhatsApp reminders before each task is due. They reply "done" or send the file.</p></div>
 <div class="card"><span class="hd-num">03</span><h3>Royalties protected</h3><p>Distribution stays locked until the split sheet is signed.</p></div>
 <div class="card"><span class="hd-num">04</span><h3>Ads from the same chat</h3><p>Send your video, link, countries and budget, pay by Paystack link, and get Facebook and Instagram results every morning.</p></div>
</div></div></section>
<section class="hd-sec" style="padding-top:0"><div class="wrap"><p class="eyebrow">How it works</p><h2>Three steps to start.</h2>
<ol class="hd-steps"><li>Sign up and pay.</li><li>Save the ${N} WhatsApp number.</li><li>Send "new release".</li></ol></div></section>
<section class="hd-sec" style="padding-top:0" id="hd-pricing"><div class="wrap"><p class="eyebrow">Pricing</p><h2>Simple monthly plans.</h2><p class="muted" style="margin:-8px 0 22px">Paid monthly through Paystack. Cancel any time.${HANDLED.live ? "" : " Prices at launch."}</p>
<div class="hd-grid">${HANDLED_PLANS.map(([id, name, amt, who]) => `<div class="card hd-price${id === "manager" ? " hd-pop" : ""}"><span class="hd-num">${esc(name)}${id === "manager" ? " · Most popular" : ""}</span><p class="amt">${amt}</p><span class="per">per month · ${esc(who)}</span>${hdBtn(id, id === "manager" ? "btn-gold" : "btn-line", HANDLED.live ? `Choose ${esc(name)}` : "Join the waitlist")}</div>`).join("")}</div>
<div class="card hd-ads"><span class="hd-num">Ads</span><p style="margin:8px 0 0"><strong>Your ad budget plus a 15% Kaydulf fee per campaign.</strong> The Kaydulf team checks every ad before it goes to Meta.</p></div></div></section>
${HANDLED.live ? "" : `<section class="hd-sec" id="hdw" style="padding-top:0"><div class="wrap form-grid">
 <div><p class="eyebrow">Waitlist</p><h2>Be first on ${N}.</h2><p class="muted">We're opening ${N} to managers and labels in small groups. Leave your details and we'll message you on WhatsApp or email when your spot is ready. No payment now.</p>
  <div class="facts"><div><b>Free to join</b><span>You only pay when you choose a plan at launch.</span></div><div><b>Private</b><span>Only the Kaydulf team sees your details. We'll only contact you about ${N}.</span></div></div></div>
 <div class="card" id="hdwCard"><form id="hdwForm" novalidate><p hidden><label>Leave empty <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
  <div class="row2"><div class="field"><label for="w-name">Your name</label><input id="w-name" name="name" required maxlength="80" autocomplete="name"><span class="errmsg"></span></div>
  <div class="field"><label for="w-co">Management company or label <span class="opt">(optional)</span></label><input id="w-co" name="company" maxlength="100"><span class="errmsg"></span></div></div>
  <div class="row2"><div class="field"><label for="w-email">Email</label><input id="w-email" name="email" type="email" required autocomplete="email"><span class="errmsg"></span></div>
  <div class="field"><label for="w-wa">WhatsApp number <span class="opt">(optional)</span></label><input id="w-wa" name="whatsapp" type="tel" maxlength="40" autocomplete="tel" placeholder="+234 …"><span class="errmsg"></span></div></div>
  <div class="row2"><div class="field"><label for="w-role">You are</label><select id="w-role" name="role" required><option value="">Choose one</option><option>Artist manager</option><option>Record label</option><option>Independent artist</option><option>Other</option></select><span class="errmsg"></span></div>
  <div class="field"><label for="w-plan">Plan you're interested in</label><select id="w-plan" name="plan">${HANDLED_PLANS.map(([id, nm, amt, who]) => `<option value="${id}"${id === "manager" ? " selected" : ""}>${esc(nm)} · ${amt}/mo</option>`).join("")}<option value="unsure">Not sure yet</option></select></div></div>
  <button class="btn btn-gold" type="submit">Join the waitlist</button>
  <p class="tzline" id="hdwNote" aria-live="polite"></p>
 </form></div></div></section>`}
<section class="hd-sec" style="padding-top:0"><div class="wrap"><p class="eyebrow">Questions</p><h2>Good to know.</h2>
${faqList([["Do my team need to sign up?","No. You add them by phone number, and they just use WhatsApp."],["Who approves the ads?","The Kaydulf team checks every ad before it goes to Meta."],["Can I cancel?","Yes, any time."]])}
${HANDLED.live ? `<div class="hd-btns">${hdBtn("manager","btn-gold",`Join ${N}`)}${hdBtn("manager","btn-line","Start on WhatsApp",true)}</div>` : ""}
<p class="hd-foot">${N} is a product of Kaydulf Consults.</p></div></section>`; };

function wireHandled(){
  document.querySelectorAll('a[data-plan]').forEach(a => a.addEventListener("click", () => { const sel = document.getElementById("w-plan"); if (sel && a.dataset.plan) sel.value = a.dataset.plan; setTimeout(() => document.getElementById("w-name")?.focus({preventScroll:true}), 600); }));
  const f = document.getElementById("hdwForm"); if (!f) return; const note = document.getElementById("hdwNote");
  f.addEventListener("input", e => { if (e.target.closest(".field.err") && e.target.id) setErr(e.target, ""); });
  f.addEventListener("submit", e => {
    e.preventDefault(); if (f["bot-field"].value) return; let bad = null;
    const chk = (el, ok, msg) => { setErr(el, ok ? "" : msg); if (!ok && !bad) bad = el; };
    chk(f.name, f.name.value.trim(), "Enter your name.");
    chk(f.email, isEmail(f.email.value.trim()), "Enter an email address like name@example.com.");
    chk(f.role, f.role.value, "Choose what describes you best.");
    if (bad) { bad.focus(); return; }
    if (!PATH_MODE) { note.textContent = "Sending works on kaydulfconsults.com, not in this preview."; return; }
    const btn = f.querySelector('button[type="submit"]'); btn.disabled = true; btn.textContent = "Sending…";
    const fd = new FormData(); ["name","company","email","whatsapp","role","plan","bot-field"].forEach(k => fd.append(k, f[k].value.trim()));
    fetch("/api/waitlist", {method:"POST", body:fd}).then(r => r.json().catch(() => ({})).then(j => [r, j])).then(([r, j]) => {
      if (r.ok && j.ok) {
        const cfg = window.KDF_FORM, val = k => f[k].value.trim() || "-";
        if (cfg && cfg.type === "web3forms") fetch("https://api.web3forms.com/submit", {method:"POST", headers:{"Content-Type":"application/json","Accept":"application/json"}, body: JSON.stringify({access_key: cfg.key, subject:`${HANDLED.name} waitlist: ${val("name")} (${val("plan")})`, from_name:`Kaydulf ${HANDLED.name}`, replyto:val("email"), reference:j.id, name:val("name"), company:val("company"), email:val("email"), whatsapp:val("whatsapp"), role:val("role"), plan:val("plan")})}).catch(() => {});
        const card = document.getElementById("hdwCard");
        card.innerHTML = `<div class="done" role="status"><p class="eyebrow">You're on the list</p><h2>Thanks, ${esc(f.name.value.trim())}.</h2><p class="muted">We'll message you at ${esc(f.email.value.trim())} as soon as your ${esc(HANDLED.name)} spot opens. Your reference: <strong>${esc(j.id)}</strong></p></div>`;
        showCard(card);
      } else { btn.disabled = false; btn.textContent = "Join the waitlist"; note.textContent = {fields:"Some details are missing. Check the form and try again.", busy:"Please wait a minute before trying again.", full:"The waitlist is full right now. Please try again in a few days."}[j.error] || "That didn't go through. Check your connection and try again."; }
    }).catch(() => { btn.disabled = false; btn.textContent = "Join the waitlist"; note.textContent = "That didn't go through. Check your connection and try again."; });
  });
}

V.faq = () => `${phead("FAQ","FAQ","Questions, answered plainly.","Still unsure? Send us a note and we'll reply personally within one business day.", PAGE_IMG.faq)}
<section><div class="wrap faq-grid"><div>${faqList(FAQ)}<p style="margin-top:32px"><a class="btn btn-line" href="#contact">Ask another question</a></p></div><figure class="side-photo">${img("singer-red")}<figcaption class="k-label">Every question, answered by a person</figcaption></figure></div></section>${cta()}`;

const emailBlock = `<div class="copyrow"><span class="addr" id="addr">${EMAIL}</span><button class="btn btn-line btn-sm" type="button" data-copy="${EMAIL}">Copy address</button></div>`;

V.contact = () => `${phead("Contact","Contact","Let's start a conversation.","Tell us about your music, your roster or your label. We reply personally within one business day.", PAGE_IMG.contact)}
<section><div class="wrap form-grid">
  <div><h2 style="font-size:28px">Reach us directly</h2><div class="facts"><div><b>Email</b><span>${EMAIL}</span></div><div><b>Instagram</b><a class="link-arrow" href="${IG}" target="_blank" rel="noopener">@kaydulfconsults ↗</a></div><div><b>Meetings</b><span>Worldwide, by video or in person</span></div><div><b>Replies</b><span>Within one business day</span></div></div>
  <p class="muted" style="margin-top:28px">Prefer to talk? <a class="link-arrow" href="#book">Book a 30-minute consultation</a></p><figure class="side-photo short">${img("festival-hands")}</figure></div>
  <div class="card" id="contactCard">
    <form id="contactForm" novalidate><p hidden><label>Leave empty <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
      <div class="row2"><div class="field"><label for="c-first">First name</label><input id="c-first" name="first" autocomplete="given-name" required><span class="errmsg"></span></div>
      <div class="field"><label for="c-last">Last name</label><input id="c-last" name="last" autocomplete="family-name" required><span class="errmsg"></span></div></div>
      <div class="row2"><div class="field"><label for="c-email">Email</label><input id="c-email" name="email" type="email" autocomplete="email" required><span class="errmsg"></span></div>
      <div class="field"><label for="c-company">Artist or company name <span class="opt">(optional)</span></label><input id="c-company" name="company" autocomplete="organization"></div></div>
      <div class="field"><label for="c-interest">What do you need help with?</label><select id="c-interest" name="interest" required><option value="">Choose a service</option>${SERVICES.map(s=>`<option>${esc(s.title)}</option>`).join("")}<option>Something else</option></select><span class="errmsg"></span></div>
      <div class="field"><label for="c-msg">Tell us about your music or roster</label><textarea id="c-msg" name="message" required placeholder="Where you are now, what you're working on and what you want to happen next."></textarea><span class="errmsg"></span></div>
      <button class="btn btn-gold" type="submit">Prepare my message</button>
    </form>
  </div>
</div></section>`;

/* booking helpers */
const tzOffset = (ts, tz) => { const p = Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:tz,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"}).formatToParts(new Date(ts)).map(x=>[x.type,x.value])); return Date.UTC(+p.year,+p.month-1,+p.day,+p.hour%24,+p.minute,+p.second) - ts; };
const parisDate = (y,m,d,h) => { const g = Date.UTC(y,m,d,h); return new Date(g - tzOffset(g,"Africa/Lagos")); };
const parisYMD = date => { const p = Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"Africa/Lagos",year:"numeric",month:"2-digit",day:"2-digit",weekday:"short"}).formatToParts(date).map(x=>[x.type,x.value])); return {y:+p.year,m:+p.month-1,d:+p.day,wd:p.weekday}; };
const CAL_MAX_DAYS = 366;  // how far ahead people can book (one year)
let calMonth = 0;          // 0 = this month
let BOOKED = new Set();    // "YYYY-MM-DD" days already taken; loaded from /booking/blocked.json on the live site
function renderCal(){
  const box = document.getElementById("cal"); if (!box) return;
  const today = parisYMD(new Date());
  const t0 = Date.UTC(today.y, today.m, today.d), lastOk = t0 + CAL_MAX_DAYS * 86400000;
  const first = new Date(Date.UTC(today.y, today.m + calMonth, 1));
  const y = first.getUTCFullYear(), m = first.getUTCMonth(), dim = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  const lead = (first.getUTCDay() + 6) % 7;  // Monday first
  const picked = (document.querySelector('#cal input[name="day"]:checked') || {}).value || box.dataset.picked || "";
  const maxMonth = (() => { const l = new Date(lastOk); return (l.getUTCFullYear() - today.y) * 12 + l.getUTCMonth() - today.m; })();
  let cells = "";
  for (let i = 0; i < lead; i++) cells += '<span class="cal-blank" aria-hidden="true"></span>';
  for (let d = 1; d <= dim; d++) {
    const t = Date.UTC(y, m, d), wd = new Date(t).getUTCDay(), val = `${y}-${m}-${d}`, id = `b-day-${y}-${m}-${d}`;
    const iso = `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    if (t > t0 && t <= lastOk && wd !== 0 && wd !== 6 && BOOKED.has(iso)) { cells += `<span class="cal-off cal-booked" title="Booked" aria-label="${d}, booked">${d}</span>`; continue; }
    const ok = t > t0 && t <= lastOk && wd !== 0 && wd !== 6;
    const label = new Date(t).toLocaleDateString("en-GB", {weekday:"long", day:"numeric", month:"long", timeZone:"UTC"});
    cells += ok ? `<input type="radio" name="day" id="${id}" value="${val}"${val === picked ? " checked" : ""}><label for="${id}" aria-label="${label}">${d}</label>`
                : `<span class="cal-off" aria-hidden="true">${d}</span>`;
  }
  if (calMonth === 0 && !cells.includes('type="radio"')) { calMonth = 1; return renderCal(); }  // nothing left this month: open next month
  const title = first.toLocaleDateString("en-GB", {month:"long", year:"numeric", timeZone:"UTC"});
  box.innerHTML = `<div class="cal-head"><button type="button" class="cal-nav" data-cal="-1" aria-label="Previous month" ${calMonth <= 0 ? "disabled" : ""}>‹</button><b>${title}</b><button type="button" class="cal-nav" data-cal="1" aria-label="Next month" ${calMonth >= maxMonth ? "disabled" : ""}>›</button></div>
  <div class="cal-grid"><span class="cal-wd">Mon</span><span class="cal-wd">Tue</span><span class="cal-wd">Wed</span><span class="cal-wd">Thu</span><span class="cal-wd">Fri</span><span class="cal-wd">Sat</span><span class="cal-wd">Sun</span>${cells}</div>
  <p class="tzline cal-legend"><span><i class="lg-free"></i>Available</span><span><i class="lg-booked"></i>Booked</span><span>Weekdays, up to a year ahead</span></p>`;
  box.dataset.picked = picked;
  box.querySelectorAll(".cal-nav").forEach(b => b.addEventListener("click", () => { calMonth += +b.dataset.cal; renderCal(); }));
}
function nextWeekdays(n){ const out=[]; let t=Date.now()+86400000; while(out.length<n){ const k=parisYMD(new Date(t)); if(k.wd!=="Sat"&&k.wd!=="Sun") out.push(k); t+=86400000; } return out; }
const SLOTS = [10,11,14,15,16,17];
const localTZ = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone; } catch(e){ return ""; } })();

V.book = pre => {
  return `${phead(`Book`,"Book a consultation","A private session with a senior music advisor.","Thirty minutes, confidential, no obligation. Tell us about your music and we'll give you an honest view of how to move it forward.", PAGE_IMG.book)}
<section><div class="wrap form-grid">
  <div><h2 style="font-size:28px">What to expect</h2>
    <div class="facts"><div><b>Length</b><span>30 minutes</span></div><div><b>Format</b><span>Video or phone, wherever you are</span></div><div><b>Privacy</b><span>NDA on request</span></div></div>
    <div class="format" style="margin-top:28px"><span class="meta">You leave with</span><ul><li>A clear read on where your career stands and what's missing</li><li>Moves you can make this quarter</li><li>An honest answer on whether to work with us</li></ul></div>
    ${howto("book","How to book a consultation")}
  </div>
  <div class="card" id="bookCard">
    <form id="bookForm" novalidate><p hidden><label>Leave empty <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
      <fieldset class="field"><legend>You are</legend><div class="pick">${["Artist","Producer or songwriter","Label","Brand or partner"].map((t,i)=>`<input type="radio" name="who" id="b-who-${i}" value="${t}" ${i===0?"checked":""}><label for="b-who-${i}">${t}</label>`).join("")}</div></fieldset>
      <div class="field"><label for="b-topic">Main topic</label><select id="b-topic" name="topic">${SERVICES.map(s=>`<option value="${s.slug}" ${pre===s.slug?"selected":""}>${esc(s.title)}</option>`).join("")}<option value="other">Not sure yet</option></select></div>
      <fieldset class="field" id="b-day-f"><legend>Preferred day</legend><div class="cal" id="cal"><p class="tzline">Loading available days…</p></div><span class="errmsg"></span></fieldset>
      <fieldset class="field" id="b-time-f"><legend>Preferred time (West Africa Time)</legend><div class="pick" id="slots"><span class="tzline">Choose a day first.</span></div><span class="errmsg"></span></fieldset>
      <div class="row2"><div class="field"><label for="b-name">Full name</label><input id="b-name" name="name" autocomplete="name" required><span class="errmsg"></span></div>
      <div class="field"><label for="b-email">Email</label><input id="b-email" name="email" type="email" autocomplete="email" required><span class="errmsg"></span></div></div>
      <div class="field"><label for="b-link">Link to your music <span class="opt">(optional)</span></label><input id="b-link" name="link" type="url" placeholder="Spotify, Audiomack, SoundCloud or a private link"><span class="errmsg"></span></div>
      <div class="field"><label for="b-msg">What's on your mind? <span class="opt">(optional)</span></label><textarea id="b-msg" name="message" placeholder="A release coming up, a contract to review, a market you want to reach..."></textarea></div>
      <button class="btn btn-gold" type="submit">Request this time</button>
      <p class="tzline">We reply within one business day to confirm or offer two alternatives.</p>
    </form>
  </div>
</div></section>`;
};



const HOWTO_V = {"submit": "4fc5ab99", "book": "04a50759", "shows": "17482d1b"};  // changes whenever a video is re-recorded, so phones fetch the new one
const howto = (name, label) => `<figure class="howto"><div class="phone"><video class="howto-vid" muted loop playsinline preload="none" poster="media/howto/${name}-poster.jpg?v=${HOWTO_V[name]}" aria-label="${esc(label)}"><source src="media/howto/${name}.webm?v=${HOWTO_V[name]}" type="video/webm"><source src="media/howto/${name}.mp4?v=${HOWTO_V[name]}" type="video/mp4"></video><button class="howto-btn k-label" type="button" aria-label="Play demo">▶ Watch</button></div><figcaption class="k-label">${esc(label)} · 30 sec</figcaption></figure>`;
function initHowto(){
  document.querySelectorAll(".howto").forEach(f => {
    const v = f.querySelector("video"), btn = f.querySelector(".howto-btn");
    const start = () => { const p = v.play(); if (p && p.then) p.then(() => f.classList.add("playing"), () => {}); };
    btn.addEventListener("click", () => { if (v.paused) start(); else { v.pause(); f.classList.remove("playing"); } });
    v.addEventListener("click", () => { if (v.paused) start(); else { v.pause(); f.classList.remove("playing"); } });
    if (reduceMotion() || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) start(); else if (!v.paused) { v.pause(); f.classList.remove("playing"); } }), {threshold:.5});
    io.observe(f);
  });
}

const RADIO_MAX_MB = 24;
// Streaming links we can play with an official player (and detect play/pause/end on).
function parseStream(u){
  try { const x = new URL(String(u).trim()); const h = x.hostname.replace(/^www\.|^m\./, "");
    if (h === "open.spotify.com") { const m = x.pathname.match(/\/(track|album|playlist)\/([A-Za-z0-9]{10,})/); if (m) return {platform:"spotify", kind:m[1], id:m[2]}; }
    if (h === "youtu.be") { const id = x.pathname.slice(1).split("/")[0]; if (/^[\w-]{11}$/.test(id)) return {platform:"youtube", id}; }
    if (h === "youtube.com" || h === "music.youtube.com") { const id = x.searchParams.get("v") || (x.pathname.match(/\/(?:shorts|embed|live)\/([\w-]{11})/) || [])[1]; if (id && /^[\w-]{11}$/.test(id)) return {platform:"youtube", id}; }
    if (h === "soundcloud.com" || h === "on.soundcloud.com") { if (x.pathname.split("/").filter(Boolean).length >= 1) return {platform:"soundcloud", url:x.origin + x.pathname}; }
  } catch(e) {}
  return null;
}
V["submit-music"] = () => `${phead("Submit music","Kaydulf Radio","Submit your song to Kaydulf Radio.","Artists and labels can send songs for the Kaydulf Radio playlist that plays across this website. Every song is reviewed before it goes on air.", "singer-mic")}
<section><div class="wrap form-grid">
  <div><h2 style="font-size:28px">How it works</h2>
    <div class="facts"><div><b>1. Send</b><span>Upload your song file, or just send a Spotify, YouTube or SoundCloud link.</span></div><div><b>2. Review</b><span>The Kaydulf team listens and picks songs for the playlist.</span></div><div><b>3. On air</b><span>Files play on Kaydulf Radio. Links are featured on the homepage through the official player, so every play counts on your profile.</span></div></div>
    <p class="muted" style="margin-top:28px">Submissions are free and private. Only the Kaydulf team can hear or see what you send.</p>
    ${howto("submit","How to submit your song")}
  </div>
  <div class="card" id="subCard">
    <form id="subForm" novalidate><p hidden><label>Leave empty <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
      <div class="row2"><div class="field"><label for="s-artist">Artist name</label><input id="s-artist" name="artist" required placeholder="As it should appear, e.g. Biglans ft Shoday"><span class="errmsg"></span></div>
      <div class="field"><label for="s-title">Song title</label><input id="s-title" name="title" required><span class="errmsg"></span></div></div>
      <fieldset class="field"><legend>How do you want to send it?</legend><div class="pick" id="s-mode"><input type="radio" name="mode" id="s-mode-file" value="file" checked><label for="s-mode-file">Upload the song file</label><input type="radio" name="mode" id="s-mode-link" value="link"><label for="s-mode-link">Just send a link</label></div>
        <p class="tzline" id="s-mode-note">Files play on Kaydulf Radio, which plays automatically across the site.</p></fieldset>
      <div class="field"><label for="s-link" id="s-link-label">Fan / streaming link <span class="opt">(optional)</span></label><input id="s-link" name="link" type="url" placeholder="Spotify, Audiomack, Boomplay, YouTube or a smart link"><span class="errmsg"></span></div>
      <div class="field"><label for="s-email">Your email</label><input id="s-email" name="email" type="email" autocomplete="email" required><span class="errmsg"></span></div>
      <div class="field" id="s-file-f"><label for="s-file">Song file <span class="opt">(MP3, WAV or M4A, up to ${RADIO_MAX_MB} MB)</span></label><input id="s-file" name="file" type="file" accept=".mp3,.wav,.m4a,audio/mpeg,audio/wav,audio/x-wav,audio/mp4" required><span class="errmsg"></span></div>
      <div class="field"><label class="consent" for="s-age" style="display:flex;gap:10px;align-items:flex-start;text-transform:none;letter-spacing:0;font:400 15px/1.45 var(--body);color:var(--fg)"><input id="s-age" name="age" type="checkbox" required style="width:20px;min-height:20px;margin-top:2px;flex:none"> I am 18 or older, or my parent or guardian has agreed to this.</label><span class="errmsg"></span></div>
      <div class="field"><label class="consent" for="s-consent" style="display:flex;gap:10px;align-items:flex-start;text-transform:none;letter-spacing:0;font:400 15px/1.45 var(--body);color:var(--fg)"><input id="s-consent" name="consent" type="checkbox" required style="width:20px;min-height:20px;margin-top:2px;flex:none"> I own this song, or have permission from its owners, for it to play on Kaydulf Radio on kaydulfconsults.com.</label><span class="errmsg"></span></div>
      <div class="upbar" id="upbar" hidden><i id="upfill"></i></div>
      <button class="btn btn-gold" type="submit">Send my song</button>
      <p class="tzline" id="subNote" aria-live="polite"></p>
    </form>
  </div>
</div></section>`;
function wireSubmit(){
  const f = document.getElementById("subForm"); if (!f) return;
  const note = document.getElementById("subNote"), bar = document.getElementById("upbar"), fill = document.getElementById("upfill");
  f.addEventListener("input", e => { if (e.target.closest(".field.err") && e.target.id) setErr(e.target, ""); });
  const setMode = () => {
    const lm = f.mode.value === "link";
    document.getElementById("s-file-f").hidden = lm; f.file.required = !lm;
    document.getElementById("s-link-label").innerHTML = lm ? 'Spotify, YouTube or SoundCloud link' : 'Fan / streaming link <span class="opt">(optional)</span>';
    f.link.placeholder = lm ? "https://open.spotify.com/track/…  or  https://youtu.be/…" : "Spotify, Audiomack, Boomplay, YouTube or a smart link";
    document.getElementById("s-mode-note").textContent = lm ? "No file needed. Your song is featured on the site through the official player, so plays count on your profile." : "Files play on Kaydulf Radio, which plays automatically across the site.";
    f.querySelector('button[type="submit"]').textContent = lm ? "Send my link" : "Send my song";
    setErr(f.link, "");
  };
  f.querySelectorAll('input[name="mode"]').forEach(r => r.addEventListener("change", setMode));
  f.addEventListener("submit", e => {
    e.preventDefault(); if (f["bot-field"].value) return; let bad = null;
    const chk = (el, ok, msg) => { setErr(el, ok ? "" : msg); if (!ok && !bad) bad = el; };
    const linkMode = f.mode.value === "link";
    const file = f.file.files[0], link = f.link.value.trim();
    chk(f.artist, f.artist.value.trim(), "Enter the artist name.");
    chk(f.title, f.title.value.trim(), "Enter the song title.");
    if (linkMode) chk(f.link, parseStream(link), "Paste a Spotify, YouTube or SoundCloud link to the song.");
    else chk(f.link, !link || /^https?:\/\/\S+\.\S+/.test(link), "Enter a full link starting with https://");
    chk(f.email, isEmail(f.email.value.trim()), "Enter an email address like name@example.com.");
    if (!linkMode) chk(f.file, file && /\.(mp3|wav|m4a)$/i.test(file.name) && file.size <= RADIO_MAX_MB * 1048576, file ? `Choose an MP3, WAV or M4A file up to ${RADIO_MAX_MB} MB.` : "Choose your song file.");
    chk(f.consent, f.consent.checked, "Please confirm you have the rights to this song.");
    chk(f.age, f.age.checked, "Please confirm you are 18 or older, or have a parent or guardian's permission.");
    if (bad) { bad.focus(); return; }
    if (!PATH_MODE) { note.textContent = "Uploads work on kaydulfconsults.com, not in this preview."; return; }
    const btn = f.querySelector('button[type="submit"]'); btn.disabled = true; btn.textContent = linkMode ? "Sending…" : "Uploading…"; bar.hidden = linkMode; fill.style.width = "0%";
    const fd = new FormData(); ["artist","title","link","email"].forEach(k => fd.append(k, f[k].value.trim())); fd.append("consent", "yes"); fd.append("age", "yes"); fd.append("bot-field", f["bot-field"].value); fd.append("mode", linkMode ? "link" : "file"); if (!linkMode) fd.append("file", file);
    const x = new XMLHttpRequest(); x.open("POST", "/api/submit");
    x.upload.onprogress = ev => { if (ev.lengthComputable) { const p = Math.round(ev.loaded / ev.total * 100); fill.style.width = p + "%"; btn.textContent = `Uploading… ${p}%`; } };
    x.onload = () => {
      let j = {}; try { j = JSON.parse(x.responseText); } catch(err) {}
      if (x.status === 200 && j.ok) {
        const cfg = window.KDF_FORM;
        if (cfg && cfg.type === "web3forms") fetch("https://api.web3forms.com/submit", {method:"POST", headers:{"Content-Type":"application/json","Accept":"application/json"}, body: JSON.stringify({access_key: cfg.key, subject:`New Kaydulf ${linkMode ? "link" : "Radio"} submission: ${f.title.value.trim()} — ${f.artist.value.trim()}`, from_name:"Kaydulf Radio", replyto:f.email.value.trim(), artist:f.artist.value.trim(), song:f.title.value.trim(), fan_link:link || "-", email:f.email.value.trim(), reference:j.id, type: linkMode ? "Link only (Featured on Kaydulf)" : "Song file (Kaydulf Radio)", next_step:"Ask Claude to review new Kaydulf Radio submissions."})}).catch(() => {});
        document.getElementById("subCard").innerHTML = `<div class="done" role="status"><p class="eyebrow">Received</p><h2>Thanks, ${esc(f.artist.value.trim())}. "${esc(f.title.value.trim())}" is in.</h2><p class="muted">The Kaydulf team will listen and get back to you at ${esc(f.email.value.trim())}. Your reference: <strong>${esc(j.id)}</strong></p><div class="copyrow"><a class="btn btn-gold" href="${href("home")}">Back to home</a></div></div>`;
        rewriteLinks(document.getElementById("subCard")); showCard(document.getElementById("subCard"));
      } else {
        btn.disabled = false; btn.textContent = linkMode ? "Send my link" : "Send my song"; bar.hidden = true;
        const msg = {link:"Paste a Spotify, YouTube or SoundCloud link to the song.", full:"Submissions are full right now while the team reviews songs. Please try again in a few days.", size:`The file is too big. The limit is ${RADIO_MAX_MB} MB; an MP3 works best.`, type:"That file doesn't look like an MP3, WAV or M4A song.", busy:"Please wait a minute before sending another song."}[j.error] || "The upload didn't go through. Check your connection and try again.";
        if (j.error === "size" || j.error === "type") setErr(f.file, msg); else if (j.error === "link") setErr(f.link, msg); else note.textContent = msg;
      }
    };
    x.onerror = () => { btn.disabled = false; btn.textContent = "Send my song"; bar.hidden = true; note.textContent = "The upload didn't go through. Check your connection and try again."; };
    x.send(fd);
  });
}

/* ---------- Kaydulf Market: categories, directory, profiles, join ---------- */
// side "talent" = people you hire; side "industry" = people who sign, book, promote or pay
const MK_CATS = [
  {slug:"artists", name:"Artists & Performers", short:"Artists", side:"talent", blurb:"Singers, rappers, bands, DJs and performers from Africa and the diaspora.", roles:["Singer / Vocalist","Rapper","Singer-songwriter","Band / Group","DJ","Instrumentalist","Session musician","Backing vocalist","Choir / Gospel group","Spoken word artist / Poet","MC / Hype man","Comedian"]},
  {slug:"music-makers", name:"Music Makers", short:"Music Makers", side:"talent", blurb:"Producers, songwriters, composers and the engineers who make records sound right.", roles:["Producer / Beatmaker","Songwriter / Topliner","Composer (film, TV, games)","Arranger","Vocal producer","Recording engineer","Mix engineer","Mastering engineer","Sound designer"]},
  {slug:"visual-creative", name:"Visual & Creative", short:"Visual", side:"talent", blurb:"Creative and art directors, photographers, video directors, designers and stylists.", roles:["Creative director","Art director","Photographer","Music video director","Cinematographer / DOP","Video editor","Graphic designer / Cover artist","Motion & 3D artist","Animator","Stylist","Make-up & hair artist","Set designer"]},
  {slug:"live-stage", name:"Live & Stage", short:"Live", side:"talent", blurb:"Dancers, choreographers, music directors and the crews behind live shows and tours.", roles:["Dancer","Choreographer","Music director (live band)","Live sound engineer","Lighting designer","Stage / production manager","Tour / road manager","Event host / Compère"]},
  {slug:"marketing-digital", name:"Marketing & Digital", short:"Digital", side:"talent", blurb:"Social media managers, content creators and digital marketers who grow audiences.", roles:["Social media manager","Content creator / Influencer","Digital marketer (ads)","Community manager","Web & app developer"]},
  {slug:"business", name:"Business & Representation", short:"Business", side:"industry", blurb:"Managers, booking agents, PR, lawyers, publishers, labels and distributors.", roles:["Artist manager","Booking agent","Publicist / PR","Entertainment lawyer","Accountant / Business manager","Music publisher","Record label","Distributor"]},
  {slug:"a-and-r", name:"A&R & Gatekeepers", short:"A&R", side:"industry", blurb:"A&Rs, scouts, music supervisors, curators, presenters and journalists.", roles:["A&R","Talent scout","Music supervisor (sync)","Playlist curator","Radio presenter","Music journalist / Blogger","Podcaster"]},
  {slug:"brands-events", name:"Brands, Venues & Events", short:"Brands & Events", side:"industry", blurb:"Brands, agencies, promoters, festivals, venues, studios and equipment hire.", roles:["Brand / Agency","Event organiser / Promoter","Festival","Venue","Recording studio (space for hire)","Equipment hire"]}
];
const MK_SIDES = {talent:"Find talent", industry:"Industry & opportunities"};
const mkCatOf = slug => MK_CATS.find(c => c.slug === slug);
const MK_LINKS = [["spotify","Spotify"],["audiomack","Audiomack"],["boomplay","Boomplay"],["youtube","YouTube"],["instagram","Instagram"],["website","Website"]];
const MK = { list: null, wait: null };
function mkLoad(){
  if (MK.list) return Promise.resolve(MK.list);
  if (!MK.wait) MK.wait = fetch("/mk/profiles.json", {cache:"no-cache"}).then(r => r.ok ? r.json() : {profiles:[]}).then(j => (MK.list = (j.profiles || []))).catch(() => (MK.list = []));
  return MK.wait;
}
const mkBadge = p => p.team ? '<span class="mk-badge mk-staff">Kaydulf team</span>' : p.founding ? '<span class="mk-badge">Founding member</span>' : "";
const MK_TICK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.6 1.9 3.2-.1 1 3.1 2.6 1.9-1 3.1 1 3.1-2.6 1.9-1 3.1-3.2-.1L12 22.5l-2.6-1.9-3.2.1-1-3.1-2.6-1.9 1-3.1-1-3.1 2.6-1.9 1-3.1 3.2.1z"/><path d="M7.6 12.3l3 3 5.8-6.1" fill="none" stroke="#0E0D0C" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const mkTick = (p, big) => p.verified ? `<span class="mk-tick${big ? " big" : ""}" role="img" aria-label="Verified by Kaydulf" title="Verified by Kaydulf" tabindex="0">${MK_TICK}</span>` : "";
const mkNameTick = (p, big) => { const n = esc(p.name), t = mkTick(p, big); if (!t) return n; const i = n.lastIndexOf(" "); return i < 0 ? `<span class="nw">${n}${t}</span>` : `${n.slice(0, i)} <span class="nw">${n.slice(i + 1)}${t}</span>`; };
const mkPhoto = p => `/mk/photos/${encodeURIComponent(p.slug)}.jpg?v=${encodeURIComponent(p.v || 1)}`;
const mkCard = p => `<a class="mk-card" href="#talent-${esc(p.slug)}"><span class="mk-ph"><img src="${mkPhoto(p)}" alt="${esc(p.name)}" loading="lazy">${mkBadge(p)}</span><span class="mk-meta"><b>${mkNameTick(p)}</b><span>${esc(p.role)} · ${esc([p.city, p.country].filter(Boolean).join(", "))}</span>${p.genres ? `<span class="mk-genres">${esc(p.genres)}</span>` : ""}</span></a>`;
const mkDir = () => `<section class="mk-sec"><div class="wrap">
  <div class="mk-tabs" role="tablist" id="mkTabs">${Object.entries(MK_SIDES).map(([k, v]) => `<button type="button" role="tab" data-side="${k}">${v}</button>`).join("")}</div>
  <div class="chips mk-cats" id="mkCats"></div>
  <div class="mk-bar">
    <label class="mk-f"><span class="k-label">Search</span><input id="mkQ" type="search" placeholder="Name, role, genre or city"></label>
    <label class="mk-f"><span class="k-label">Role</span><select id="mkRole"><option value="">All roles</option></select></label>
    <label class="mk-f"><span class="k-label">Country</span><select id="mkCountry"><option value="">All countries</option></select></label>
    <a class="btn btn-gold mk-join" href="#join">Join the market</a>
  </div>
  <p class="tzline" id="mkCount" aria-live="polite">Loading…</p>
  <div class="mk-grid" id="mkGrid"></div>
</div></section>`;
V.market = () => `${phead("Market","Kaydulf Market","Find African talent. Get booked.","Artists, music makers, creatives and the industry around them, from Africa and the diaspora, in one place. Browse the founding members, or join them.", "festival-hands")}<section class="tw-tease-sec" id="twTease" hidden></section>${mkDir()}`;
V.mkcat = slug => { const c = mkCatOf(slug); return c ? `${phead(`<a href="#market">Market</a> / ${esc(c.short)}`,"Kaydulf Market",esc(c.name) + ".",esc(c.blurb) + " Hand-approved, and every booking goes through Kaydulf.", "festival-hands")}${mkDir()}` : null; };
function initMarket(catSlug){
  const grid = document.getElementById("mkGrid"); if (!grid) return;
  const q = document.getElementById("mkQ"), role = document.getElementById("mkRole"), ctry = document.getElementById("mkCountry"), count = document.getElementById("mkCount"), tabs = document.getElementById("mkTabs"), catsEl = document.getElementById("mkCats");
  const fixed = catSlug ? mkCatOf(catSlug) : null;
  const st = { side: fixed ? fixed.side : "talent", cat: fixed ? fixed.slug : "" };
  if (fixed) tabs.hidden = true;
  mkLoad().then(list => {
    if (!document.body.contains(grid)) return;
    const allRoles = p => [p.role, ...(p.extra || [])];
    const inSide = p => (mkCatOf(p.cat) || {}).side === st.side || (p.extraCats || []).some(c => (mkCatOf(c) || {}).side === st.side);
    const inCat = p => !st.cat || p.cat === st.cat || (p.extraCats || []).includes(st.cat);
    [...new Set(list.map(p => p.country).filter(Boolean))].sort().forEach(c => ctry.insertAdjacentHTML("beforeend", `<option>${esc(c)}</option>`));
    const drawCats = () => {
      if (fixed) { catsEl.innerHTML = ""; return; }
      const here = MK_CATS.filter(c => c.side === st.side);   // every category in the tab, with or without members
      catsEl.innerHTML = [`<button type="button" class="chip${st.cat ? "" : " on"}" data-cat="">All</button>`, ...here.map(c => `<button type="button" class="chip${st.cat === c.slug ? " on" : ""}" data-cat="${c.slug}">${esc(c.name)}</button>`)].join("");
    };
    const drawRoles = () => {
      const cats = st.cat ? [mkCatOf(st.cat)] : MK_CATS.filter(c => c.side === st.side);
      role.innerHTML = `<option value="">All roles</option>` + cats.map(c => `<optgroup label="${esc(c.short)}">${c.roles.map(r => `<option>${esc(r)}</option>`).join("")}</optgroup>`).join("");
    };
    const draw = () => {
      tabs.querySelectorAll("button").forEach(b => b.setAttribute("aria-selected", String(b.dataset.side === st.side)));
      const t = q.value.trim().toLowerCase();
      const pool = list.filter(p => inSide(p) && inCat(p));
      const hits = pool.filter(p => (!role.value || allRoles(p).includes(role.value)) && (!ctry.value || p.country === ctry.value) && (!t || [p.name, p.genres, p.city, p.country, ...allRoles(p)].join(" ").toLowerCase().includes(t)));
      if (!pool.length) {
        count.textContent = "";
        const cn = fixed ? fixed.name : st.cat ? mkCatOf(st.cat).name : "", what = cn ? `members in ${cn}` : st.side === "talent" ? "talent" : "industry members";
        grid.innerHTML = `<div class="card mk-empty"><p class="eyebrow">Opening soon</p><h2>The first ${esc(what)} are being approved.</h2><p class="muted">Members who join now get a Founding Member badge on their profile.</p><a class="btn btn-gold" href="#join">Apply to join</a></div>`;
      } else {
        count.textContent = `${hits.length} of ${pool.length} ${pool.length === 1 ? "member" : "members"}`;
        grid.innerHTML = hits.length ? hits.map(mkCard).join("") : `<p class="muted">No one matches yet. Try another role or country.</p>`;
      }
      rewriteLinks(grid);
    };
    tabs.addEventListener("click", e => { const b = e.target.closest("button[data-side]"); if (!b) return; st.side = b.dataset.side; st.cat = ""; role.value = ""; drawCats(); drawRoles(); draw(); });
    catsEl.addEventListener("click", e => { const b = e.target.closest("button[data-cat]"); if (!b) return; st.cat = b.dataset.cat; role.value = ""; drawCats(); drawRoles(); draw(); });
    [q, role, ctry].forEach(el => el.addEventListener("input", draw));
    drawCats(); drawRoles(); draw();
  });
}
V.talent = slug => `<section class="mk-sec mk-prof" id="mkProf" data-slug="${esc(slug)}"><div class="wrap"><p class="crumbs"><a href="#home">Home</a> / <a href="#market">Market</a></p><p class="tzline">Loading profile…</p></div></section>`;
function initTalent(slug){
  const box = document.getElementById("mkProf"); if (!box) return;
  mkLoad().then(list => {
    if (!document.body.contains(box)) return;
    const p = list.find(x => x.slug === slug);
    if (!p) { box.innerHTML = `<div class="wrap"><p class="eyebrow">Market</p><h1>Profile not found.</h1><p class="muted">It may have moved or been removed.</p><a class="btn btn-gold" href="#market">Browse the market</a></div>`; rewriteLinks(box); return; }
    document.title = `${p.name} — ${p.role} | Kaydulf Market`;
    const cat = mkCatOf(p.cat), feat = p.feat ? parseStream(p.feat) : null;
    const links = MK_LINKS.filter(([k]) => p.links && p.links[k]).map(([k, label]) => `<a class="chip" href="${esc(p.links[k])}" target="_blank" rel="noopener">${label} ↗</a>`).join("");
    box.innerHTML = `<div class="wrap"><p class="crumbs"><a href="#home">Home</a> / <a href="#market">Market</a>${cat ? ` / <a href="#mkcat-${cat.slug}">${esc(cat.short)}</a>` : ""} / ${esc(p.name)}</p>
      <div class="mk-hero"><div class="mk-big"><img src="${mkPhoto(p)}" alt="${esc(p.name)}">${mkBadge(p)}</div>
      <div class="mk-info"><p class="eyebrow">${esc(p.role)}${(p.extra || []).length ? ` · ${p.extra.map(esc).join(" · ")}` : ""}</p><h1 class="k-poster mk-name">${mkNameTick(p, true)}</h1>${p.verified ? `<p class="mk-vline">${MK_TICK}Verified by Kaydulf${p.team ? " · Kaydulf team" : ""}</p>` : ""}
        <p class="mk-where">${esc([p.city, p.country].filter(Boolean).join(", "))}${p.genres ? ` · ${esc(p.genres)}` : ""}</p>
        <p class="mk-bio">${esc(p.bio)}</p>
        <div class="copyrow">${feat ? `<button class="btn btn-gold" id="mkPlay" type="button">▶ Play ${esc(p.featTitle || "featured work")}</button>` : ""}<a class="btn btn-line" href="#mk-book" data-scroll="mk-book">Book through Kaydulf</a></div>
        ${links ? `<div class="chips mk-links">${links}</div>` : ""}
      </div></div>
      <div class="form-grid mk-bookrow" id="mk-book"><div><h2 style="font-size:28px">Work with ${esc(p.name)}</h2><p class="muted">Tell us what you need: a feature, a beat, a show, a shoot or a campaign. The Kaydulf team replies within one business day and handles the booking with you.</p></div>
        <div class="card" id="mkBookCard"><form id="mkBook" novalidate>
          <div class="row2"><div class="field"><label for="mb-name">Your name</label><input id="mb-name" name="name" autocomplete="name" required><span class="errmsg"></span></div>
          <div class="field"><label for="mb-email">Your email</label><input id="mb-email" name="email" type="email" autocomplete="email" required><span class="errmsg"></span></div></div>
          <div class="field"><label for="mb-msg">What do you need?</label><textarea id="mb-msg" name="msg" rows="4" required placeholder="Dates, budget, where, and anything else that helps"></textarea><span class="errmsg"></span></div>
          <button class="btn btn-gold" type="submit">Send enquiry</button><p class="tzline" id="mbNote" aria-live="polite"></p>
        </form></div></div></div>`;
    rewriteLinks(box);
    const pb = document.getElementById("mkPlay");
    if (pb) pb.addEventListener("click", () => openFeat(Object.assign({slug:"mk-" + p.slug, title:p.featTitle || "Featured work", artist:p.name, link:p.feat}, feat)));
    const f = document.getElementById("mkBook"), note = document.getElementById("mbNote");
    f.addEventListener("submit", e => {
      e.preventDefault(); let bad = null; const chk = (el, ok, msg) => { setErr(el, ok ? "" : msg); if (!ok && !bad) bad = el; };
      chk(f.name, f.name.value.trim(), "Enter your name."); chk(f.email, isEmail(f.email.value.trim()), "Enter an email address like name@example.com."); chk(f.msg, f.msg.value.trim().length >= 10, "Tell us a little about what you need.");
      if (bad) { bad.focus(); return; }
      const cfg = window.KDF_FORM; if (!cfg || cfg.type !== "web3forms") { note.textContent = "Enquiries work on kaydulfconsults.com, not in this preview."; return; }
      const btn = f.querySelector("button"); btn.disabled = true; btn.textContent = "Sending…";
      fetch("https://api.web3forms.com/submit", {method:"POST", headers:{"Content-Type":"application/json","Accept":"application/json"}, body: JSON.stringify({access_key: cfg.key, subject:`Kaydulf Market enquiry for ${p.name} (${p.role})`, from_name:"Kaydulf Market", replyto:f.email.value.trim(), talent:`${p.name} — ${p.role}, ${p.country}`, profile: location.href, name:f.name.value.trim(), email:f.email.value.trim(), message:f.msg.value.trim()})})
        .then(r => r.json()).then(j => { if (!j.success) throw 0; document.getElementById("mkBookCard").innerHTML = `<div class="done" role="status"><p class="eyebrow">Sent</p><h2>Thanks. Your enquiry for ${esc(p.name)} is with the Kaydulf team.</h2><p class="muted">We'll reply to ${esc(f.email.value.trim())} within one business day.</p></div>`; })
        .catch(() => { btn.disabled = false; btn.textContent = "Send enquiry"; note.textContent = "That didn't go through. Check your connection and try again."; });
    });
  });
}
const mkRoleOpts = (withBlank) => (withBlank ? `<option value="">None</option>` : "") + MK_CATS.map(c => `<optgroup label="${esc(c.name)}">${c.roles.map(r => `<option value="${esc(r)}">${esc(r)}</option>`).join("")}</optgroup>`).join("");
V.join = () => `${phead("Join","Kaydulf Market","Join Kaydulf Market.","Get a free profile where A&Rs, labels, brands and fans can find you, hear your work and book you through Kaydulf.", "studio-console")}
<section><div class="wrap form-grid">
  <div><h2 style="font-size:28px">How it works</h2>
    <div class="facts"><div><b>1. Apply</b><span>Pick your category and role, add a photo and your links. It takes about five minutes.</span></div><div><b>2. Review</b><span>The Kaydulf team checks every application by hand.</span></div><div><b>3. Go live</b><span>Your profile appears in the market, and booking enquiries come to you through Kaydulf.</span></div></div>
    <p class="muted" style="margin-top:28px">Joining is free. Members approved now get a <b>Founding Member</b> badge on their profile.</p>
    <p class="muted">Want a song on Kaydulf Radio too? <a href="#submit-music">Submit it here</a>.</p>
  </div>
  <div class="card" id="joinCard">
    <form id="joinForm" novalidate><p hidden><label>Leave empty <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
      <div class="field"><label for="j-name">Name</label><input id="j-name" name="name" required maxlength="80" placeholder="Stage, professional or company name"><span class="errmsg"></span></div>
      <div class="row2"><div class="field"><label for="j-cat">Category</label><select id="j-cat" name="cat" required><option value="">Choose one</option>${MK_CATS.map(c => `<option value="${c.slug}">${esc(c.name)}</option>`).join("")}</select><span class="errmsg"></span></div>
      <div class="field"><label for="j-role">Main role</label><select id="j-role" name="role" required disabled><option value="">Choose a category first</option></select><span class="errmsg"></span></div></div>
      <div class="field" id="j-other-f" hidden><label for="j-other">Your role</label><input id="j-other" name="roleOther" maxlength="40" placeholder="e.g. Harpist, Studio runner"><span class="errmsg"></span></div>
      <div class="row2"><div class="field"><label for="j-x1">Also do <span class="opt">(optional)</span></label><select id="j-x1" name="extra1">${mkRoleOpts(true)}</select></div>
      <div class="field"><label for="j-x2">And <span class="opt">(optional)</span></label><select id="j-x2" name="extra2">${mkRoleOpts(true)}</select></div></div>
      <div class="row2"><div class="field"><label for="j-country">Country</label><input id="j-country" name="country" required maxlength="60" list="j-countries" placeholder="e.g. Nigeria"><datalist id="j-countries">${["Nigeria","Ghana","Kenya","South Africa","Cameroon","Côte d'Ivoire","Senegal","Uganda","Tanzania","United Kingdom","France","United States","Canada","Germany","Netherlands"].map(c => `<option value="${esc(c)}">`).join("")}</datalist><span class="errmsg"></span></div>
      <div class="field"><label for="j-city">City <span class="opt">(optional)</span></label><input id="j-city" name="city" maxlength="60"><span class="errmsg"></span></div></div>
      <div class="field"><label for="j-genres">Genres or specialities <span class="opt">(optional)</span></label><input id="j-genres" name="genres" maxlength="120" placeholder="e.g. Afrobeats, Amapiano, wedding shoots"><span class="errmsg"></span></div>
      <div class="field"><label for="j-bio">About you</label><textarea id="j-bio" name="bio" rows="4" required maxlength="700" placeholder="Who you are, what you've done, what you're looking for (20 to 700 characters)"></textarea><span class="errmsg"></span></div>
      <div class="field"><label for="j-photo">Profile photo or logo <span class="opt">(JPG, PNG or WebP)</span></label><input id="j-photo" name="photo" type="file" accept="image/jpeg,image/png,image/webp" required><span class="errmsg"></span></div>
      <div class="field"><label for="j-feat">Your best song or video <span class="opt">(Spotify, YouTube or SoundCloud link, optional)</span></label><input id="j-feat" name="feat" type="url" placeholder="https://open.spotify.com/track/…"><span class="errmsg"></span></div>
      <fieldset class="field"><legend>Your links <span class="opt">(optional)</span></legend><div class="row2 mk-linkgrid">${MK_LINKS.map(([k, label]) => `<input name="${k}" type="url" aria-label="${label} link" placeholder="${label} link">`).join("")}</div><span class="errmsg" id="j-links-err"></span></fieldset>
      <div class="row2"><div class="field"><label for="j-email">Email <span class="opt">(private)</span></label><input id="j-email" name="email" type="email" autocomplete="email" required><span class="errmsg"></span></div>
      <div class="field"><label for="j-wa">WhatsApp <span class="opt">(private, optional)</span></label><input id="j-wa" name="whatsapp" type="tel" maxlength="40" autocomplete="tel"><span class="errmsg"></span></div></div>
      <div class="field"><label class="consent" for="j-age" style="display:flex;gap:10px;align-items:flex-start;text-transform:none;letter-spacing:0;font:400 15px/1.45 var(--body);color:var(--fg)"><input id="j-age" name="age" type="checkbox" required style="width:20px;min-height:20px;margin-top:2px;flex:none"> I am 18 or older, or my parent or guardian has agreed to this.</label><span class="errmsg"></span></div>
      <div class="field"><label class="consent" for="j-consent" style="display:flex;gap:10px;align-items:flex-start;text-transform:none;letter-spacing:0;font:400 15px/1.45 var(--body);color:var(--fg)"><input id="j-consent" name="consent" type="checkbox" required style="width:20px;min-height:20px;margin-top:2px;flex:none"> I agree that my name, photo, bio and links can be shown publicly on Kaydulf Market, and that the music and work I link to is mine or I have permission to share it. See the <a href="#terms" target="_blank">terms</a>.</label><span class="errmsg"></span></div>
      <div class="upbar" id="jbar" hidden><i id="jfill"></i></div>
      <button class="btn btn-gold" type="submit">Send my application</button>
      <p class="tzline" id="joinNote" aria-live="polite"></p>
    </form>
  </div>
</div></section>`;
function mkShrink(file){   // resize the photo in the browser so uploads stay small
  return new Promise((res, rej) => {
    const u = URL.createObjectURL(file), im = new Image();
    im.onload = () => { const s = Math.min(1, 1000 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement("canvas");
      c.width = Math.round(im.naturalWidth * s); c.height = Math.round(im.naturalHeight * s); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
      URL.revokeObjectURL(u); c.toBlob(b => b ? res(b) : rej(), "image/jpeg", 0.86); };
    im.onerror = () => { URL.revokeObjectURL(u); rej(); }; im.src = u;
  });
}
function wireJoin(){
  const f = document.getElementById("joinForm"); if (!f) return;
  const note = document.getElementById("joinNote"), bar = document.getElementById("jbar"), fill = document.getElementById("jfill"), otherF = document.getElementById("j-other-f");
  f.addEventListener("input", e => { if (e.target.closest(".field.err") && e.target.id) setErr(e.target, ""); });
  f.cat.addEventListener("change", () => {
    const c = mkCatOf(f.cat.value);
    f.role.disabled = !c;
    f.role.innerHTML = c ? `<option value="">Choose one</option>${c.roles.map(r => `<option value="${esc(r)}">${esc(r)}</option>`).join("")}<option value="Other">Other (type it)</option>` : `<option value="">Choose a category first</option>`;
    otherF.hidden = true;
  });
  f.role.addEventListener("change", () => { otherF.hidden = f.role.value !== "Other"; if (!otherF.hidden) f.roleOther.focus(); });
  f.addEventListener("submit", async e => {
    e.preventDefault(); if (f["bot-field"].value) return; let bad = null;
    const chk = (el, ok, msg) => { setErr(el, ok ? "" : msg); if (!ok && !bad) bad = el; };
    const photo = f.photo.files[0], feat = f.feat.value.trim();
    chk(f.name, f.name.value.trim(), "Enter your name.");
    chk(f.cat, f.cat.value, "Choose your category.");
    if (f.cat.value) chk(f.role, f.role.value, "Choose your main role.");
    if (f.role.value === "Other") chk(f.roleOther, f.roleOther.value.trim().length >= 2, "Type your role.");
    chk(f.country, f.country.value.trim(), "Enter your country.");
    chk(f.bio, f.bio.value.trim().length >= 20, "Write at least a sentence or two about yourself.");
    chk(f.photo, photo && /^image\/(jpeg|png|webp)$/.test(photo.type) && photo.size <= 15 * 1048576, photo ? "Choose a JPG, PNG or WebP image." : "Add a profile photo or logo.");
    chk(f.feat, !feat || parseStream(feat), "Paste a Spotify, YouTube or SoundCloud link, or leave it empty.");
    const badLink = MK_LINKS.map(([k]) => f[k]).find(el => el.value.trim() && !/^https:\/\/\S+\.\S+/.test(el.value.trim()));
    document.getElementById("j-links-err").textContent = badLink ? "Links must start with https://" : ""; if (badLink && !bad) bad = badLink;
    chk(f.email, isEmail(f.email.value.trim()), "Enter an email address like name@example.com.");
    chk(f.consent, f.consent.checked, "Please confirm so we can show your profile.");
    chk(f.age, f.age.checked, "Please confirm you are 18 or older, or have a parent or guardian's permission.");
    if (bad) { bad.focus(); return; }
    if (!PATH_MODE) { note.textContent = "Applications work on the live site, not in this preview."; return; }
    const btn = f.querySelector('button[type="submit"]'); btn.disabled = true; btn.textContent = "Preparing photo…";
    let pic; try { pic = await mkShrink(photo); } catch (err) { pic = photo; }
    const extra = [...new Set([f.extra1.value, f.extra2.value].filter(x => x && x !== f.role.value))].join("|");
    const fd = new FormData(); ["name","cat","role","roleOther","country","city","genres","bio","feat","email","whatsapp",...MK_LINKS.map(([k]) => k)].forEach(k => fd.append(k, f[k].value.trim()));
    fd.append("extra", extra); fd.append("consent", "yes"); fd.append("age", "yes"); fd.append("bot-field", ""); fd.append("photo", pic, "photo.jpg");
    bar.hidden = false; fill.style.width = "0%"; btn.textContent = "Sending…";
    const x = new XMLHttpRequest(); x.open("POST", "/api/join");
    x.upload.onprogress = ev => { if (ev.lengthComputable) fill.style.width = Math.round(ev.loaded / ev.total * 100) + "%"; };
    x.onload = () => {
      let j = {}; try { j = JSON.parse(x.responseText); } catch (err) {}
      if (x.status === 200 && j.ok) {
        const cfg = window.KDF_FORM, nm = f.name.value.trim(), rl = f.role.value === "Other" ? f.roleOther.value.trim() : f.role.value;
        if (cfg && cfg.type === "web3forms") fetch("https://api.web3forms.com/submit", {method:"POST", headers:{"Content-Type":"application/json","Accept":"application/json"}, body: JSON.stringify({access_key: cfg.key, subject:`New Kaydulf Market application: ${nm} (${rl})`, from_name:"Kaydulf Market", replyto:f.email.value.trim(), name:nm, category:(mkCatOf(f.cat.value) || {}).name, role:rl, also:extra.replace(/\|/g, ", ") || "-", country:f.country.value.trim(), email:f.email.value.trim(), whatsapp:f.whatsapp.value.trim() || "-", reference:j.id, next_step:"Ask Claude to review new Kaydulf Market applications."})}).catch(() => {});
        document.getElementById("joinCard").innerHTML = `<div class="done" role="status"><p class="eyebrow">Application received</p><h2>Thanks, ${esc(nm)}. You're in the queue.</h2><p class="muted">The Kaydulf team reviews every application by hand. We'll email ${esc(f.email.value.trim())} when your profile is live. Your reference: <strong>${esc(j.id)}</strong></p><div class="copyrow"><a class="btn btn-gold" href="#market">Browse the market</a></div></div>`;
        rewriteLinks(document.getElementById("joinCard"));
      } else {
        btn.disabled = false; btn.textContent = "Send my application"; bar.hidden = true;
        const msg = {photo:"Add a profile photo or logo.", type:"That image isn't a JPG, PNG or WebP.", size:"That image is too big. Try a smaller one.", busy:"Please wait a minute before sending again.", full:"Applications are paused while the team catches up. Please try again in a few days.", fields:"Some details are missing. Check the form and try again."}[j.error] || "That didn't go through. Check your connection and try again.";
        if (["photo","type","size"].includes(j.error)) setErr(f.photo, msg); else note.textContent = msg;
      }
    };
    x.onerror = () => { btn.disabled = false; btn.textContent = "Send my application"; bar.hidden = true; note.textContent = "That didn't go through. Check your connection and try again."; };
    x.send(fd);
  });
}
/* ---------- Shows: a guide to live shows (Kaydulf never sells tickets; every button goes to the official seller) ---------- */
const SH_CITIES = [
  {slug:"lagos", name:"Lagos", tz:"Africa/Lagos", blurb:"Concerts, festivals and Detty December nights in Lagos."},
  {slug:"abuja", name:"Abuja", tz:"Africa/Lagos", blurb:"Concerts and live music in Abuja."},
  {slug:"london", name:"London & UK", tz:"Europe/London", blurb:"African and Afrobeats shows in London and across the UK."},
  {slug:"paris", name:"Paris", tz:"Europe/Paris", blurb:"Concerts in Paris, from arenas to club stages."}
];
const shCity = s => SH_CITIES.find(c => c.slug === s);
const SH = { list: null, wait: null };
function shLoad(){
  if (SH.list) return Promise.resolve(SH.list);
  if (!SH.wait) SH.wait = fetch("/sh/shows.json", {cache:"no-cache"}).then(r => r.ok ? r.json() : {shows:[]}).then(j => (SH.list = j.shows || [])).catch(() => (SH.list = []));
  return SH.wait;
}
const shToday = () => new Intl.DateTimeFormat("en-CA", {timeZone:"Africa/Lagos", year:"numeric", month:"2-digit", day:"2-digit"}).format(new Date());
const shUpcoming = list => { const t = shToday(); return list.filter(s => (s.end || s.date) >= t).sort((a, b) => (a.date + (a.time || "")).localeCompare(b.date + (b.time || ""))); };
const SH_MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"], SH_DAY = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const shParts = d => { const [y, m, dd] = d.split("-").map(Number); const wd = new Date(Date.UTC(y, m - 1, dd)).getUTCDay(); return {y, m, d:dd, mon:SH_MON[m - 1], wd:SH_DAY[wd]}; };
function shCalLink(s){
  const c = shCity(s.city) || SH_CITIES[0], p = shParts(s.date), ymd = s.date.replace(/-/g, "");
  let dates;
  if (s.time) { const [h, mi] = s.time.split(":").map(Number), end = Math.min(23, h + 4); dates = `${ymd}T${String(h).padStart(2,"0")}${String(mi).padStart(2,"0")}00/${ymd}T${String(end).padStart(2,"0")}${String(mi).padStart(2,"0")}00`; }
  else { const n = new Date(Date.UTC(p.y, p.m - 1, p.d + 1)).toISOString().slice(0, 10).replace(/-/g, ""); dates = `${ymd}/${n}`; }
  const q = new URLSearchParams({action:"TEMPLATE", text:s.title, dates, ctz:c.tz, location:`${s.venue}, ${c.name}`, details:`${s.artists || ""}\n${s.tickets ? "Tickets (official): " + s.tickets + "\n" : ""}Found on Kaydulf Shows: https://kaydulfconsults.com/shows/`});
  return "https://calendar.google.com/calendar/render?" + q.toString();
}
const shWa = s => "https://wa.me/?text=" + encodeURIComponent(`${s.title}: ${shParts(s.date).wd} ${shParts(s.date).d} ${shParts(s.date).mon}${s.time ? ", " + s.time : ""}, ${s.venue}, ${(shCity(s.city) || {}).name || ""}.${s.tickets ? "\nOfficial tickets: " + s.tickets : ""}\nMore shows: https://kaydulfconsults.com/shows/`);
function shCard(s){
  const p = shParts(s.date), c = shCity(s.city) || {name:""};
  return `<article class="sh-card${s.pick ? " pick" : ""}">
    <div class="sh-date"><span class="k-label">${p.wd}</span><b>${p.d}</b><span class="k-label">${p.mon}</span></div>
    <div class="sh-body">
      ${s.pick ? '<p class="sh-pick k-label">Kaydulf pick</p>' : ""}
      <h3>${esc(s.title)}</h3>
      ${s.artists ? `<p class="sh-art">${esc(s.artists)}</p>` : ""}
      <p class="sh-meta">${esc(s.venue)} · ${esc(c.name)}${s.time ? ` · ${esc(s.time)}` : ""}${s.price ? ` · from ${esc(s.price)}` : ""}</p>
      <div class="sh-btns">${s.tickets ? `<a class="btn btn-gold btn-sm" href="${esc(s.tickets)}" target="_blank" rel="noopener">Get tickets ↗</a>` : `<span class="btn btn-line btn-sm sh-soon" aria-disabled="true">Ticket link coming</span>`}<a class="btn btn-line btn-sm" href="${esc(shCalLink(s))}" target="_blank" rel="noopener">Add to calendar</a><a class="btn btn-line btn-sm" href="${esc(shWa(s))}" target="_blank" rel="noopener">Share</a>${s.mk ? `<a class="btn btn-line btn-sm" href="#talent-${esc(s.mk)}">Artist profile</a>` : ""}</div>
      <p class="sh-note">${s.tickets ? `Tickets sold by ${esc(s.seller || "the official seller")}. ` : `From public event guides${s.srcName ? ` (${esc(s.srcName)})` : ""}. `}Kaydulf doesn't sell tickets. Listed ${esc(s.checked || "")}; confirm with the organiser before you go.</p>
    </div></article>`;
}
const shShell = (city) => `<section class="sh-sec"><div class="wrap">
  <div class="chips sh-cities" id="shCities">${[["", "All cities"], ...SH_CITIES.map(c => [c.slug, c.name])].map(([s, n]) => `<a class="chip${(city || "") === s ? " on" : ""}" href="#${s ? "shows-" + s : "shows"}">${esc(n)}</a>`).join("")}</div>
  <div class="mk-tabs sh-when" id="shWhen" role="tablist"><button type="button" data-w="all" aria-selected="true">All upcoming</button><button type="button" data-w="weekend" aria-selected="false">This weekend</button><button type="button" data-w="month" aria-selected="false">This month</button></div>
  <p class="tzline" id="shCount" aria-live="polite">Loading shows…</p>
  <div class="sh-list" id="shList"></div>
  ${city ? "" : `<div class="form-grid sh-how"><div><h2 style="font-size:28px">How it works</h2><div class="facts"><div><b>1. Pick your city</b><span>Lagos, Abuja, London &amp; UK or Paris.</span></div><div><b>2. Choose when</b><span>This weekend, this month, or everything coming up.</span></div><div><b>3. Get tickets</b><span>Tap through to the official seller. Kaydulf never sells tickets.</span></div><div><b>4. Save and share</b><span>Add the show to your calendar and send it to your friends.</span></div></div></div><div>${howto("shows","How to find shows")}</div></div>`}
  <div class="card sh-cta"><div><p class="eyebrow">Artists, promoters, venues</p><h2>List your show on Kaydulf for free.</h2><p class="muted">Send us the date, venue and official ticket link. Join Kaydulf Market and your show links to your profile.</p></div><div class="copyrow"><a class="btn btn-gold" href="#join">Join Kaydulf Market</a><a class="btn btn-line" href="#contact">Send us your show</a></div></div>
</div></section>`;
V.shows = () => `${phead("Shows","Kaydulf Shows","Where the music is live.","Concerts and festivals in Lagos, Abuja, London and Paris, with links to official tickets only.", "concert-lasers")}${shShell("")}`;
V.showcity = slug => { const c = shCity(slug); return c ? `${phead(`<a href="#shows">Shows</a> / ${esc(c.name)}`,"Kaydulf Shows",`Shows in ${esc(c.name)}.`,esc(c.blurb) + " Official ticket links only.", "city-" + c.slug)}${shShell(slug)}` : null; };
function initShows(city){
  const listEl = document.getElementById("shList"); if (!listEl) return;
  const count = document.getElementById("shCount"), when = document.getElementById("shWhen");
  let w = "all";
  shLoad().then(all => {
    if (!document.body.contains(listEl)) return;
    const draw = () => {
      when.querySelectorAll("button").forEach(b => b.setAttribute("aria-selected", String(b.dataset.w === w)));
      const t = shToday(), [ty, tm, td] = t.split("-").map(Number), wd = new Date(Date.UTC(ty, tm - 1, td)).getUTCDay();
      const iso = n => new Date(Date.UTC(ty, tm - 1, td + n)).toISOString().slice(0, 10);
      const fri = [5, 6, 0].includes(wd) ? t : iso(5 - wd), sun = iso((7 - wd) % 7);   // this coming Fri-Sun (or the rest of it)
      let rows = shUpcoming(all).filter(s => !city || s.city === city);
      if (w === "weekend") rows = rows.filter(s => s.date <= sun && (s.end || s.date) >= fri);
      if (w === "month") rows = rows.filter(s => s.date.slice(0, 7) === t.slice(0, 7));
      count.textContent = rows.length ? `${rows.length} ${rows.length === 1 ? "show" : "shows"}` : "";
      listEl.innerHTML = rows.length ? rows.map(shCard).join("") : `<div class="card mk-empty"><p class="eyebrow">Coming up</p><h2>No confirmed shows here yet.</h2><p class="muted">We only list shows we've checked against the official seller. Check back soon, or tell us about one.</p><a class="btn btn-gold" href="#contact">Send us a show</a></div>`;
      rewriteLinks(listEl);
    };
    when.addEventListener("click", e => { const b = e.target.closest("button[data-w]"); if (b) { w = b.dataset.w; draw(); } });
    draw();
  });
}

/* ---------- Talent to Watch: a reels feed of artists Kaydulf is spotlighting ---------- */
const TW = {list:null, wait:null};
const twLoad = () => { if (!TW.wait) TW.wait = fetch("/tw/talent.json", {cache:"no-cache"}).then(r => r.ok ? r.json() : {reels:[]}).then(j => (TW.list = j.reels || [])).catch(() => (TW.list = [])); return TW.wait; };
const TW_IC = {
  ig:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  tt:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 3c.4 2.3 1.9 3.8 4.2 4v3.1c-1.6 0-3-.5-4.2-1.3v6.4c0 3.4-2.6 5.8-5.9 5.8S4.8 18.5 4.8 15.3c0-3.3 2.8-5.8 6.3-5.5v3.2c-1.6-.3-3.1.8-3.1 2.4 0 1.4 1.1 2.5 2.6 2.5 1.6 0 2.8-1.1 2.8-3.1V3h3.2z"/></svg>',
  radio:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="2"/><path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8"/></svg>',
  share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 15V3M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>',
  prof:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>'};
V.watch = () => `<section class="tw" id="tw" aria-label="Talent to Watch"><div class="tw-bar"><a href="#market" aria-label="Back to Kaydulf Market">← Kaydulf</a><span class="tw-t">Talent to Watch</span><a href="#watch-submit" class="tw-get">Get featured</a><button type="button" id="twSnd" aria-pressed="false">Sound off</button></div><div class="tw-feed" id="twFeed"><div class="tw-reel"><p class="tzline">Loading…</p></div></div></section>`;
const twReel = (r, i) => `<article class="tw-reel" data-i="${i}" data-slug="${esc(r.slug)}" aria-label="${esc(r.name)}, ${esc(r.song)}"><div class="tw-stage">
  <img class="tw-poster" src="${esc(r.poster)}" alt="" ${i < 2 ? "" : 'loading="lazy"'}>
  ${i === 0 ? '<div class="tw-tap" aria-hidden="true">🔇 Tap for sound</div><div class="tw-next" aria-hidden="true">Swipe up for more ↑</div>' : ""}
  <div class="tw-rail">
    ${r.ig ? `<a class="tw-main" href="${esc(r.ig)}" target="_blank" rel="noopener" aria-label="${esc(r.name)} on Instagram"><i>${TW_IC.ig}</i>Instagram</a>` : ""}
    ${r.tiktok ? `<a class="${r.ig ? "" : "tw-main"}" href="${esc(r.tiktok)}" target="_blank" rel="noopener" aria-label="${esc(r.name)} on TikTok"><i>${TW_IC.tt}</i>TikTok</a>` : ""}
    ${r.radio ? `<button type="button" data-tw-radio aria-label="Listen on Kaydulf Radio"><i>${TW_IC.radio}</i>Radio</button>` : ""}
    ${r.profile ? `<a href="#talent-${esc(r.profile)}" aria-label="${esc(r.name)} on Kaydulf Market"><i>${TW_IC.prof}</i>Profile</a>` : ""}
    <button type="button" data-tw-share aria-label="Share ${esc(r.name)}"><i>${TW_IC.share}</i>Share</button>
  </div></div></article>`;
const twEnd = () => `<article class="tw-reel tw-end"><div><p class="eyebrow" style="color:#F0A23A">Talent to Watch</p><h2>That's everyone, for now.</h2><p>New artists are added here as Kaydulf spotlights them. Want to be next?</p><a class="btn btn-gold" href="#watch-submit">Get featured</a><a class="btn" href="#market" style="color:var(--bone);border-color:rgba(242,237,228,.3)">Explore the Market</a></div></article>`;
let twOff = null;
function initWatch(slug){
  const box = document.getElementById("tw"), feed = document.getElementById("twFeed"); if (!feed) return;
  const root = document.documentElement, prevOverflow = root.style.overflow; root.style.overflow = "hidden";
  let sound = false, radioWas = false, io = null, cur = -1;
  // One video element moves from reel to reel: iPhones only allow sound on an element the person has tapped, so reusing it keeps sound on while swiping.
  const mkVid = () => { const v = document.createElement("video"); v.className = "tw-vid"; v.setAttribute("playsinline", ""); v.setAttribute("webkit-playsinline", ""); v.setAttribute("muted", ""); v.muted = true; v.loop = true; v.preload = "auto"; return v; };
  const player = mkVid(), pre = mkVid(); pre.preload = "auto";
  twOff = () => { root.style.overflow = prevOverflow; io && io.disconnect(); [player, pre].forEach(v => { v.pause(); v.removeAttribute("src"); v.load(); }); if (radioWas && window.KRADIO) KRADIO.play(); };
  const sndBtn = document.getElementById("twSnd");
  const setSound = on => {
    sound = on; box.classList.toggle("sound", on); sndBtn.textContent = on ? "Sound on" : "Sound off"; sndBtn.setAttribute("aria-pressed", String(on));
    player.muted = !on;
    if (on && window.KRADIO && KRADIO.playing()) { radioWas = true; KRADIO.pause(); }
    if (player.paused && player.getAttribute("src")) player.play().catch(() => {});
  };
  const show = i => {
    if (i === cur) return; cur = i;
    const r0 = TW.list[i], stage = feed.querySelector(`.tw-reel[data-i="${i}"] .tw-stage`); if (!r0 || !stage) return;
    player.pause(); stage.insertBefore(player, stage.querySelector(".tw-poster").nextSibling);
    player.poster = r0.poster;
    if (player.getAttribute("src") !== r0.video) player.src = r0.video; else player.currentTime = 0;
    player.muted = !sound;
    player.play().catch(() => { if (!sound) return; player.muted = true; setSound(false); player.play().catch(() => {}); });
    const nx = TW.list[i + 1]; if (nx && pre.getAttribute("src") !== nx.video) pre.src = nx.video;
    if (i > 0) box.classList.add("moved");
    const r = TW.list[i]; if (r && PATH_MODE) history.replaceState(null, "", "/watch/" + r.slug + "/");
  };
  twLoad().then(list => {
    if (!document.body.contains(feed)) return;
    if (!list.length) { feed.innerHTML = twEnd(); rewriteLinks(feed); return; }
    feed.innerHTML = list.map(twReel).join("") + twEnd(); rewriteLinks(feed);
    sndBtn.addEventListener("click", () => setSound(!sound));
    feed.addEventListener("click", e => {
      const sh = e.target.closest("[data-tw-share]"), rd = e.target.closest("[data-tw-radio]");
      if (sh) { const r = TW.list[+sh.closest(".tw-reel").dataset.i], url = SITE + "/watch/" + r.slug + "/", text = `${r.name}, "${r.song}". Talent to Watch on Kaydulf`;
        if (navigator.share) navigator.share({title:text, url}).catch(() => {}); else window.open("https://wa.me/?text=" + encodeURIComponent(text + "\n" + url), "_blank", "noopener"); return; }
      if (rd) { setSound(false); radioWas = false; if (window.KRADIO) KRADIO.play(); return; }
      if (e.target.closest("a,button")) return;
      if (e.target.closest(".tw-stage")) { if (!sound) setSound(true); else player.paused ? player.play().catch(() => {}) : player.pause(); }
    });
    feed.addEventListener("keydown", e => { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); feed.scrollBy({top:(e.key === "ArrowDown" ? 1 : -1) * feed.clientHeight, behavior:"smooth"}); } });
    io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting && en.target.dataset.i != null) show(+en.target.dataset.i); else if (!en.isIntersecting && en.target.dataset.i != null && en.target.contains(player)) player.pause(); }), {root:feed, threshold:0.6});
    feed.querySelectorAll(".tw-reel").forEach(el => io.observe(el));
    const at = Math.max(0, list.findIndex(r => r.slug === slug));
    if (at) feed.scrollTop = at * feed.clientHeight;
    feed.tabIndex = -1; feed.focus({preventScroll:true});
  });
}

V["watch-submit"] = () => `${phead(`<a href="#watch">Talent to Watch</a> / Get featured`,"Talent to Watch","Get featured on Talent to Watch.","Send us your best performance video. The Kaydulf team picks artists to brand and feature in the Talent to Watch feed, with buttons to your Instagram and TikTok.", "singer-mic")}
<section><div class="wrap form-grid">
  <div><h2 style="font-size:28px">How it works</h2>
    <div class="facts"><div><b>1. Send your video</b><span>Paste a link to your best performance: Instagram, TikTok, YouTube or Google Drive.</span></div><div><b>2. We review</b><span>The Kaydulf team watches every video and picks who gets featured.</span></div><div><b>3. You go live</b><span>We brand your video and add it to the feed, with buttons to your pages. You get your own link to share.</span></div></div>
    <h2 style="font-size:22px;margin-top:32px">What makes a great video</h2>
    <div class="facts"><div><b>Vertical</b><span>Filmed upright on a phone, like a Reel or TikTok.</span></div><div><b>15 to 60 seconds</b><span>Your strongest part: the hook or the chorus.</span></div><div><b>Clear sound, good light</b><span>We need to hear your voice and see your face.</span></div><div><b>Covers are welcome</b><span>Tell us the original artist so we can credit them.</span></div></div>
    <p class="muted" style="margin-top:28px">It's free. Requests are private: only the Kaydulf team sees them. Not every video can be featured, and we'll contact you by email or WhatsApp if yours is picked.</p>
  </div>
  <div class="card" id="twfCard">
    <form id="twfForm" novalidate><p hidden><label>Leave empty <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
      <div class="row2"><div class="field"><label for="f-name">Stage name</label><input id="f-name" name="name" required maxlength="80" placeholder="e.g. Asha Real"><span class="errmsg"></span></div>
      <div class="field"><label for="f-song">Song title</label><input id="f-song" name="song" required maxlength="120" placeholder="For a cover: E Don Be (2Baba cover)"><span class="errmsg"></span></div></div>
      <div class="field"><label for="f-video">Link to your video</label><input id="f-video" name="video" type="url" required placeholder="Instagram, TikTok, YouTube or Google Drive link"><span class="errmsg"></span></div>
      <div class="row2"><div class="field"><label for="f-ig">Your Instagram</label><input id="f-ig" name="instagram" type="url" placeholder="https://www.instagram.com/yourname"><span class="errmsg"></span></div>
      <div class="field"><label for="f-tt">Your TikTok</label><input id="f-tt" name="tiktok" type="url" placeholder="https://www.tiktok.com/@yourname"><span class="errmsg"></span></div></div>
      <div class="field"><label for="f-stream">Streaming link <span class="opt">(optional, if the song is out)</span></label><input id="f-stream" name="stream" type="url" placeholder="Spotify, Audiomack, Boomplay, Apple Music or a smart link"><span class="errmsg"></span></div>
      <div class="row2"><div class="field"><label for="f-email">Your email</label><input id="f-email" name="email" type="email" autocomplete="email" required><span class="errmsg"></span></div>
      <div class="field"><label for="f-wa">WhatsApp number <span class="opt">(optional)</span></label><input id="f-wa" name="whatsapp" type="tel" autocomplete="tel" maxlength="40" placeholder="+234 …"><span class="errmsg"></span></div></div>
      <div class="row2"><div class="field"><label for="f-country">Country</label><input id="f-country" name="country" required maxlength="60" autocomplete="country-name"><span class="errmsg"></span></div>
      <div class="field"><label for="f-city">City <span class="opt">(optional)</span></label><input id="f-city" name="city" maxlength="60"><span class="errmsg"></span></div></div>
      <div class="field"><label for="f-note">Anything we should know? <span class="opt">(optional)</span></label><textarea id="f-note" name="note" rows="3" maxlength="500" placeholder="For a cover, name the original artist. Tell us about the song or an upcoming release."></textarea><span class="errmsg"></span></div>
      <div class="field"><label class="consent" for="f-age" style="display:flex;gap:10px;align-items:flex-start;text-transform:none;letter-spacing:0;font:400 15px/1.45 var(--body);color:var(--fg)"><input id="f-age" name="age" type="checkbox" required style="width:20px;min-height:20px;margin-top:2px;flex:none"> I am 18 or older, or my parent or guardian has agreed to this.</label><span class="errmsg"></span></div>
      <div class="field"><label class="consent" for="f-rights" style="display:flex;gap:10px;align-items:flex-start;text-transform:none;letter-spacing:0;font:400 15px/1.45 var(--body);color:var(--fg)"><input id="f-rights" name="rights" type="checkbox" required style="width:20px;min-height:20px;margin-top:2px;flex:none"> This is my own performance, and I have the rights (or permission) for the music in it.</label><span class="errmsg"></span></div>
      <div class="field"><label class="consent" for="f-brand" style="display:flex;gap:10px;align-items:flex-start;text-transform:none;letter-spacing:0;font:400 15px/1.45 var(--body);color:var(--fg)"><input id="f-brand" name="brand" type="checkbox" required style="width:20px;min-height:20px;margin-top:2px;flex:none"> If picked, Kaydulf may brand this video and post it on kaydulfconsults.com and Kaydulf's social media pages, crediting me.</label><span class="errmsg"></span></div>
      <button class="btn btn-gold" type="submit">Send my video</button>
      <p class="tzline" id="twfNote" aria-live="polite"></p>
    </form>
  </div>
</div></section>`;
const TWF_VIDEO = /^https:\/\/((www\.|m\.)?instagram\.com\/|(www\.|vm\.|vt\.|m\.)?tiktok\.com\/|(www\.|m\.)?youtube\.com\/|youtu\.be\/|drive\.google\.com\/|(www\.)?dropbox\.com\/|we\.tl\/|(www\.)?wetransfer\.com\/|(www\.)?icloud\.com\/)/i;
function wireFeature(){
  const f = document.getElementById("twfForm"); if (!f) return;
  const note = document.getElementById("twfNote");
  const fix = u => { u = u.trim(); return u && !/^https?:\/\//i.test(u) && /^[\w-]+(\.[\w-]+)+\//.test(u) ? "https://" + u : u.replace(/^http:\/\//i, "https://"); };
  f.addEventListener("input", e => { if (e.target.closest(".field.err") && e.target.id) setErr(e.target, ""); });
  f.addEventListener("submit", e => {
    e.preventDefault(); if (f["bot-field"].value) return; let bad = null;
    ["video","instagram","tiktok","stream"].forEach(k => { f[k].value = fix(f[k].value); });
    const chk = (el, ok, msg) => { setErr(el, ok ? "" : msg); if (!ok && !bad) bad = el; };
    const url = v => /^https:\/\/[^\s<>"]+\.[^\s<>"]+$/i.test(v);
    chk(f.name, f.name.value.trim(), "Enter your stage name.");
    chk(f.song, f.song.value.trim(), "Enter the song title.");
    chk(f.video, TWF_VIDEO.test(f.video.value), "Paste a link to your video on Instagram, TikTok, YouTube or Google Drive.");
    const ig = f.instagram.value, tt = f.tiktok.value;
    chk(f.instagram, (!ig || /instagram\.com\//i.test(ig)) && (ig || tt), ig ? "That doesn't look like an Instagram link." : "Add your Instagram or your TikTok, so fans can follow you.");
    chk(f.tiktok, !tt || /tiktok\.com\//i.test(tt), "That doesn't look like a TikTok link.");
    chk(f.stream, !f.stream.value || url(f.stream.value), "Enter a full link starting with https://");
    chk(f.email, isEmail(f.email.value.trim()), "Enter an email address like name@example.com.");
    chk(f.country, f.country.value.trim(), "Enter your country.");
        chk(f.age, f.age.checked, "Please confirm you are 18 or older, or have a parent or guardian's permission.");
    chk(f.rights, f.rights.checked, "Please confirm this is your performance and you have the rights.");
    chk(f.brand, f.brand.checked, "Please agree so we can feature your video if it's picked.");
    if (bad) { bad.focus(); return; }
    if (!PATH_MODE) { note.textContent = "Sending works on kaydulfconsults.com, not in this preview."; return; }
    const btn = f.querySelector('button[type="submit"]'); btn.disabled = true; btn.textContent = "Sending…";
    const fd = new FormData(); ["name","song","video","instagram","tiktok","stream","email","whatsapp","country","city","note","bot-field"].forEach(k => fd.append(k, f[k].value.trim())); fd.append("rights", "yes"); fd.append("brand", "yes"); fd.append("age", "yes");
    fetch("/api/feature", {method:"POST", body:fd}).then(r => r.json().catch(() => ({})).then(j => [r, j])).then(([r, j]) => {
      if (r.ok && j.ok) {
        const cfg = window.KDF_FORM, val = k => f[k].value.trim() || "-";
        if (cfg && cfg.type === "web3forms") fetch("https://api.web3forms.com/submit", {method:"POST", headers:{"Content-Type":"application/json","Accept":"application/json"}, body: JSON.stringify({access_key: cfg.key, subject:`Talent to Watch request: ${val("name")} — ${val("song")}`, from_name:"Kaydulf Talent to Watch", replyto:val("email"), reference:j.id, stage_name:val("name"), song:val("song"), video:val("video"), instagram:val("instagram"), tiktok:val("tiktok"), streaming:val("stream"), email:val("email"), whatsapp:val("whatsapp"), location:[f.city.value.trim(), f.country.value.trim()].filter(Boolean).join(", "), note:val("note")})}).catch(() => {});
        const card = document.getElementById("twfCard");
        card.innerHTML = `<div class="done" role="status"><p class="eyebrow">Received</p><h2>Thanks, ${esc(f.name.value.trim())}. Your video is in.</h2><p class="muted">The Kaydulf team will watch it and contact you at ${esc(f.email.value.trim())} if it's picked for Talent to Watch. Your reference: <strong>${esc(j.id)}</strong></p><div class="copyrow"><a class="btn btn-gold" href="#watch">Watch the feed</a></div></div>`;
        rewriteLinks(card); showCard(card);
      } else {
        btn.disabled = false; btn.textContent = "Send my video";
        note.textContent = {fields:"Some details are missing. Check the form and try again.", busy:"Please wait a minute before sending another video.", full:"Requests are full right now while the team reviews videos. Please try again in a few days."}[j.error] || "That didn't go through. Check your connection and try again.";
      }
    }).catch(() => { btn.disabled = false; btn.textContent = "Send my video"; note.textContent = "That didn't go through. Check your connection and try again."; });
  });
}
function initWatchTease(){
  const el = document.getElementById("twTease"); if (!el) return;
  twLoad().then(list => { if (!list.length || !document.body.contains(el)) return;
    el.innerHTML = `<div class="wrap"><div class="tw-tease-head"><h2 style="font-size:28px">Talent to Watch</h2><a href="#watch">Watch all →</a></div><div class="tw-tease">${list.map(r => `<a href="#watch-${esc(r.slug)}"><img src="${esc(r.poster)}" alt="" loading="lazy"><b>${esc(r.name)}<br><span class="muted" style="color:#F0A23A">${esc(r.song)}</span></b></a>`).join("")}</div></div>`;
    el.hidden = false; rewriteLinks(el); });
}
V.privacy = () => `${phead("Privacy","Legal","Privacy policy","Last updated December 2026.", PAGE_IMG.privacy)}
<section><div class="wrap"><div class="article">
<p>Kaydulf Consults ("we") is a music marketing agency registered in Nigeria. This policy explains what personal data we collect through this website and how we use it, in line with the Nigeria Data Protection Act 2023.</p>
<h2>What we collect</h2><ul><li>Details you send us through the contact or booking forms or by email: your name, email address, company or artist name, links to your music and your message.</li><li>Kaydulf Radio submissions: your artist name, song title, email address, and the song file or streaming link you send.</li><li>Talent to Watch requests: your stage name, song title, video link, Instagram and TikTok links, streaming link, email address, location and (if you add them) WhatsApp number and a note.</li><li>Basic technical data your browser sends when you visit, such as device and browser type.</li></ul>
<h2>Visitor statistics</h2><p>We count visits with Cloudflare Web Analytics, which does not use cookies, does not build profiles of visitors and does not record your screen, clicks or typing. We do not use session recording or advertising trackers.</p>
<h2>Fonts and embedded players</h2><p>The fonts on this site are hosted on our own servers, so your browser does not contact Google or any other font service. Spotify, YouTube and SoundCloud players load only when you press play on one; from then on, that service may collect data under its own privacy policy.</p>
<h2>Children</h2><p>Our forms are for people aged 18 or over, or younger people whose parent or guardian has agreed. Each form asks you to confirm this. If we learn that we hold data from someone under 18 without that permission, we delete it.</p>
<h2>Emails from us</h2><p>We only email you to reply to you or about your submission, profile or work with us. We do not send newsletters. If we ever do, every one will include a one-click unsubscribe link and our postal address, and we will only send them to people who have agreed to receive them.</p>
<h2>Why we use it</h2><p>Only to reply to you, arrange consultations and, if we work together, deliver our services. We rely on your consent when you contact us, and on our contract with you once we work together. We do not sell your data or use it for third-party advertising.</p>
<h2>Kaydulf Market profiles</h2><p>If you apply to Kaydulf Market, we collect the name, role, location, genres, bio, photo and links you give us, plus your email address and (if you add it) WhatsApp number. When your profile is approved, everything except your email and WhatsApp is shown publicly on kaydulfconsults.com. Your email and WhatsApp are only used by the Kaydulf team to contact you about your profile. You can ask us to change or remove your profile at any time by writing to ${EMAIL}.</p>
<h2>Where it is stored</h2><p>Form submissions are processed and stored by our website host (Cloudflare), and notifications are delivered to our email account through a form service (Web3Forms). These providers may store data outside Nigeria, under safeguards required by law.</p>
<h2>How long we keep it</h2><p>Enquiries that do not lead to an engagement are deleted within 24 months. Client records are kept for as long as the law requires.</p>
<h2>Your rights</h2><p>You can ask to see, correct, export or delete your data, withdraw consent, or object to how we use it, by writing to ${EMAIL}. You can also complain to the Nigeria Data Protection Commission (NDPC).</p>
</div></div></section>`;

V.terms = () => `${phead("Terms","Legal","Terms of use","Last updated December 2026.", PAGE_IMG.terms)}
<section><div class="wrap"><div class="article">
<p>These terms apply to your use of kaydulfconsults.com. By using the site you accept them.</p>
<h2>Information only</h2><p>Content on this site, including our Insights notes, is general information and is not legal, tax or financial advice. Get advice for your own situation before acting on it.</p>
<h2>Engagements</h2><p>Any work we do for you is governed by a separate written agreement that sets out scope, fees and timelines. Nothing on this site is an offer to provide services.</p>
<h2>Kaydulf Market</h2><p>Kaydulf Market lets artists and creatives show a free public profile. By applying, you confirm that the details, photo, music and work you share are yours or that you have permission to share them, and you allow Kaydulf Consults to display and promote your profile on this site and our social media, free of charge, until you ask us to remove it. Kaydulf reviews every application and may decline or remove any profile. Booking enquiries sent through a profile come to Kaydulf, and any work that follows is agreed in writing between the people involved; Kaydulf is not responsible for agreements it is not a party to. To report content that uses your work without permission, see "Copyright and takedown" below.</p>
<h2>Kaydulf Radio and Talent to Watch</h2><p>By submitting a song or video, you confirm that it is your own work, or that you have permission from everyone who owns it, and you allow Kaydulf Consults to play, brand and share it on this site and our social media, free of charge, crediting you. You can ask us to remove it at any time.</p>
<h2>Copyright and takedown</h2><p>We respect copyright. If you believe something on this site uses your work without permission, email ${EMAIL} with: your name and contact details; the work you own; the web address where it appears; a statement that you believe in good faith the use is not authorised; and a statement that the information in your notice is accurate and that you own the work or act for its owner. We will review it promptly, remove the content while we check if the claim is clear, and tell the person who submitted it. People who repeatedly submit work they don't own will be removed from the site.</p>
<h2>Intellectual property</h2><p>The Kaydulf name, logo and site content belong to Kaydulf Consults. Please don't reuse them without permission. Some photography is licensed from Pexels and belongs to its creators.</p>
<h2>Law</h2><p>These terms are governed by the laws of the Federal Republic of Nigeria.</p>
</div></div></section>`;

V.notfound = () => `${phead("Not found","404","This page isn't on the record.","The link may be old or mistyped.", PAGE_IMG.notfound)}<section><div class="wrap"><a class="btn btn-gold" href="#home">Back to home</a></div></section>`;


/* ---------- addresses & SEO ---------- */
const PATH_MODE = window.KDF_PATHS === true;   // real /paths/ on the live site; #hash routes in previews
const MARKET = PATH_MODE && (location.hostname.startsWith("staging.") || window.KDF_MARKET === true);   // Kaydulf Market: staging only until launch
const SITE = "https://kaydulfconsults.com";
const toPath = key => {
  if (!key || key === "home") return "/";
  if (key.startsWith("service-")) return "/services/" + key.slice(8) + "/";
  if (key.startsWith("note-")) return "/insights/" + key.slice(5) + "/";
  if (key.startsWith("services-side-")) return "/services/#side-" + key.slice(-1);
  if (key === "join") return "/market/join/";
  if (key.startsWith("talent-")) return "/market/" + key.slice(7) + "/";
  if (key.startsWith("mkcat-")) return "/market/" + key.slice(6) + "/";
  if (key.startsWith("shows-")) return "/shows/" + key.slice(6) + "/";
  if (key.startsWith("watch-")) return "/watch/" + key.slice(6) + "/";
  return "/" + key + "/";
};
const keyFromLocation = () => {
  if (!PATH_MODE) return decodeURIComponent(location.hash.slice(1)) || "home";
  const parts = location.pathname.replace(/\/index\.html$/, "/").split("/").filter(Boolean);
  if (!parts.length) return "home";
  if (parts[0] === "services" && parts[1]) return "service-" + parts[1];
  if (parts[0] === "services" && /^#side-[abc]$/.test(location.hash)) return "services-side-" + location.hash.slice(-1);
  if (parts[0] === "insights" && parts[1]) return "note-" + parts[1];
  if (parts[0] === "shows" && parts[1]) return "shows-" + parts[1];
  if (parts[0] === "watch" && parts[1]) return "watch-" + parts[1];
  if (parts[0] === "market" && parts[1]) return parts[1] === "join" ? "join" : MK_CATS.some(c => c.slug === parts[1]) ? "mkcat-" + parts[1] : "talent-" + parts[1];
  return parts[0];
};
const href = key => PATH_MODE ? toPath(key) : "#" + key;
function rewriteLinks(root){
  if (!PATH_MODE) return;
  root.querySelectorAll('a[href^="#"]').forEach(a => { if (a.hasAttribute("data-scroll")) return; const k = a.getAttribute("href").slice(1); if (k) a.setAttribute("href", toPath(k)); });
}
const strip = h => String(h).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const clip = (t, n=155) => t.length <= n ? t : t.slice(0, t.lastIndexOf(" ", n - 1)) + "…";
const SEO_SERVICE = {
  "artist-development":["Artist Development Agency in Nigeria","Artist development for African artists: sound, identity, live show and a 12-month career roadmap, from Kaydulf Consults."],
  "talent-management":["Talent & Artist Management for African Artists","Artist and talent management worldwide: offers, team coordination, calendars and long-term career planning for artists and producers."],
  "ar-production":["A&R & Production Direction for African Artists","A&R and production direction: song selection, producer and feature matchmaking and session planning for EPs and albums."],
  "brand-positioning":["Artist Brand Positioning & Creative Direction","Brand positioning for musicians: artist narrative, visual identity, press kits and content pillars rooted in African heritage."],
  "career-growth":["Music Career Growth Strategy","A three-year music career plan: releases, markets and revenue streams for established African artists and producers."],
  "emerging-talent":["Emerging Talent Discovery & Artist Incubation","Kaydulf scouts new African artists and producers and incubates the most promising through a structured first year."],
  "label-catalog":["Record Label & Catalog Strategy Consulting","Strategy for independent labels: deal review, release calendars, catalogue audits and distribution partners."],
  "publishing-rights":["Music Publishing, Splits & Royalties in Nigeria","Split sheets, ISWC and ISRC registrations, collecting societies and neighbouring rights, so artists get paid."],
  "business-structuring":["Business Structuring for Musicians & Producers","Company structure, contracts and revenue flows for music careers earning across borders."],
  "career-compliance":["Visas, Royalties & Compliance for Touring Artists","Tour visas, neighbouring rights and foreign-income paperwork for African artists performing abroad."],
  "press-pr":["Afrobeats PR & Music Press Campaigns","Music PR campaigns across Nigeria, Africa, Europe and the diaspora: press, radio, podcasts and tastemakers."],
  "sync-playlisting":["Playlist Pitching & Sync Licensing for African Music","Streaming editorial pitches, curator servicing and sync pitches to film, TV, ads and games for African music."],
  "touring-rollout":["Touring & Global Music Rollout","Market sequencing, agents, promoters and tour routing to take African artists from Lagos to Europe and North America."],
  "brand-partnerships":["Artist Brand Partnerships & Endorsements","Brand partnerships for artists: brand-fit shortlists, proposals, fee and usage-rights negotiation and delivery."]
};
function seoFor(key){
  const T = t => t + " | Kaydulf Consults";
  if (key === "home") return {title:"Kaydulf Consults — Music Marketing Agency for African Artists", desc:"Africa-rooted music marketing and creative growth agency working worldwide. Release campaigns, artist development, PR, playlisting and global rollout for independent artists and labels."};
  if (key.startsWith("service-")) { const s = SERVICES.find(x => x.slug === key.slice(8)); const m = SEO_SERVICE[key.slice(8)]; if (s && m) return {title:T(m[0]), desc:clip(m[1])}; }
  if (key.startsWith("note-")) { const n = NOTES.find(x => x.slug === key.slice(5)); if (n) return {title:T(n.title), desc:clip(strip(n.body))}; }
  const M = {
    about:["About Us — Rooted in Africa, Built for the World","Kaydulf Consults is an Africa-rooted music marketing and creative growth agency championing independent artists, emerging talent and record labels. Meet the team."],
    services:["Music Marketing & Artist Services in Nigeria","Fourteen services for artists and labels: artist development, PR, playlisting, publishing and royalties, brand partnerships and global touring."],
    insights:["Music Industry Insights for African Artists","Practical guides on royalties, release rollouts, touring abroad and sync licensing for African artists, by the Kaydulf Consults team."],
    faq:["FAQ — Music Marketing & Artist Services","Answers on how Kaydulf Consults works: who we work with, pricing, royalties, touring abroad and booking a consultation."],
    contact:["Contact — Music Marketing Agency","Tell us about your music, roster or label. Kaydulf Consults replies personally within one business day."],
    book:["Book a Music Career Consultation","Book a free 30-minute consultation with a music strategist: an honest read on your release, rights or career next steps."],
    market:["Kaydulf Market — African Music Talent","Find and book African artists, producers, DJs and creatives from Africa and the diaspora, through Kaydulf Consults."],
    join:["Join Kaydulf Market","Get a free profile where A&Rs, labels, brands and fans can find you, hear your music and book you through Kaydulf."],
    "submit-music":["Submit Your Song to Kaydulf Radio","Artists and labels: submit your song for the Kaydulf Radio playlist that plays across kaydulfconsults.com. Every submission is private and reviewed."],
    privacy:["Privacy Policy","How Kaydulf Consults collects and uses personal data, in line with the Nigeria Data Protection Act 2023."],
    terms:["Terms of Use","Terms of use for kaydulfconsults.com."]
  };
  if (key === "handled") return {title:T(`${HANDLED.name} — Your release, handled`), desc:`${HANDLED.name} by Kaydulf Consults: a WhatsApp assistant for music managers. It plans your rollout, chases your team on WhatsApp and runs your Meta ads. ${HANDLED.live ? "From ₦15,000 a month." : "Launching soon: join the waitlist."}`};
  if (key === "watch-submit") return {title:T("Get Featured on Talent to Watch"), desc:"Artists: send your best performance video to be featured on Kaydulf's Talent to Watch, with links to your Instagram and TikTok. Free, and reviewed by the Kaydulf team."};
  if (key === "watch" || key.startsWith("watch-")) return {title:T("Talent to Watch — New African Artists to Hear Now"), desc:"Short videos of the new artists Kaydulf Consults is spotlighting. Watch, then follow them on Instagram and TikTok or hear them on Kaydulf Radio."};
  if (key === "shows") return {title:T("December Shows in Lagos, Abuja, London & Paris"), desc:"Concerts and festivals in Lagos, Abuja, London and Paris, with official ticket links only. A free show guide from Kaydulf Consults."};
  if (key.startsWith("shows-")) { const c = shCity(key.slice(6)); if (c) return {title:T(`Shows in ${c.name} — Concerts & Official Tickets`), desc:clip(`${c.blurb} Dates, venues and official ticket links, checked by Kaydulf Consults. Kaydulf doesn't sell tickets.`)}; }
  if (key.startsWith("mkcat-")) { const c = mkCatOf(key.slice(6)); if (c) return {title:T(`${c.name} — Kaydulf Market`), desc:clip(`Find and book ${c.roles.slice(0, 4).map(r => r.split(" / ")[0].toLowerCase()).join(", ")} and more on Kaydulf Market. ${c.blurb} Hand-approved, with every booking handled by Kaydulf Consults.`)}; }
  if (key.startsWith("talent-")) return {title:T("Talent profile — Kaydulf Market"), desc:"An artist or creative on Kaydulf Market. Hear their music and book them through Kaydulf Consults."};
  const base = key.startsWith("services-side-") ? "services" : key;
  if (M[base]) return {title:T(M[base][0]), desc:M[base][1]};
  return {title:T("Page not found"), desc:"This page could not be found."};
}
function applySeo(key){
  const m = seoFor(key);
  document.title = m.title;
  const set = (sel, attr, val) => { const el = document.querySelector(sel); if (el) el.setAttribute(attr, val); };
  set('meta[name="description"]', "content", m.desc);
  if (PATH_MODE) {
    const url = SITE + toPath(key).replace(/#.*$/, "");
    set('link[rel="canonical"]', "href", url);
    set('meta[property="og:url"]', "content", url);
    set('meta[property="og:title"]', "content", m.title);
    set('meta[property="og:description"]', "content", m.desc);
  }
}

/* ---------- router ---------- */
const app = document.getElementById("app");
const menuBtn = document.getElementById("menuBtn"), mobileNav = document.getElementById("mobileNav");
let anim = null, clockTimer = null, bookPre = null, homeCleanup = null;

function route(){
  let h = keyFromLocation();
  if (h === "index.html") h = "home";
  let html = null, nav = h;
  if (h === "home") html = V.home();
  else if (h.startsWith("services-side-")) { html = V.services(); nav = "services"; setTimeout(()=>document.getElementById("side-"+h.slice(-1))?.scrollIntoView({block:"start"}),0); }
  else if (h.startsWith("service-")) { html = V.service(h.slice(8)); nav = "services"; }
  else if (h.startsWith("note-")) { html = V.note(h.slice(5)); nav = "insights"; }
  else if (h === "book") { html = V.book(bookPre); bookPre = null; }
  else if (h.startsWith("talent-")) { if (MARKET) html = V.talent(h.slice(7)); nav = "market"; }
  else if (h.startsWith("mkcat-")) { if (MARKET) html = V.mkcat(h.slice(6)); nav = "market"; }
  else if (h.startsWith("shows-")) { html = V.showcity(h.slice(6)); nav = "shows"; }
  else if (h === "watch-submit") { html = V["watch-submit"](); nav = "watch"; }
  else if (h.startsWith("watch-")) { html = V.watch(); nav = "watch"; }
  else if (h === "market" || h === "join") { if (MARKET) html = V[h](); nav = "market"; }
  else if (V[h] && !["service","note","notfound","talent","mkcat","showcity"].includes(h)) html = V[h]();
  if (!html) html = V.notfound();
  if (anim) { cancelAnimationFrame(anim); anim = null; }
  if (homeCleanup) { homeCleanup(); homeCleanup = null; }
  if (twOff) { twOff(); twOff = null; }
  clearInterval(clockTimer);
  app.innerHTML = html;
  rewriteLinks(app); applySeo(h);
  document.querySelectorAll(".nav a").forEach(a => { if (a.getAttribute("href") === href(nav)) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current"); });
  if (window.KDF_PRERENDER) return;
  mobileNav.classList.remove("open"); menuBtn.setAttribute("aria-expanded","false"); menuBtn.textContent = "Menu";
  if (!h.startsWith("services-side-")) window.scrollTo(0,0);
  app.focus({preventScroll:true});
  if (h !== "home" && sparkleStop) { sparkleStop(); sparkleStop = null; }
  if (h === "home") { startClocks(); initHome(); }
  if (!window.KDF_PRERENDER) initFeatured();
  if (h === "about") initAbout();
  const pv = document.querySelector(".ph-vid");
  if (pv && h === "services") {
    const set = MEDIA.servicesVideo, tg = document.querySelector(".ph-toggle");
    if (playWhenReady(pv, innerWidth <= 700 ? set.mobile : set.desktop)) {
      tg.hidden = false;
      tg.addEventListener("click", () => { if (pv.paused) { pv.play(); tg.textContent = "Pause video"; } else { pv.pause(); tg.textContent = "Play video"; } });
    }
  }
  setHeader(); initReveal();
  if (h === "contact") wireContact();
  if (h === "book") wireBook();
  if (h === "submit-music") wireSubmit();
  if (MARKET && h === "market") initMarket();
  if (MARKET && h === "join") wireJoin();
  if (MARKET && h.startsWith("talent-")) initTalent(h.slice(7));
  if (MARKET && h.startsWith("mkcat-")) initMarket(h.slice(6));
  if (h === "shows") { initShows(""); initHowto(); }
  if (h.startsWith("shows-")) initShows(h.slice(6));
  if (h === "watch-submit") wireFeature();
  if (h === "handled") wireHandled();
  else if (h === "watch" || h.startsWith("watch-")) initWatch(h.startsWith("watch-") ? h.slice(6) : "");
  if (MARKET && h === "market") initWatchTease();
  if (h === "submit-music" || h === "book") initHowto();
}

/* service CTA preselect */
document.addEventListener("click", e => {
  const a = e.target.closest("a[data-service]"); if (a) { e.preventDefault(); bookPre = a.dataset.service; go("book"); return; }
  const sc = e.target.closest("a[data-scroll]"); if (sc) { e.preventDefault(); document.getElementById(sc.dataset.scroll)?.scrollIntoView({behavior: reduceMotion() ? "auto" : "smooth"}); return; }
  if (PATH_MODE) {
    const l = e.target.closest("a[href]");
    if (l && !e.defaultPrevented && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && l.target !== "_blank" && l.origin === location.origin && !/\.[a-z0-9]{2,4}$/i.test(l.pathname)) {
      e.preventDefault();
      if (l.pathname + l.hash !== location.pathname + location.hash) history.pushState(null, "", l.pathname + l.hash);
      route(); return;
    }
  }
  const c = e.target.closest("a[data-interest]"); if (c) { sessionInterest = c.dataset.interest; }
  const cp = e.target.closest("[data-copy]"); if (cp) copyText(cp.dataset.copy, cp);
});
let sessionInterest = null;
function go(key){ if (PATH_MODE) { const p = toPath(key); if (location.pathname + location.hash !== p) history.pushState(null, "", p); route(); } else if (location.hash === "#" + key) route(); else location.hash = key; }

menuBtn.addEventListener("click", () => { const o = mobileNav.classList.toggle("open"); menuBtn.setAttribute("aria-expanded", String(o)); menuBtn.textContent = o ? "Close" : "Menu"; });

function copyText(text, btn){
  const ok = () => { const t = btn.textContent; btn.textContent = "Copied"; setTimeout(()=>btn.textContent=t,1600); };
  try { navigator.clipboard.writeText(text).then(ok, () => selectFallback(btn)); } catch(e) { selectFallback(btn); }
}
function selectFallback(btn){ const el = btn.parentElement.querySelector(".addr, .summary") || btn.closest(".done")?.querySelector(".summary"); if (!el) return; const r = document.createRange(); r.selectNodeContents(el); const s = getSelection(); s.removeAllRanges(); s.addRange(r); btn.textContent = "Selected, press Ctrl+C"; }

/* ---------- forms ---------- */
function setErr(input, msg){ const f = input.closest(".field"); f.classList.toggle("err", !!msg); const m = f.querySelector(".errmsg"); if (m) m.textContent = msg || ""; if (msg) input.setAttribute("aria-invalid","true"); else input.removeAttribute("aria-invalid"); }
const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

const showCard = card => { const r = card.getBoundingClientRect(); window.scrollTo({ top: scrollY + r.top - 90, behavior: "auto" }); };
function doneView(card, title, summary, subject){
  const href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary)}`;
  card.innerHTML = `<div class="done" role="status"><p class="eyebrow">Almost done</p><h2>${esc(title)}</h2>
  <p class="muted">Send this to <strong>${EMAIL}</strong> from your own email. Use the button below, or copy the text and paste it into a new email.</p>
  <div class="summary" id="summary">${esc(summary)}</div>
  <div class="copyrow"><a class="btn btn-gold" href="${href}">Open in my email app</a><button class="btn btn-line" type="button" data-copy-summary>Copy message</button></div>
  ${emailBlock}
  <p><button class="btn btn-line btn-sm" type="button" data-restart>Edit my details</button></p></div>`;
  card.querySelector("[data-copy-summary]").addEventListener("click", e => copyText(summary, e.currentTarget));
  card.querySelector("[data-restart]").addEventListener("click", () => route());
  showCard(card);
}

const LIVE = window.KDF_LIVE === true;
function sentView(card, title, text){
  setTimeout(() => showCard(card), 0);
  card.innerHTML = `<div class="done" role="status"><p class="eyebrow">Sent</p><h2>${esc(title)}</h2><p class="muted">${esc(text)}</p><div class="copyrow"><a class="btn btn-gold" href="#home">Back to home</a><a class="btn btn-line" href="#insights">Read our field notes</a></div></div>`;
}
async function deliver(form, formName, fields, card, onSent, onFallback){
  if (form.querySelector('[name="bot-field"]').value) return;
  const cfg = window.KDF_FORM;
  if (!LIVE || !cfg) return onFallback();
  const btn = form.querySelector('button[type="submit"]'), label = btn.textContent;
  btn.disabled = true; btn.textContent = "Sending...";
  try {
    let ok = false;
    if (cfg.type === "web3forms") {
      const who = fields.name || ((fields.first || "") + " " + (fields.last || "")).trim();
      const subject = formName === "booking" ? `Consultation request — ${who} — ${fields.when || ""}` : `Website enquiry: ${fields.interest || "General"} — ${who}`;
      const r = await fetch("https://api.web3forms.com/submit", {method:"POST", headers:{"Content-Type":"application/json", "Accept":"application/json"},
        body: JSON.stringify({access_key: cfg.key, subject, from_name: "Kaydulf Website", replyto: fields.email, botcheck: "", form: formName, ...fields})});
      const j = await r.json().catch(() => ({}));
      ok = r.ok && j.success;
    } else {
      const r = await fetch("send.php", {method:"POST", headers:{"Content-Type":"application/x-www-form-urlencoded"}, body:new URLSearchParams({"form-name":formName, "bot-field":"", ...fields}).toString()});
      const j = await r.json().catch(() => ({}));
      ok = r.ok && j.ok;
    }
    if (!ok) throw new Error("send failed");
    onSent();
  } catch(e) { btn.disabled = false; btn.textContent = label; onFallback(); }
}

function wireContact(){
  const f = document.getElementById("contactForm");
  if (sessionInterest) { const sel = f.interest; [...sel.options].forEach(o => { if (o.text === sessionInterest) sel.value = o.value || o.text; }); sessionInterest = null; }
  f.addEventListener("input", e => { if (e.target.closest(".field.err")) setErr(e.target, ""); });
  f.addEventListener("submit", e => {
    e.preventDefault(); let bad = null;
    const chk = (el, ok, msg) => { setErr(el, ok ? "" : msg); if (!ok && !bad) bad = el; };
    chk(f.first, f.first.value.trim(), "Enter your first name.");
    chk(f.last, f.last.value.trim(), "Enter your last name.");
    chk(f.email, isEmail(f.email.value.trim()), "Enter an email address like name@example.com.");
    chk(f.interest, f.interest.value, "Choose what you need help with.");
    chk(f.message, f.message.value.trim().length >= 10, "Tell us a little more, at least a sentence.");
    if (bad) { bad.focus(); return; }
    const s = `Name: ${f.first.value.trim()} ${f.last.value.trim()}\nEmail: ${f.email.value.trim()}\nArtist / company: ${f.company.value.trim() || "-"}\nInterest: ${f.interest.value}\n\n${f.message.value.trim()}`;
    const card = document.getElementById("contactCard");
    deliver(f, "contact", {first:f.first.value.trim(), last:f.last.value.trim(), email:f.email.value.trim(), company:f.company.value.trim(), interest:f.interest.value, message:f.message.value.trim()}, card,
      () => sentView(card, `Thanks, ${f.first.value.trim()}. Your message is with us.`, "We'll reply personally within one business day."),
      () => doneView(card, "Your message is ready.", s, `Enquiry: ${f.interest.value} — ${f.first.value.trim()} ${f.last.value.trim()}`));
  });
}

function wireBook(){
  calMonth = 0; renderCal();
  if (PATH_MODE) fetch("/booking/blocked.json", {cache:"no-cache"}).then(r => r.ok ? r.json() : null).then(j => {
    if (j && Array.isArray(j.dates)) { BOOKED = new Set(j.dates); const keep = calMonth; renderCal(); if (calMonth !== keep) renderCal(); }
  }).catch(() => {});
  const f = document.getElementById("bookForm"), slots = document.getElementById("slots");
  const fmtLocal = d => d.toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"});
  const showLocal = localTZ && localTZ !== "Africa/Lagos";
  f.addEventListener("change", e => {
    if (e.target.name === "day") {
      document.getElementById("cal").dataset.picked = e.target.value;
      const [y,m,d] = e.target.value.split("-").map(Number);
      slots.innerHTML = SLOTS.map((h,i) => { const dt = parisDate(y,m,d,h); return `<input type="radio" name="time" id="b-t-${i}" value="${h}"><label for="b-t-${i}">${String(h).padStart(2,"0")}:00${showLocal ? `<small>${fmtLocal(dt)} yours</small>` : ""}</label>`; }).join("") + (showLocal ? `<p class="tzline" style="width:100%;margin-top:6px">Your time zone: ${esc(localTZ)}</p>` : "");
      document.getElementById("b-day-f").classList.remove("err"); document.querySelector("#b-day-f .errmsg").textContent = "";
    }
    if (e.target.name === "time") { document.getElementById("b-time-f").classList.remove("err"); document.querySelector("#b-time-f .errmsg").textContent = ""; }
  });
  f.addEventListener("input", e => { if (e.target.closest(".field.err") && e.target.id) setErr(e.target, ""); });
  f.addEventListener("submit", e => {
    e.preventDefault(); let bad = null;
    const grp = (id, ok, msg) => { const fs = document.getElementById(id); fs.classList.toggle("err", !ok); fs.querySelector(".errmsg").textContent = ok ? "" : msg; if (!ok && !bad) bad = fs.querySelector("input") || fs; };
    const chk = (el, ok, msg) => { setErr(el, ok ? "" : msg); if (!ok && !bad) bad = el; };
    const pickedVal = document.getElementById("cal").dataset.picked;
    const day = f.querySelector('input[name="day"]:checked') || (pickedVal ? {value: pickedVal} : null), time = f.querySelector('input[name="time"]:checked');
    grp("b-day-f", !!day, "Choose a day.");
    grp("b-time-f", !!time, day ? "Choose a time." : "Choose a day, then a time.");
    chk(f.name, f.name.value.trim(), "Enter your full name.");
    chk(f.email, isEmail(f.email.value.trim()), "Enter an email address like name@example.com.");
    const link = f.link.value.trim(); chk(f.link, !link || /^https?:\/\/\S+\.\S+/.test(link), "Enter a full link starting with https://");
    if (bad) { bad.focus(); return; }
    const [y,m,d] = day.value.split("-").map(Number), h = +time.value, dt = parisDate(y,m,d,h);
    const when = dt.toLocaleString("en-GB",{timeZone:"Africa/Lagos",weekday:"long",day:"numeric",month:"long",hour:"2-digit",minute:"2-digit", ...(y !== new Date().getFullYear() ? {year:"numeric"} : {})}) + " (WAT)";
    const topic = f.topic.options[f.topic.selectedIndex].text, who = f.who.value;
    const s = `Consultation request\n\nPreferred time: ${when}${showLocal ? `\nMy local time: ${dt.toLocaleString([], {weekday:"long",hour:"2-digit",minute:"2-digit"})} (${localTZ})` : ""}\nName: ${f.name.value.trim()}\nEmail: ${f.email.value.trim()}\nI am: ${who}\nTopic: ${topic}\nMusic: ${link || "-"}\n\n${f.message.value.trim() || ""}`.trim();
    const card = document.getElementById("bookCard");
    deliver(f, "booking", {name:f.name.value.trim(), email:f.email.value.trim(), who, topic, when, local_time: showLocal ? dt.toLocaleString([], {weekday:"long",hour:"2-digit",minute:"2-digit"}) + " (" + localTZ + ")" : "", link, message:f.message.value.trim()}, card,
      () => sentView(card, `Request received for ${when}.`, "We'll reply within one business day to confirm the time or offer two alternatives."),
      () => doneView(card, `Your request for ${when} is ready.`, s, `Consultation request — ${f.name.value.trim()}`));
  });
}

/* ---------- home: clocks + disc ---------- */
function startClocks(){
  const el = document.getElementById("clocks"); if (!el) return;
  const draw = () => { const now = new Date(); el.innerHTML = CITIES.map(([c,tz]) => `<span>${c} <b>${now.toLocaleTimeString("en-GB",{timeZone:tz,hour:"2-digit",minute:"2-digit"})}</b></span>`).join(""); };
  draw(); clockTimer = setInterval(draw, 20000);
}
function startDisc(){
  const cv = document.getElementById("disc"); if (!cv) return;
  const ctx = cv.getContext("2d"), reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const N = 120; let W = 0, colors = {};
  const size = () => { const r = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2); W = r.width; cv.width = r.width * dpr; cv.height = r.height * dpr; ctx.setTransform(dpr,0,0,dpr,0,0); };
  const readColors = () => { const cs = getComputedStyle(document.documentElement); colors = {gold: cs.getPropertyValue("--gold").trim(), ember: cs.getPropertyValue("--ember").trim(), line: cs.getPropertyValue("--line-strong").trim(), panel: cs.getPropertyValue("--panel").trim()}; };
  size(); readColors();
  new ResizeObserver(() => { size(); if (reduce) frame(0); }).observe(cv);
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => { readColors(); if (reduce) frame(0); });
  new MutationObserver(() => { readColors(); if (reduce) frame(0); }).observe(document.documentElement, {attributes:true, attributeFilter:["data-theme"]});
  function frame(t){
    const c = W / 2, R = W * 0.46, inner = W * 0.22;
    ctx.clearRect(0,0,W,W);
    ctx.fillStyle = colors.panel; ctx.beginPath(); ctx.arc(c,c,R*0.78,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle = colors.line; ctx.lineWidth = 1;
    for (let r = inner; r < R*0.78; r += W*0.018) { ctx.beginPath(); ctx.arc(c,c,r,0,Math.PI*2); ctx.stroke(); }
    const s = t / 1000, rot = s * 0.08;
    const g = ctx.createLinearGradient(0,0,W,W); g.addColorStop(0, colors.gold); g.addColorStop(1, colors.ember);
    ctx.strokeStyle = g; ctx.lineCap = "round"; ctx.lineWidth = Math.max(2, W * 0.008);
    for (let i = 0; i < N; i++) {
      const a = i / N * Math.PI * 2 + rot;
      const v = 0.5 + 0.5 * Math.sin(i * 0.31 + s * 1.6) * Math.cos(i * 0.13 - s * 0.9) + 0.25 * Math.sin(i * 0.9 + s * 2.3);
      const len = W * (0.02 + 0.075 * Math.max(0, v));
      const r0 = R * 0.82;
      ctx.beginPath(); ctx.moveTo(c + Math.cos(a) * r0, c + Math.sin(a) * r0); ctx.lineTo(c + Math.cos(a) * (r0 + len), c + Math.sin(a) * (r0 + len)); ctx.stroke();
    }
    if (!reduce) anim = requestAnimationFrame(frame);
  }
  if (reduce) frame(4000); else anim = requestAnimationFrame(frame);
}


/* ---------- home: header state, video, reveals, services panel ---------- */
const topEl = document.querySelector(".top");
function setHeader(){
  const overImage = !!document.querySelector("#app > .hero2, #app > .phead.img, #app > .ab-hero");
  topEl.classList.toggle("over", overImage && window.scrollY < 40 && !mobileNav.classList.contains("open"));
  topEl.classList.toggle("dark", !!document.querySelector("#app > .ab-hero") && !topEl.classList.contains("over"));
}
addEventListener("scroll", setHeader, {passive:true});
menuBtn.addEventListener("click", setHeader);

const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const saveData = () => !!(navigator.connection && navigator.connection.saveData);

function playWhenReady(v, src){
  if (!v || reduceMotion() || saveData()) return false;
  if (!v.src) {
    const webm = v.canPlayType('video/webm; codecs="vp9"'), mp4 = v.canPlayType('video/mp4; codecs="avc1.42E01E"');
    const pickSrc = webm ? src.webm : mp4 ? src.mp4 : null;
    if (!pickSrc) return false;
    v.src = pickSrc;
  }
  const p = v.play();
  const ok = () => v.classList.add("playing");
  if (p && p.then) p.then(ok, () => {}); else ok();
  return true;
}


/* ---------- Season's greetings: shows 1 Dec – 6 Jan (Lagos time) every year, then switches off by itself ---------- */
const IN_SEASON = (() => { if (window.KDF_PRERENDER) return false; const k = parisYMD(new Date()); return k.m === 11 || (k.m === 0 && k.d <= 6); })();
let sparkleStop = null;
function seasonSetup(){
  if (!IN_SEASON) return;
  document.querySelectorAll(".season-only").forEach(e => e.hidden = false);
  document.body.classList.add("is-season");
  const bar = document.getElementById("seasonBar"); let closed = false;
  try { closed = sessionStorage.getItem("kdf_season_x") === "1"; } catch(e) {}
  if (!closed) bar.hidden = false;
  document.getElementById("seasonX").addEventListener("click", () => { bar.hidden = true; try { sessionStorage.setItem("kdf_season_x","1"); } catch(e) {} });
}
function startSparkles(){
  if (sparkleStop) { sparkleStop(); sparkleStop = null; }
  const hero = document.querySelector(".hero2");
  if (!IN_SEASON || !hero || reduceMotion()) return;
  const cv = document.createElement("canvas"); cv.className = "sparkles"; cv.setAttribute("aria-hidden","true"); hero.appendChild(cv);
  const ctx = cv.getContext("2d"); let W, H, raf, vis = true;
  const size = () => { const r = hero.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; ctx.setTransform(d,0,0,d,0,0); };
  size();
  const N = innerWidth < 700 ? 34 : 70;
  const P = Array.from({length: N}, () => ({ x: Math.random() * W, y: Math.random() * H, r: .6 + Math.random() * 1.9, s: .15 + Math.random() * .45, w: Math.random() * 6.28, a: .25 + Math.random() * .6, star: Math.random() < .14 }));
  const draw = () => {
    ctx.clearRect(0,0,W,H);
    for (const p of P) {
      p.y += p.s; p.w += .01; p.x += Math.sin(p.w) * .25;
      if (p.y > H + 6) { p.y = -6; p.x = Math.random() * W; }
      const tw = p.a * (.65 + .35 * Math.sin(p.w * 3));
      if (p.star) { ctx.strokeStyle = `rgba(240,162,58,${tw})`; ctx.lineWidth = 1; const L = p.r * 3; ctx.beginPath(); ctx.moveTo(p.x - L, p.y); ctx.lineTo(p.x + L, p.y); ctx.moveTo(p.x, p.y - L); ctx.lineTo(p.x, p.y + L); ctx.stroke(); }
      ctx.fillStyle = p.star ? `rgba(255,220,160,${tw})` : `rgba(242,237,228,${tw * .8})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
    }
    if (vis) raf = requestAnimationFrame(draw);
  };
  const io = new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); } }, {threshold: 0});
  io.observe(hero); addEventListener("resize", size);
  raf = requestAnimationFrame(draw);
  sparkleStop = () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener("resize", size); cv.remove(); };
}

function initHome(){
  startSparkles();
  const cleanups = [];
  const hv = document.getElementById("heroVid"), tog = document.getElementById("vidToggle");
  const heroSrc = innerWidth <= 700 ? MEDIA.heroVideoMobile : MEDIA.heroVideo;
  if (playWhenReady(hv, heroSrc)) {
    tog.hidden = false;
    tog.addEventListener("click", () => { if (hv.paused) { hv.play(); tog.textContent = "Pause video"; } else { hv.pause(); tog.textContent = "Play video"; } });
  }
  const cv = document.getElementById("cultureVid");
  if (cv && innerWidth > 700 && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) playWhenReady(cv, MEDIA.cultureVideo); else if (!cv.paused) cv.pause();
    }), {rootMargin:"200px"});
    io.observe(cv); cleanups.push(() => io.disconnect());
  }
  const vis = () => { if (document.hidden) { hv && hv.pause(); cv && cv.pause(); } else if (hv && hv.src && tog.textContent === "Pause video") hv.play().catch(()=>{}); };
  document.addEventListener("visibilitychange", vis); cleanups.push(() => document.removeEventListener("visibilitychange", vis));

  const list = document.getElementById("svcList");
  if (list) {
    const imgs = document.querySelectorAll(".svc-panel img"), cap = document.getElementById("svcCap"), rows = list.querySelectorAll(".svc-row");
    const pick = i => { rows.forEach((r,k) => r.classList.toggle("on", k===i)); imgs.forEach((im,k) => im.classList.toggle("on", k===i)); cap.textContent = "0" + (i+1) + " / " + HOME_SERVICES[i].t; };
    rows.forEach((r,i) => { r.addEventListener("mouseenter", () => pick(i)); r.addEventListener("focus", () => pick(i)); });
  }
  homeCleanup = () => cleanups.forEach(f => f());
}

function initAbout(){
  const map = document.getElementById("reachMap");
  if (map) {
    if (reduceMotion() || !("IntersectionObserver" in window)) map.classList.add("drawn");
    else { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { map.classList.add("drawn"); io.disconnect(); } }), {threshold:.25}); io.observe(map); }
  }
  const p1 = document.querySelector(".ab-plate.p1"), p2 = document.querySelector(".ab-plate.p2");
  if (!p1 || reduceMotion() || innerWidth < 900) return;
  let ticking = false;
  const move = () => { const y = Math.min(scrollY, 900); p1.style.transform = `translateY(${(-y*0.06).toFixed(1)}px)`; p2.style.transform = `translateY(${(-y*0.14).toFixed(1)}px)`; ticking = false; };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(move); } };
  addEventListener("scroll", onScroll, {passive:true});
  homeCleanup = () => removeEventListener("scroll", onScroll);
}

let revealIO = null;
function initReveal(){
  if (revealIO) revealIO.disconnect();
  const els = document.querySelectorAll(".rv");
  if (reduceMotion() || !("IntersectionObserver" in window)) return;
  revealIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.remove("rv-pending"); revealIO.unobserve(e.target); } }), {rootMargin:"0px 0px -8% 0px"});
  els.forEach(el => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("rv-pending"); revealIO.observe(el); } });
}



/* ---------- Featured on Kaydulf: link songs through official players, coordinated with Kaydulf Radio ---------- */
const FEAT = { items: null, cur: null, token: 0, stopFn: null, playing: false, radioWasPlaying: false };
const loadJS = src => new Promise((res, rej) => { const old = document.querySelector(`script[src="${src}"]`); if (old) { if (old.dataset.ok) return res(); old.addEventListener("load", res); return; } const el = document.createElement("script"); el.src = src; el.async = true; el.onload = () => { el.dataset.ok = 1; res(); }; el.onerror = rej; document.head.appendChild(el); });
let ytP, spP, scP;
const ytAPI = () => ytP || (ytP = new Promise(res => { if (window.YT && YT.Player) return res(); const prev = window.onYouTubeIframeAPIReady; window.onYouTubeIframeAPIReady = () => { prev && prev(); res(); }; loadJS("https://www.youtube.com/iframe_api"); }));
const spAPI = () => spP || (spP = new Promise(res => { window.onSpotifyIframeApiReady = api => res(api); loadJS("https://open.spotify.com/embed/iframe-api/v1"); }));
const scAPI = () => scP || (scP = loadJS("https://w.soundcloud.com/player/api.js"));
const PLAT = { spotify: "Spotify", youtube: "YouTube", soundcloud: "SoundCloud" };
const safeImg = u => /^https:\/\/[\w.-]+\/[^\s'"()<>]*$/.test(u || "") ? u : "";
const featCover = t => { const im = safeImg(t.thumb); return `<div class="feat-media"${im ? ` style="background-image:url('${im}')"` : ""}>${im ? "" : `<span class="feat-initial" aria-hidden="true">${esc((t.artist || "?").trim()[0] || "?")}</span>`}<button class="feat-play" type="button" aria-label="Play ${esc(t.title)} by ${esc(t.artist)}"><span aria-hidden="true">▶</span></button><span class="feat-plat k-label">${PLAT[t.platform] || ""}</span></div>`; };
const featCard = (t, i) => `<article class="feat-card" data-i="${i}">${featCover(t)}<div class="feat-meta"><b>${esc(t.title)}</b><span>${esc(t.artist)}</span></div></article>`;
function featPlaying(tok){ if (tok !== FEAT.token) return; FEAT.playing = true; if (window.KRADIO && KRADIO.playing()) { FEAT.radioWasPlaying = true; KRADIO.pause(); } }
function featStopped(tok){ if (tok !== FEAT.token) return; FEAT.playing = false; if (FEAT.radioWasPlaying) { FEAT.radioWasPlaying = false; KRADIO.play(); } }
window.KFEAT = { radioStarted(){ if (FEAT.playing && FEAT.stopFn) { FEAT.radioWasPlaying = false; FEAT.playing = false; FEAT.stopFn(); } } };
function markCards(){
  document.querySelectorAll(".feat-card").forEach(c => { const t = FEAT.items && FEAT.items[+c.dataset.i]; c.classList.toggle("on", !!(FEAT.cur && t && t.slug === FEAT.cur.slug)); });
}
function closeFeat(){
  if (!FEAT.cur) return;
  if (FEAT.stopFn) try { FEAT.stopFn(); } catch(e) {}
  FEAT.token++; FEAT.stopFn = null; FEAT.playing = false; FEAT.cur = null;
  const d = document.getElementById("featDock"); d.hidden = true; document.getElementById("fdBody").innerHTML = ""; document.body.classList.remove("dock-open");
  if (FEAT.radioWasPlaying) { FEAT.radioWasPlaying = false; KRADIO.play(); }
  markCards();
}
async function openFeat(t){
  if (FEAT.cur && FEAT.cur.slug === t.slug) return;
  if (FEAT.cur) { if (FEAT.stopFn) try { FEAT.stopFn(); } catch(e) {} FEAT.stopFn = null; FEAT.playing = false; }
  const tok = ++FEAT.token; FEAT.cur = t;
  const dock = document.getElementById("featDock"), body = document.getElementById("fdBody");
  document.getElementById("fdTitle").textContent = `${t.title} — ${t.artist}`;
  dock.className = "feat-dock " + t.platform; dock.hidden = false; document.body.classList.add("dock-open");
  body.innerHTML = '<div class="feat-embed"></div>'; const host = body.firstChild;
  markCards();
  try {
    if (t.platform === "youtube") {
      await ytAPI(); if (tok !== FEAT.token) return;
      const pl = new YT.Player(host, { videoId: t.id, width: "100%", height: "100%", playerVars: { autoplay: 1, playsinline: 1, rel: 0, modestbranding: 1 },
        events: { onReady: e => { try { e.target.playVideo(); } catch(x) {} }, onStateChange: e => { if (e.data === 1) featPlaying(tok); else if (e.data === 0 || e.data === 2) featStopped(tok); } } });
      FEAT.stopFn = () => { try { pl.pauseVideo(); } catch(e) {} };
    } else if (t.platform === "spotify") {
      const api = await spAPI(); if (tok !== FEAT.token) return;
      api.createController(host, { uri: `spotify:${t.kind || "track"}:${t.id}`, width: "100%", height: 152 }, c => {
        let on = false;
        c.addListener("ready", () => { try { c.play(); } catch(e) {} });
        c.addListener("playback_update", e => { const d = e.data || {}; if (!d.isPaused && !on) { on = true; featPlaying(tok); } else if (d.isPaused && on) { on = false; featStopped(tok); } });
        if (tok === FEAT.token) FEAT.stopFn = () => { try { c.pause(); } catch(e) {} };
      });
    } else if (t.platform === "soundcloud") {
      await scAPI(); if (tok !== FEAT.token) return;
      const f = document.createElement("iframe"); f.allow = "autoplay"; f.title = `${t.title} by ${t.artist} on SoundCloud`;
      f.src = "https://w.soundcloud.com/player/?url=" + encodeURIComponent(t.url) + "&auto_play=true&visual=false&hide_related=true&show_comments=false&show_reposts=false";
      host.appendChild(f);
      const w = SC.Widget(f);
      w.bind(SC.Widget.Events.PLAY, () => featPlaying(tok)); w.bind(SC.Widget.Events.PAUSE, () => featStopped(tok)); w.bind(SC.Widget.Events.FINISH, () => featStopped(tok));
      FEAT.stopFn = () => { try { w.pause(); } catch(e) {} };
    }
  } catch(e) { body.innerHTML = `<a class="feat-fallback" href="${esc(t.link)}" target="_blank" rel="noopener">Open on ${PLAT[t.platform]} ↗</a>`; }
}
function initFeatured(){
  const sec = document.getElementById("featured"), grid = document.getElementById("featGrid");
  const render = () => {
    const items = FEAT.items || [];
    document.getElementById("rMore").hidden = !items.length;
    if (!sec) return;
    sec.hidden = !items.length; if (!items.length) return;
    grid.innerHTML = items.map(featCard).join("");
    grid.querySelectorAll(".feat-card").forEach(c => c.addEventListener("click", () => openFeat(items[+c.dataset.i])));
    markCards();
    if (location.hash === "#featured") setTimeout(() => sec.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth" }), 60);
  };
  if (FEAT.items) return render();
  if (!PATH_MODE) { FEAT.items = []; return render(); }
  fetch("/radio/featured.json", { cache: "no-cache" }).then(r => r.ok ? r.json() : []).then(j => {
    const arr = Array.isArray(j) ? j : (j && j.items) || [];
    FEAT.items = arr.filter(t => t && t.title && PLAT[t.platform] && (t.id || t.url));
    render();
  }).catch(() => { FEAT.items = []; render(); });
}
document.getElementById("fdClose").addEventListener("click", closeFeat);
document.addEventListener("click", e => {
  const m = e.target.closest("[data-feat]"); if (!m) return;
  e.preventDefault();
  const scroll = () => document.getElementById("featured")?.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth" });
  if (keyFromLocation() === "home") scroll(); else { go("home"); setTimeout(scroll, 300); }
});

/* ---------- Kaydulf Radio ---------- */
(function radio(){
  const audio = document.getElementById("kRadio"), bar = document.getElementById("radio"), btn = document.getElementById("rPlay"), vol = document.getElementById("rVol"), gate = document.getElementById("enter");
  if (!audio || window.KDF_PRERENDER) return;
  const store = { get:k => { try { return sessionStorage.getItem(k); } catch(e) { return null; } }, set:(k,v) => { try { sessionStorage.setItem(k,v); } catch(e) {} } };
  // Playlist: loaded from /radio/playlist.json on the live site; "Money" is the built-in fallback.
  let list = [{title:"Money", artist:"Biglans ft Shoday", link:"https://sdz.sh/Ysq78m", src:"media/music/money.mp3"}], idx = 0;
  // Spoken links: each song plays a preview (default 90 s), then the radio voice says "that was…", sometimes a station ID, then "up next…".
  const djA = document.getElementById("kDJ"), djBtn = document.getElementById("rDJ"), stream = document.getElementById("rStream"), kick = document.querySelector("#radio .r-kick");
  const DJ = { name:"Kaydulf Radio", preview:0, every:3, ids:[], on: store.get("kdj") !== "off", talking:false, count:0, fade:null, internal:false };
  const hot = on => bar.classList.toggle("hot", !!on);
  const show = t => {
    document.getElementById("rSong").textContent = t.title; document.getElementById("rArtist").textContent = t.artist;
    const s = document.getElementById("rStream"); if (t.link) { s.href = t.link; s.hidden = false; s.textContent = "Stream it ↗"; } else s.hidden = true;
    const et = document.querySelector(".enter-h .et"), ea = document.querySelector(".enter-h .ea"); if (et) { et.textContent = t.title; ea.textContent = t.artist; }
    if ("mediaSession" in navigator) try { navigator.mediaSession.metadata = new MediaMetadata({ title:t.title, artist:t.artist, album:"Kaydulf Radio", artwork:[{src:"apple-touch-icon.png", sizes:"180x180", type:"image/png"}] }); } catch(e) {}
  };
  const load = (i, autoplay) => { idx = (i + list.length) % list.length; const t = list[idx]; audio.src = t.src; audio.volume = +vol.value; hot(false); show(t); if (autoplay) { const p = audio.play(); if (p && p.catch) p.catch(() => {}); } };
  const stopFade = () => { clearInterval(DJ.fade); DJ.fade = null; };
  const segue = () => {   // end of a song: DJ talks (if there are clips), then the next song starts
    stopFade(); const prev = list[idx];
    if (list.length > 1 && shuffleOn && idx === list.length - 1) reshuffle();
    const ni = list.length > 1 ? (idx + 1) % list.length : idx, next = list[ni];
    const clips = [];
    if (DJ.on) {
      if (prev && prev.dj && prev.dj.out) clips.push(prev.dj.out);
      DJ.count++; if (DJ.ids.length && DJ.count % DJ.every === 0) clips.push(DJ.ids[Math.floor(DJ.count / DJ.every - 1) % DJ.ids.length]);
      if (next && next.dj && next.dj.in) clips.push(next.dj.in);
    }
    if (!clips.length) { if (list.length === 1) { audio.currentTime = 0; audio.play().catch(() => {}); return; } load(ni, true); return; }
    DJ.talking = true; bar.classList.add("dj"); hot(!!(prev && prev.link)); kick.textContent = "Kaydulf Radio · on air";
    if (prev && prev.link) { stream.href = prev.link; stream.textContent = `Stream ${prev.title} ↗`; }
    djA.volume = +vol.value;
    let k = 0;
    const nextClip = () => { if (k >= clips.length) { DJ.talking = false; bar.classList.remove("dj"); kick.textContent = "Kaydulf Radio"; load(ni, true); return; } djA.src = clips[k++]; djA.play().catch(() => {}); };
    djA.onended = nextClip; djA.onerror = nextClip; nextClip();
  };
  audio.addEventListener("ended", segue);
  audio.addEventListener("timeupdate", () => {
    const d = audio.duration, lim = DJ.preview && d > DJ.preview + 5 ? DJ.preview : d;
    if (!d || DJ.talking) return;
    const left = lim - audio.currentTime;
    hot(left < 20 && list[idx] && list[idx].link);
    if (lim < d && left <= 4 && !DJ.fade && !audio.paused) {   // fade out over the last 4 s of the preview
      const v0 = audio.volume, t0 = Date.now();
      DJ.fade = setInterval(() => { const k = Math.min(1, (Date.now() - t0) / 3800); audio.volume = Math.max(0, v0 * (1 - k)); if (k >= 1) { stopFade(); DJ.internal = true; audio.pause(); DJ.internal = false; segue(); } }, 80);
    }
  });
  djA.addEventListener("play", () => sync()); djA.addEventListener("pause", () => sync());
  // Shuffle: each visitor gets their own random order; after a full round it reshuffles without repeating the last song.
  let shuffleOn = false;
  const mix = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [a[i], a[k]] = [a[k], a[i]]; } return a; };
  const reshuffle = () => { const last = list[idx]; let n = mix(list); if (n.length > 1 && n[0] === last) n.push(n.shift()); list = n; idx = -1; };
  if (PATH_MODE) fetch("/radio/playlist.json", {cache:"no-cache"}).then(r => r.ok ? r.json() : null).then(j => {
    const tracks = Array.isArray(j) ? j : (j && Array.isArray(j.tracks) ? j.tracks : null);
    const ok = tracks && tracks.filter(t => t && t.src && t.title);
    if (j && j.dj) { DJ.name = j.dj.name || DJ.name; DJ.preview = +j.dj.previewSec || 0; DJ.every = +j.dj.every || 3; DJ.ids = (j.dj.ids || []).filter(Boolean); }
    if (ok && ok.some(t => t.dj && (t.dj.in || t.dj.out))) { djBtn.hidden = false; djBtn.setAttribute("aria-pressed", String(DJ.on)); }
    if (ok && ok.length) { shuffleOn = !Array.isArray(j) && !!j.shuffle; list = shuffleOn ? mix(ok) : ok; if (audio.paused && !DJ.talking) load(0, false); }
  }).catch(() => {});
  const sync = () => { const on = !audio.paused || (DJ.talking && !djA.paused); bar.classList.toggle("playing", on); bar.classList.remove("nudge"); btn.setAttribute("aria-label", on ? "Pause music" : "Play music"); };
  const play = () => { if (DJ.talking) { djA.volume = +vol.value; djA.play().catch(() => {}); return; } if (!DJ.fade) audio.volume = +vol.value; const p = audio.play(); if (p && p.catch) p.catch(() => { bar.classList.add("nudge"); }); };
  const pauseAll = () => { stopFade(); if (DJ.talking) djA.pause(); else { audio.pause(); audio.volume = +vol.value; } };
  djBtn.addEventListener("click", () => { DJ.on = !DJ.on; djBtn.setAttribute("aria-pressed", String(DJ.on)); store.set("kdj", DJ.on ? "on" : "off"); });
  audio.addEventListener("play", () => { sync(); store.set("kr","on"); if (window.KFEAT) KFEAT.radioStarted(); });
  window.KRADIO = { audio, play, pause: pauseAll, playing: () => !audio.paused || (DJ.talking && !djA.paused) };
  audio.addEventListener("pause", () => { sync(); if (!DJ.internal && !DJ.talking) store.set("kr","off"); });
  btn.addEventListener("click", () => KRADIO.playing() ? pauseAll() : play());
  vol.addEventListener("input", () => { if (!DJ.fade) audio.volume = +vol.value; djA.volume = +vol.value; });
  if ("mediaSession" in navigator) {
    try {
      navigator.mediaSession.setActionHandler("play", play);
      navigator.mediaSession.setActionHandler("pause", () => pauseAll());
      ["nexttrack","previoustrack","seekforward","seekbackward","seekto"].forEach(a => { try { navigator.mediaSession.setActionHandler(a, null); } catch(e) {} });
    } catch(e) {}
  }
  const showBar = () => { bar.hidden = false; };
  const closeGate = withSound => {
    if (withSound) play();
    showBar();
    gate.classList.add("out"); setTimeout(() => { gate.hidden = true; gate.classList.remove("out"); }, 500);
    store.set("kr_seen","1"); if (!withSound) store.set("kr","off");
    document.getElementById("app").focus({preventScroll:true});
  };
  const prev = store.get("kr");
  // Google penalises full-screen pop-ups for mobile visitors arriving from search, so they get the compact player instead.
  const refHost = (() => { try { return new URL(document.referrer).hostname; } catch(e) { return ""; } })();
  const fromSearch = /(^|\.)(google|bing|duckduckgo|yahoo|yandex|baidu|ecosia)\./i.test(refHost);
  if (((fromSearch && matchMedia("(max-width: 820px)").matches) || /^\/watch(\/|$)/.test(location.pathname)) && !store.get("kr_seen")) { store.set("kr_seen","1"); bar.hidden = false; bar.classList.add("nudge"); }
  else if (store.get("kr_seen")) {
    // Returning within the same visit: browsers need a tap before sound, so resume on the first interaction if music was on.
    showBar();
    if (prev === "on") {
      bar.classList.add("nudge");
      const resume = e => { if (e.target.closest && e.target.closest("#radio")) return; play(); off(); };
      const off = () => ["pointerdown","keydown"].forEach(t => removeEventListener(t, resume, true));
      ["pointerdown","keydown"].forEach(t => addEventListener(t, resume, true));
    }
  } else {
    gate.hidden = false;
    document.getElementById("enterSound").addEventListener("click", () => closeGate(true));
    document.getElementById("enterQuiet").addEventListener("click", () => closeGate(false));
    gate.addEventListener("keydown", e => { if (e.key === "Escape") closeGate(false); });
    gate.querySelector(".enter-submit")?.addEventListener("click", () => closeGate(false));
    setTimeout(() => document.getElementById("enterSound").focus(), 50);
  }
})();

seasonSetup();
document.getElementById("yr").textContent = new Date().getFullYear();
if (PATH_MODE && !window.KDF_PRERENDER) shLoad().then(l => { if (!shUpcoming(l).length || document.querySelector('.nav a[href="/shows/"], .nav a[href="#shows"]')) return;
  const after = (sel) => document.querySelector(sel)?.insertAdjacentHTML("afterend", `<a href="${href("shows")}">Shows</a>`);
  after('.nav a[href="/market/"], .nav a[href="#market"]'); after('#mobileNav a[href="/market/"], #mobileNav a[href="#market"]'); });
if (PATH_MODE && !window.KDF_PRERENDER) twLoad().then(l => { if (!l.length || document.querySelector('.nav a[href="/watch/"], .nav a[href="#watch"]')) return;
  const after = (sel) => document.querySelector(sel)?.insertAdjacentHTML("afterend", `<a href="${href("watch")}">Watch</a>`);
  after('.nav a[href="/market/"], .nav a[href="#market"]'); after('#mobileNav a[href="/market/"], #mobileNav a[href="#market"]'); });
if (MARKET && !document.querySelector('.nav a[href="#market"], .nav a[href="/market/"]')) {   // add the market to the menus once (saved pages may already have it)
  document.querySelector('.nav a[href="#services"], .nav a[href="/services/"]')?.insertAdjacentHTML("afterend", '<a href="#market">Market</a>');
  document.querySelector('#mobileNav a[href="#services"], #mobileNav a[href="/services/"]')?.insertAdjacentHTML("afterend", '<a href="#market">Market</a>');
}
if (PATH_MODE) {
  if (location.hash && location.pathname === "/" && !/^#(side-|featured$)/.test(location.hash)) { const k = decodeURIComponent(location.hash.slice(1)); history.replaceState(null, "", toPath(k)); }  // old #links keep working
  rewriteLinks(document);
  addEventListener("popstate", route);
} else addEventListener("hashchange", route);
if (window.KDF_PRERENDER) window.__kdf = { render(key){ history.replaceState(null, "", PATH_MODE ? toPath(key) : "#" + key); route(); return {html: app.innerHTML, seo: seoFor(key)}; }, keys(){ return ["home","about","services",...SERVICES.map(s=>"service-"+s.slug),"insights",...NOTES.map(n=>"note-"+n.slug),"faq","contact","book","submit-music",...(MARKET ? ["market","join",...MK_CATS.map(c => "mkcat-" + c.slug)] : []),"shows",...SH_CITIES.map(c => "shows-" + c.slug),"watch","watch-submit","handled","privacy","terms"]; }, notes: NOTES.map(n=>({slug:n.slug,title:n.title,tag:n.tag})), faq: FAQ, services: SERVICES.map(s=>({slug:s.slug,title:s.title,line:s.line})) };
route();
})();
