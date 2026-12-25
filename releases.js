// What the home page and /dev/ share: the releases, newest first, and a build's download buttons.
const kinds = [
  ["-windows-x86_64-setup.exe", "Windows installer"],
  ["-windows-x86_64.zip", "Windows zip"],
  ["-linux-x86_64.deb", "Linux .deb"],
  ["-linux-x86_64.tar.gz", "Linux tar.gz"],
  ["-arm64.apk", "Android APK"],
];

// One repository releases both: the desktop as v1.2.3, the phone app as mobile-v1.2.3.
const tags = { desktop: /^v\d/, mobile: /^mobile-v\d/ };

// Asked once for the whole page: GitHub allows an address few requests an hour.
let list;
async function fetchList() {
  const res = await fetch("https://api.github.com/repos/Bunshn/bunshn/releases?per_page=100");
  if (!res.ok) throw new Error(`GitHub API: ${res.status}`);
  return res.json();
}

export async function releases(product = "desktop") {
  // GitHub does not list them by date: dev.9 can come before dev.12.
  const all = (await (list ??= fetchList())).filter((r) => tags[product].test(r.tag_name));
  return all.sort((a, b) => b.published_at.localeCompare(a.published_at));
}

export function link(href, text) {
  const a = document.createElement("a");
  a.href = href;
  a.textContent = text;
  return a;
}

export const downloads = (release) => kinds.flatMap(([end, label]) => {
  const asset = release.assets.find((a) => a.name.endsWith(end));
  if (!asset) return [];
  const a = link(asset.browser_download_url, label);
  a.className = "btn";
  return [a];
});

export const version = (release) => release.tag_name.replace(/^(mobile-)?v/, "");

export const date = (release) =>
  new Date(release.published_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
