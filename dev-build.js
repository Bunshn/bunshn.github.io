// Fills #dev with the newest dev build. GitHub has no fixed address for one, only for the latest
// release. If this fails, or a release is newer, the plain links stay.
import { releases, link, downloads, version, date } from "./releases.js";

const [build] = await releases();
if (build?.prerelease) {
  const links = downloads(build);
  if (links.length) {
    document.querySelector("#dev .btns").replaceChildren(...links);
    document.querySelector("#dev-version").replaceChildren(`${version(build)}, ${date(build)}: `, link("/dev/", "what changed"));
  }
}
