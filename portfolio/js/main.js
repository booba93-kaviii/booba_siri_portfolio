/* Behaviour: mobile menu, active link, lightbox, contact form. */
const nav = $("#nav"), burger = $("#burger"), links = $("#links");
burger.addEventListener("click", () => {
  const o = links.classList.toggle("open");
  burger.setAttribute("aria-expanded", o);
  burger.setAttribute("aria-label", o ? "Close menu" : "Open menu");
});
links.addEventListener("click", e => { if (e.target.closest("a")) { links.classList.remove("open"); burger.setAttribute("aria-expanded", false); } });
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 10), { passive: true });

const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) document.querySelectorAll(".links a").forEach(a => a.classList.toggle("active", a.dataset.id === e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section").forEach(s => io.observe(s));

const lb = $("#lightbox");
document.addEventListener("click", e => {
  const b = e.target.closest(".cert-img");
  if (b) { $("#lb-img").src = b.dataset.src; $("#lb-img").alt = b.dataset.alt; lb.showModal(); }
  if (e.target === lb || e.target.id === "lb-close") lb.close();
});

const form = $("#form");
form.addEventListener("submit", async e => {
  e.preventDefault();
  const st = $("#f-status"), btn = form.querySelector("button");
  st.className = "";
  if (!form.name.value.trim() || !/^\S+@\S+\.\S+$/.test(form.email.value) || !form.message.value.trim()) {
    st.textContent = "Please fill in your name, a valid email and a message."; st.className = "err"; return;
  }
  if (form.botcheck.value) return;
  const key = DATA.contactForm.web3formsKey;
  if (!key || key.startsWith("YOUR_")) { st.textContent = "Form is not set up yet. Add your Web3Forms key in js/data.js."; st.className = "err"; return; }
  btn.disabled = true; btn.textContent = "Sending...";
  try {
    const r = await fetch("https://api.web3forms.com/submit", {
      method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: key, name: form.name.value, email: form.email.value, message: form.message.value, subject: "New portfolio message", botcheck: "" })
    });
    const j = await r.json();
    if (!j.success) throw new Error();
    st.textContent = "Thank you! Your message was sent."; st.className = "ok"; form.reset();
  } catch { st.textContent = "Message could not be sent. Please email me directly."; st.className = "err"; }
  btn.disabled = false; btn.textContent = "Send message";
});

/* Intro video: if the file is missing, show a friendly note instead of a broken player */
const vid = $("#vid");
if (vid) vid.querySelector("source").addEventListener("error", () => {
  vid.querySelector("video").hidden = true; vid.querySelector(".vid-missing").hidden = false;
});
