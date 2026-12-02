/* Builds every section from DATA. Small reusable template functions. */
const $ = (s) => document.querySelector(s);
const P = DATA.person;
const ICON = {
  in: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3V9.75zm6.5 0h3.8v1.6h.06c.53-1 1.82-2.06 3.75-2.06 4 0 4.75 2.63 4.75 6.05V21h-4v-4.9c0-1.17-.02-2.67-1.63-2.67-1.63 0-1.88 1.27-1.88 2.58V21h-4V9.75z"/></svg>',
  gh: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.2L4.4 7H19.6L12 12.2zM4 9.3V17h16V9.3l-8 5.4-8-5.4z"/></svg>'
};
const social = () => [
  P.linkedin && `<a href="${P.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn profile">${ICON.in}</a>`,
  P.github && `<a href="${P.github}" target="_blank" rel="noopener" aria-label="GitHub profile">${ICON.gh}</a>`,
  `<a href="mailto:${P.email}" aria-label="Send an email">${ICON.mail}</a>`
].filter(Boolean).join("");

const head = (t, sub) => `<div class="head"><h2>${t}</h2>${sub ? `<p>${sub}</p>` : ""}</div>`;
const btn = (href, label, cls = "btn-line", tip = "Coming soon") =>
  href ? `<a class="btn ${cls}" href="${href}" target="_blank" rel="noopener">${label}</a>`
       : `<span class="btn ${cls} off" role="link" aria-disabled="true" title="${tip}">${label}<small>${tip}</small></span>`;

function placeholder(title) {
  const t = encodeURIComponent(title.split(" ").map(w => w[0]).slice(0, 3).join(""));
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 360'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%230A1F44'/%3E%3Cstop offset='1' stop-color='%232D6FB8'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='640' height='360' fill='url(%23g)'/%3E%3Cg stroke='%237FB5F0' stroke-opacity='.25' fill='none'%3E%3Cpath d='M0 260h140l40-60 70 90 60-120 80 80h250'/%3E%3C/g%3E%3Ctext x='320' y='205' font-family='sans-serif' font-size='96' font-weight='700' fill='%23DCEBFA' text-anchor='middle'%3E${t}%3C/text%3E%3C/svg%3E`;
}

function renderAll() {
  $("#links").innerHTML = [["home","Home"],["about","About"],["skills","Skills"],["projects","Projects"],["education","Education"],["certificates","Certificates"],["exploring","Learning"],["contact","Contact"]]
    .map(([id, l]) => `<li><a href="#${id}" data-id="${id}">${l}</a></li>`).join("");

  $("#hero").innerHTML = `
    <div class="hero-text">
      <h1>Hi, I'm ${P.name}</h1>
      <p class="tag">${P.tagline}</p>
      ${P.intro.map(p => `<p>${p}</p>`).join("")}
      <div class="actions">
        <a class="btn btn-solid" href="${P.resume}" target="_blank" rel="noopener">View Resume</a>
        <a class="btn btn-line" href="#projects">Explore My Projects</a>
        <div class="social">${social()}</div>
      </div>
    </div>
    <div class="photo"><img src="${P.photo}" width="600" height="600" alt="Portrait of ${P.name}, wearing a black blazer"></div>`;

  $("#about-c").innerHTML = head("About me") + `
    <div class="about">
      <div class="prose">${P.about.map(p => `<p>${p}</p>`).join("")}</div>
      <dl class="card info">
        ${[["Name", P.name], ["Degree", P.degree], ["Institution", P.college], ["Current year", P.year], ["CGPA", P.cgpa], ["Career goal", P.goal]]
          .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}
      </dl>
    </div>
    ${DATA.video.src ? `<div class="vid" id="vid">
      <h3>Watch my introduction</h3>
      <video controls preload="metadata" playsinline poster="${DATA.video.poster}">
        <source src="${DATA.video.src}" type="video/mp4">
        ${DATA.video.captions ? `<track kind="captions" srclang="en" label="English" src="${DATA.video.captions}" default>` : ""}
      </video>
      <p class="vid-missing" hidden>Introduction video coming soon.</p>
    </div>` : ""}`;

  const lv = { Beginner: 1, Intermediate: 2, Advanced: 3 };
  $("#skills-c").innerHTML = head("Technical skills", "Levels are self-assessed and updated as I learn.") +
    DATA.skills.map(g => `<h3 class="grp">${g.group}</h3><div class="grid g3">${g.items.map(s => `
      <div class="card skill">
        <div class="skill-top"><span class="ico" aria-hidden="true">${s.name[0]}</span><strong>${s.name}</strong></div>
        ${s.learning ? '<span class="badge">Currently learning</span>' : ""}
        ${s.level ? `<div class="lvl" role="img" aria-label="${s.name} level: ${s.level}">
          ${[1,2,3].map(i => `<i class="${i <= lv[s.level] ? "on" : ""}"></i>`).join("")}<span>${s.level}</span></div>` : ""}
      </div>`).join("")}</div>`).join("");

  $("#projects-c").innerHTML = head("Projects", "Things I have built or am building.") + `<div class="grid g3">${DATA.projects.map(p => `
    <article class="card proj">
      <img loading="lazy" width="640" height="360" src="${p.image || placeholder(p.title)}" alt="${p.title} project preview">
      <div class="proj-b">
        <h3>${p.title}</h3><p>${p.desc}</p>
        <ul class="tags">${p.tech.map(t => `<li>${t}</li>`).join("")}</ul>
        <div class="actions">${btn(p.github, "GitHub", "btn-line sm")}${btn(p.demo, "Live demo", "btn-solid sm")}</div>
      </div></article>`).join("")}</div>`;

  $("#education-c").innerHTML = head("Education") + `<ol class="tl">${DATA.education.map(e => `
    <li><span class="dot"></span><div class="card">
      <h3>${e.title}</h3><p class="muted">${e.place}</p><p>${e.period}</p>${e.note ? `<p><strong>${e.note}</strong></p>` : ""}
      <div class="ach"><h4>Achievements</h4>${e.achievements.length ? `<ul>${e.achievements.map(a => `<li>${a}</li>`).join("")}</ul>` : '<p class="muted">Achievements will be added here as they come.</p>'}</div>
    </div></li>`).join("")}</ol>`;

  $("#certs-c").innerHTML = head("Certifications & achievements") + (DATA.certificates.length
    ? `<div class="grid g3">${DATA.certificates.map(c => `
      <figure class="card cert">
        <button class="cert-img" data-src="${c.image}" data-alt="${c.name} certificate" aria-label="View ${c.name} certificate larger"><img loading="lazy" src="${c.image}" alt="${c.name} certificate"></button>
        <figcaption><h3>${c.name}</h3><p>${c.org}</p><p class="muted">${c.date}</p>${c.link ? `<a href="${c.link}" target="_blank" rel="noopener">Verify certificate</a>` : ""}</figcaption>
      </figure>`).join("")}</div>`
    : `<div class="card empty"><p>No certificates yet. Add images to <code>assets/images/certificates/</code> and list them in <code>js/data.js</code>.</p></div>`);

  $("#explore-c").innerHTML = head("Currently exploring", "What I am studying right now.") + `<div class="grid g3">${DATA.exploring.map(x => `
    <div class="card learn"><h3>${x.name}</h3><span class="st ${x.status.replace(/\s/g, "").toLowerCase()}">${x.status}</span>
    ${x.progress != null ? `<div class="bar" role="progressbar" aria-valuenow="${x.progress}" aria-valuemin="0" aria-valuemax="100" aria-label="${x.name} progress"><i style="width:${x.progress}%"></i></div>` : ""}</div>`).join("")}</div>`;

  $("#contact-c").innerHTML = head("Contact me", "Let's connect, collaborate, and build something meaningful with technology.") + `
    <div class="about">
      <dl class="card info">
        <div><dt>Email</dt><dd><a href="mailto:${P.email}">${P.email}</a></dd></div>
        <div><dt>LinkedIn</dt><dd>${P.linkedin ? `<a href="${P.linkedin}" target="_blank" rel="noopener">${P.linkedin.replace("https://", "")}</a>` : "Add in data.js"}</dd></div>
        <div><dt>GitHub</dt><dd>${P.github ? `<a href="${P.github}" target="_blank" rel="noopener">${P.github.replace("https://", "")}</a>` : "Add in data.js"}</dd></div>
      </dl>
      <form id="form" class="card form" novalidate>
        <label for="f-name">Name</label><input id="f-name" name="name" autocomplete="name" required>
        <label for="f-email">Email</label><input id="f-email" name="email" type="email" autocomplete="email" required>
        <label for="f-msg">Message</label><textarea id="f-msg" name="message" rows="5" required></textarea>
        <input type="text" name="botcheck" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
        <button class="btn btn-solid" type="submit">Send message</button>
        <p id="f-status" role="status" aria-live="polite"></p>
      </form>
    </div>`;

  $("#footer").innerHTML = `
    <div><strong>${P.name} | Aspiring AI & Technology Professional</strong>
    <p>&copy; <span id="yr"></span> ${P.name}. All rights reserved.</p></div>
    <div class="social">${social()}<a href="#home" class="top">Back to top</a></div>`;
  $("#yr").textContent = new Date().getFullYear();
}
renderAll();
