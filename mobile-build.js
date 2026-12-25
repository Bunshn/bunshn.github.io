// Fills #mobile with the newest phone app release, and the dev build if one is newer. If this fails,
// the plain link stays.
import { releases, link, version } from "./releases.js";

const all = await releases("mobile");
const stable = all.find((r) => !r.prerelease);
const buttons = [[all[0]?.prerelease && all[0], "Android dev build"], [stable, "Download for Android"]]
  .flatMap(([release, label]) => {
    const apk = release && release.assets.find((a) => a.name.endsWith(".apk"));
    if (!apk) return [];
    const a = link(apk.browser_download_url, `${label} ${version(release)}`);
    a.className = release === stable ? "btn primary" : "btn";
    return [a];
  });
if (buttons.length) document.querySelector("#mobile .btns").replaceChildren(...buttons.reverse());
