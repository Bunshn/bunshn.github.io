// Fills /dev/ with the dev builds published since the latest release. If the GitHub API fails, the
// plain link to all releases stays.
import { releases, link, downloads, version, date } from "../releases.js";

function el(tag, ...children) {
  const node = document.createElement(tag);
  node.append(...children);
  return node;
}

// The inline Markdown of a release note: links (only to GitHub), `code` and **bold**. Everything
// else stays text.
function inline(text) {
  const parts = text.split(/(\[[^\]]*\]\([^)\s]*\)|`[^`]+`|\*\*[^*]+\*\*)/);
  return parts.map((part, i) => {
    if (i % 2 === 0) return part;
    if (part.startsWith("`")) return el("code", part.slice(1, -1));
    if (part.startsWith("**")) return el("b", part.slice(2, -2));
    const [, label, url] = part.match(/^\[(.*)\]\((.*)\)$/);
    return url.startsWith("https://github.com/") ? link(url, label) : label;
  });
}

// "### Heading" followed by "* entry" lines. What comes before the first heading (downloads, the
// version) is left out, as are the further paragraphs of an entry (commit message trailers).
function changes(body) {
  const sections = [];
  for (const line of (body ?? "").split(/\r?\n/)) {
    if (line.startsWith("### ")) {
      sections.push({ title: line.slice(4).replace("⚠ BREAKING CHANGES", "⚠ Breaking changes"), entries: [], open: false });
      continue;
    }
    const section = sections.at(-1);
    if (!section) continue;
    if (line.startsWith("* ")) {
      section.entries.push(line.slice(2));
      section.open = true;
    } else if (!line.trim()) {
      section.open = false;
    } else if (section.open) {
      section.entries[section.entries.length - 1] += ` ${line.trim()}`;
    }
  }
  return sections.filter((s) => s.entries.length).flatMap((s) =>
    [el("h3", s.title), el("ul", ...s.entries.map((entry) => el("li", ...inline(entry))))]);
}

const all = await releases();
const stable = all.findIndex((r) => !r.prerelease);
const builds = stable < 0 ? all : all.slice(0, stable);
const latest = document.querySelector("#latest");

if (builds.length) {
  const [newest] = builds;
  latest.replaceChildren(
    el("h2", `Newest: ${version(newest)}`),
    el("p", `${date(newest)}`),
    el("div", ...downloads(newest), Object.assign(link(newest.html_url, "On GitHub"), { className: "btn" })),
  );
  latest.lastChild.className = "btns";
  document.querySelector("#log").replaceChildren(...builds.flatMap((build) => {
    const notes = changes(build.body);
    if (!notes.length) return [];
    return el("section", el("h2", version(build)),
      el("p", `${date(build)} · `, link(build.html_url, "release on GitHub")), ...notes);
  }));
} else if (all.length) {
  const release = all[0];
  latest.replaceChildren(el("p", "No dev build is newer than the latest release, ",
    link(release.html_url, version(release)), "."));
  document.querySelector("#warning").hidden = true;
}
