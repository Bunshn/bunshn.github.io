// Fills #dev with the newest dev build. GitHub has no fixed address for one, only for the latest
// release. If this fails, or a release is newer, the plain link to all releases stays.
const kinds = [
  ["-windows-x86_64-setup.exe", "Windows installer"],
  ["-windows-x86_64.zip", "Windows zip"],
  ["-linux-x86_64.deb", "Linux .deb"],
  ["-linux-x86_64.tar.gz", "Linux tar.gz"],
];
const res = await fetch("https://api.github.com/repos/Bunshn/bunshn/releases?per_page=100");
// GitHub does not list them by date: dev.9 can come before dev.12.
const [build] = res.ok ? (await res.json()).sort((a, b) => b.published_at.localeCompare(a.published_at)) : [];
if (build?.prerelease) {
  const links = kinds.flatMap(([end, label]) => {
    const asset = build.assets.find((a) => a.name.endsWith(end));
    if (!asset) return [];
    const a = document.createElement("a");
    a.className = "btn";
    a.href = asset.browser_download_url;
    a.textContent = label;
    return [a];
  });
  if (links.length) {
    document.querySelector("#dev .btns").replaceChildren(...links);
    const date = new Date(build.published_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
    const notes = document.createElement("a");
    notes.href = build.html_url;
    notes.textContent = "what changed";
    document.querySelector("#dev-version").replaceChildren(`${build.tag_name.replace(/^v/, "")}, ${date}: `, notes);
  }
}
