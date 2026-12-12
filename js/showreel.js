import films from "./showreel-films.js";

const players = [];
for (const film of [...films].sort((a,b) => a.order - b.order)) {
  const card = document.querySelector("#film").content.cloneNode(true);
  const find = selector => card.querySelector(selector);
  const video = find("video");
  const button = find("button");
  const error = find('[role="alert"]');
  const seconds = Math.round(film.runtime);
  const time = Math.floor(seconds/60) + ":" + String(seconds%60).padStart(2,"0");
  find("img").src = film.poster;
  find("h3").textContent = film.title;
  find(".eyebrow").textContent = film.category;
  find(".reel-meta").textContent = [time, film.role, film.context].filter(Boolean).join(" · ");
  find(".reel-description").textContent = film.description;
  if (film.platform) {
    const credit = document.createElement("p");
    credit.className = "reel-credit";
    credit.textContent = "AI visuals · ";
    if (film.platformUrl) {
      const link = document.createElement("a");
      link.href = film.platformUrl;
      link.textContent = film.platform;
      link.className = "text-link";
      credit.append(link);
    } else {
      credit.append(film.platform);
    }
    find("article").append(credit);
  }
  error.querySelector("a").href = film.video;
  button.setAttribute("aria-label", "Play " + film.title + ", " + time);
  video.setAttribute("aria-label", film.title);
  players.push(video);
  video.addEventListener("play", () => {
    for (const other of players) if (other !== video) other.pause();
  });
  video.addEventListener("error", () => error.hidden = false);
  button.addEventListener("click", () => {
    button.hidden = true;
    video.hidden = false;
    video.src = film.video;
    video.focus({preventScroll:true});
    video.play().catch(e => { if (e.name !== "AbortError") error.hidden = false; });
  });
  document.getElementById(film.orientation).querySelector(".reel-grid").append(card);
}
