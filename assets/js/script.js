const modMeta = {
  title: "Friday Night Funkin': Rings Of Hell",
  version: "1.5.2",
  engine: "NightmareVision",
  isActive: true
};
modMeta.director = "MaysLastPlay";

const localGalleryFiles = [
  "ROH_1.png",
  "eyx.gif",
  "12_sin_titulo_20260507230703.png",
  "1608_sin_titulo_20260630142345.png",
  "20260722160031.png",
  "283_20250827141633.png",
  "283_20250827141653.png",
  "290_20241223190216.png",
  "290_20250827140849.png",
  "323_20240911181300.png",
  "348_20250827141903.png",
  "473_20250219194453.png",
  "524_20250504193632.png",
  "600_20250827144711.png",
  "607_20250829121513.png",
  "608__20260327150251.png",
  "610__20250829222849.png",
  "SH_0003-35-07_20260521205007.png",
  "SH_20260521172733.png",
  "SH_20260521172740.png",
  "SH_20260525105215.png",
  "Untitled1735_20230927100504.png"
];

const credits = [
  { n: "MaysLastPlay", r: "Main Owner, Artist, Lead Programmer", c: "c-owner" },
  { n: "EduMakesStuff (Inski)", r: "Owner, Lead Artist, Animator", c: "c-owner" },
  { n: "Cherrinum", r: "Co-Owner, Charter", c: "c-owner" },
  { n: "Starszinark", r: "Co-Owner, Lead Charter", c: "c-owner" },
  { n: "the Gosha", r: "Lead Artist, Animator, Voice Actor", c: "c-artist" },
  { n: "Lakris", r: "Artist", c: "c-artist" },
  { n: "Steven", r: "Artist, Animator", c: "c-artist" },
  { n: "Caũa G. 546", r: "Artist", c: "c-artist" },
  { n: "HyperDream", r: "Artist", c: "c-artist" },
  { n: "Hatboy-Art", r: "Artist", c: "c-artist" },
  { n: "Xenz", r: "Artist, Animator, Charter", c: "c-artist" },
  { n: "Moxie-coder", r: "Lead Programmer", c: "c-coder" },
  { n: "JustX", r: "Programmer", c: "c-coder" },
  { n: "LJeno", r: "Programmer, Composer", c: "c-coder" },
  { n: "Inakuro", r: "Programmer", c: "c-coder" },
  { n: "LumixX", r: "Programmer", c: "c-coder" },
  { n: "deh4nk", r: "Charter", c: "c-charter" },
  { n: "Obscuryth", r: "Charter", c: "c-charter" },
  { n: "Godexely", r: "Composer", c: "c-composer" },
  { n: "A.K", r: "Composer", c: "c-composer" },
  { n: "Grimbean", r: "Lead Composer, VA", c: "c-composer" },
  { n: "Hectuah", r: "Lead Composer", c: "c-composer" },
  { n: "jayqew2yt", r: "Composer", c: "c-composer" },
  { n: "Waeavy", r: "Beta Tester", c: "c-beta" },
  { n: "Elithios", r: "Interweb Guests", c: "c-guest" },
  { n: "Ruisna", r: "Interweb Guests", c: "c-guest" },
  { n: "NMV Team", r: "NightmareVision Engine", c: "" }
];

const logs = [
  {
    v: "v1.5.2 (Chains Of Deceit Bugfix)",
    d: "September 6, 2026",
    m: "Hello there, we fixed some bugs that occured in the mod after the initial update release and heard that some chars would need to be reanimated. We'll continue to strive to improve and we thank everyone for playing the mod and showing your support. - MaysLastPlay & Funkoff Team",
    i: [
      { t: "[Adjustment]", c: "t-adj", s: "Reorganized Assets of mod" },
      { t: "[Adjustment]", c: "t-adj", s: "Updated Credits Menu" },
      { t: "[Overhaul]", c: "t-over", s: "Updated Infinite Torment Chart" },
      { t: "[Bugfix]", c: "t-bug", s: "Fixed Bug with Infinite Torment notes" },
      { t: "[Bugfix]", c: "t-bug", s: "Fixed Pause Menu" },
      { t: "[Overhaul]", c: "t-over", s: "Reanimated GF Sprite" },
      { t: "[Update]", c: "t-upd", s: "Updated NightmareVision to it's latest changes" }
    ]
  },
  {
    v: "v1.5.0 (Chains Of Deceit Update)",
    d: "September 4, 2026",
    m: "Hi there! Sorry for taking too long with this update, we had to remaster a lot of stuff and recode mod entirely, it took us more than we expected, anyways enjoy the update! This Update comes in 2 Batches:",
    i: [
      { t: "[Addition]", c: "t-add", s: "New Character - 2025X" },
      { t: "[Addition]", c: "t-add", s: "New Character - Majin" },
      { t: "[Addition]", c: "t-add", s: "New Songs: Infinite Torment, Shadow Of Divinity" },
      { t: "[Overhaul]", c: "t-over", s: "Updated Bloodnight Song" },
      { t: "[Overhaul]", c: "t-over", s: "Updated Sussus Hillus Song" },
      { t: "[Overhaul]", c: "t-over", s: "Updated Freeplay, Title, Story Mode, Credits Menus" },
      { t: "[Optimization]", c: "t-opt", s: "Optimized All Mod Assets" },
      { t: "[Overhaul]", c: "t-over", s: "Switched to NightmareVision Engine" },
      { t: "[Addition]", c: "t-add", s: "Linux, Mac (Experimental | comes in batch 2) Support" },
      { t: "[Overhaul]", c: "t-over", s: "New Warning Menu" },
      { t: "[Overhaul]", c: "t-over", s: "New Pause Menu" },
      { t: "[Addition]", c: "t-add", s: "Option To Disable Warning Menu" },
      { t: "[Improvement]", c: "t-imp", s: "Improved Stability Of Mod" }
    ]
  },
  {
    v: "v1.0.0 (Initial Release)",
    d: "May 4, 2024",
    i: [
      { t: "[Release]", c: "t-add", s: "Initial Release of Rings Of Hell!" },
      { t: "[Content]", c: "t-add", s: "Includes: Sonic.eyx and Draepostor" }
    ]
  }
];

const toggleDownloads = () => {
  const subs = document.getElementById("subs");
  if (subs) subs.classList.toggle("show");
};

const swapMenu = (id) => {
  document.querySelectorAll(".screen").forEach((el) => el.classList.remove("active"));
  const target = document.getElementById(id);
  if (target) target.classList.add("active");
};

const showImg = (src) => {
  const lbImg = document.getElementById("lb-img");
  const lightbox = document.getElementById("lightbox");
  if (lbImg && lightbox) {
    lbImg.src = src;
    lightbox.classList.add("show");
  }
};

const closeLightbox = () => {
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  if (lightbox) lightbox.classList.remove("show");
  setTimeout(() => {
    if (lbImg) lbImg.src = "";
  }, 300);
};

window.addEventListener("scroll", () => {
  const bg = document.getElementById("bg");
  if (bg) {
    bg.style.opacity = String(Math.max(0, 1 - window.scrollY / (window.innerHeight * 0.7)));
  }
});

const renderGalleryItems = (urls) => {
  const container = document.getElementById("g-con");
  if (!container) return;
  container.innerHTML = urls
    .map(
      (url) => `
      <div class="g-item" onclick="showImg('${url}')">
        <img src="${url}" alt="Rings Of Hell Artwork" loading="lazy" onload="this.classList.add('loaded')" onerror="this.parentElement.style.display='none'">
      </div>`
    )
    .join("");
};

const loadGallery = async () => {
  try {
    const res = await fetch("https://api.github.com/repos/Funkoff-Team/ringsofhell/contents/assets/gallery");
    if (!res.ok) throw new Error("GitHub API unavailable");
    const files = await res.json();
    if (!Array.isArray(files)) throw new Error("Unexpected response");

    const remoteUrls = files
      .filter((file) => file.type === "file" && /\.(png|jpg|jpeg|gif)$/i.test(file.name))
      .map((file) => file.download_url);

    if (remoteUrls.length > 0) {
      renderGalleryItems(remoteUrls);
      return;
    }
    throw new Error("No remote images found");
  } catch (err) {
    const fallbackUrls = localGalleryFiles.map((name) => `assets/gallery/${name}`);
    renderGalleryItems(fallbackUrls);
  }
};

const renderCredits = (list) => {
  const container = document.getElementById("c-con");
  const stats = document.getElementById("credits-stats");
  if (!container) return;

  container.innerHTML = list
    .map(({ n, r, c }) => `<div class="c-item"><b class="${c || ""}">${n}</b><span>${r}</span></div>`)
    .join("");

  if (stats) {
    const ownerCount = list.reduce((acc, member) => (member.c === "c-owner" ? acc + 1 : acc), 0);
    stats.textContent = `Showing ${list.length} of ${credits.length} team members (Owners/Leads in view: ${ownerCount})`;
  }
};

const filterCredits = () => {
  const queryInput = document.getElementById("credit-search");
  const roleSelect = document.getElementById("credit-role");
  const query = queryInput ? queryInput.value.trim().toLowerCase() : "";
  const role = roleSelect ? roleSelect.value : "all";

  const filtered = credits.filter((member) => {
    const matchesRole = role === "all" ? true : member.c === role;
    const matchesText =
      member.n.toLowerCase().includes(query) || member.r.toLowerCase().includes(query);
    return matchesRole && matchesText;
  });

  renderCredits(filtered);
};

let ownersHighlighted = false;
const highlightOwners = () => {
  ownersHighlighted = !ownersHighlighted;
  const ownerBadges = document.getElementsByClassName("c-owner");
  for (let i = 0; i < ownerBadges.length; i++) {
    const card = ownerBadges[i].closest(".c-item");
    if (card) {
      if (ownersHighlighted) {
        card.classList.add("highlighted");
      } else {
        card.classList.remove("highlighted");
      }
    }
  }
};

const renderLogs = (tagFilter = "all") => {
  const container = document.getElementById("cl-con");
  if (!container) return;

  container.innerHTML = logs
    .map(({ v, d, m, i }, idx) => {
      const filteredItems =
        tagFilter === "all" ? i : i.filter((item) => item.c === tagFilter);
      if (filteredItems.length === 0) return "";
      const isOpen = idx === 0 ? "open" : "";
      const isShown = idx === 0 ? "show" : "";
      return `
        <div>
          <button type="button" class="cl-head ${isOpen}" onclick="this.classList.toggle('open'); this.nextElementSibling.classList.toggle('show')">
            <div class="cl-v-wrap"><span class="cl-icn">▶</span><span class="cl-ver">${v}</span></div>
            <span class="cl-date">${d}</span>
          </button>
          <div class="cl-body ${isShown}">
            <div class="cl-inner">
              ${m ? `<p>"${m}"</p>` : ""}
              <ul class="cl-list">
                ${filteredItems.map((li) => `<li class="cl-item"><b class="${li.c}">${li.t}</b> ${li.s}</li>`).join("")}
              </ul>
            </div>
          </div>
        </div>`;
    })
    .join("");
};

const filterLogs = () => {
  const select = document.getElementById("log-filter");
  const tag = select ? select.value : "all";
  renderLogs(tag);
};

let logsExpanded = false;
const toggleAllLogs = () => {
  logsExpanded = !logsExpanded;
  const heads = document.querySelectorAll(".cl-head");
  const bodies = document.querySelectorAll(".cl-body");
  heads.forEach((h) => h.classList.toggle("open", logsExpanded));
  bodies.forEach((b) => b.classList.toggle("show", logsExpanded));
};

const toggleScanlines = () => {
  document.body.classList.toggle("no-scanlines");
  const btn = document.getElementById("scanline-btn");
  if (btn) {
    const disabled = document.body.classList.contains("no-scanlines");
    btn.textContent = disabled ? "Enable CRT Scanlines" : "Toggle CRT Scanlines";
  }
};

const formatSummaryParts = (...parts) => parts.filter(Boolean).join(" | ");

const handleFeedbackSubmit = (event) => {
  event.preventDefault();

  const name = String(document.getElementById("player-name").value).trim();
  const email = String(document.getElementById("player-email").value).trim();
  const misses = Number(document.getElementById("misses-count").value);
  const rating = Number(document.getElementById("mod-rating").value);
  const song = document.getElementById("fav-song").value;
  const version = document.getElementById("build-version").value || `v${modMeta.version}`;
  const glowColor = document.getElementById("hud-color").value;
  const comment = document.getElementById("feedback-msg").value.trim();
  const hasComment = !!comment;

  const platformRadio = document.querySelector('input[name="platform"]:checked');
  const platform = platformRadio ? platformRadio.value : "Windows";

  let platformNote = "";
  switch (platform) {
    case "Windows":
      platformNote = "Primary x64 Desktop Build";
      break;
    case "Linux":
      platformNote = "Batch 2 Native Linux Build";
      break;
    case "macOS":
      platformNote = "Experimental macOS Port";
      break;
    default:
      platformNote = "Custom Environment";
  }

  const checkedChars = [];
  document.querySelectorAll('input[name="fav_char"]:checked').forEach((cb) => {
    checkedChars.push(cb.value);
  });

  const rankLabel = misses === 0 ? "SFC (Full Combo!)" : misses <= 10 ? "A-Rank" : "Cleared";

  let stars = "";
  let count = 0;
  while (count < Math.min(rating, 10)) {
    stars += "★";
    count++;
  }

  const summary = formatSummaryParts(
    `Player: ${name} (${email})`,
    `Platform: ${platform} (${platformNote})`,
    `Song: ${song} [${rankLabel}]`,
    `Rating: ${stars} (${rating}/10)`
  );

  const output = document.getElementById("feedback-output");
  if (output) {
    output.style.borderColor = glowColor;
    output.innerHTML = `
      <span>SUBMISSION RECEIVED (${typeof rating === "number" ? "VERIFIED" : "RAW"})</span>
      <b>${summary}</b><br>
      <small>Version: ${version} | Favorites: ${checkedChars.length > 0 ? checkedChars.join(", ") : "None"} | Note: ${hasComment ? comment : "No extra comment"}</small>
    `;
  }

  console.log("[Rings Of Hell Feedback]", {
    ...modMeta,
    player: name,
    misses,
    rating,
    platform,
    checkedChars
  });
};

const handleFeedbackReset = () => {
  const ratingVal = document.getElementById("rating-val");
  if (ratingVal) ratingVal.textContent = "10";
  const output = document.getElementById("feedback-output");
  if (output) {
    output.style.borderColor = "#5a0910";
    output.innerHTML = "<span>STATUS</span><b>Form reset. Awaiting player submission...</b>";
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const [latestLog, ...previousLogs] = logs;
  console.log(
    `${modMeta.title} v${modMeta.version} loaded | Latest: ${latestLog.v} | Archived releases: ${previousLogs.length}`
  );
  loadGallery();
  renderCredits(credits);
  renderLogs("all");
});
