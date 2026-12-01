
const $ = s => document.querySelector(s);
const get = k => { try { return JSON.parse(localStorage.getItem(k)) || []; } catch (e) { return []; } };
const set = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const inr = n => "INR " + Number(n).toLocaleString("en-IN");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const stars = n => "★".repeat(n) + "☆".repeat(5 - n);
const user = (() => { try { return JSON.parse(localStorage.getItem("currentUser")); } catch (e) { return null; } })();
const WK = "wishlist_" + (user ? user.email : "guest");


function seedData() {
  let sd = 7; const rnd = () => (sd = (sd * 9301 + 49297) % 233280) / 233280;
  const pick = a => a[Math.floor(rnd() * a.length)], between = (a, b) => a + Math.floor(rnd() * (b - a + 1));
  const dests = `Goa|Beaches, cafes and nightlife on the western coast.|15.4909|73.8278|Leisure|goa.jpg
Manali|Snow, mountain passes and adventure sports.|32.2396|77.1887|Adventure|manali.jpg
Jaipur|Forts, palaces and bazaars in the Pink City.|26.9124|75.7873|Culture|jaipur.jpg
Kerala|Backwaters, tea gardens and houseboat stays.|9.9312|76.2673|Family|kerala.jpg
Shimla|Colonial hill station with toy train rides.|31.1048|77.1734|Family|shimla.jpg
Udaipur|City of lakes and royal palaces.|24.5854|73.7125|Culture|udaipur.jpg
Varanasi|Ancient ghats and evening Ganga aarti.|25.3176|82.9739|Culture|varanasi.jpg
Rishikesh|River rafting, yoga and bungee jumping.|30.0869|78.2676|Adventure|rishikesh.jpg
Darjeeling|Tea estates and Kanchenjunga sunrise.|27.036|88.2627|Family|darjeeling.jpg
Leh Ladakh|High passes, monasteries and blue lakes.|34.1526|77.5771|Adventure|ladakh.jpg
Agra|Home of the Taj Mahal and Mughal forts.|27.1767|78.0081|Culture|agra.jpg
Mumbai|Marine Drive, street food and Bollywood.|19.076|72.8777|Leisure|mumbai.jpg
Andaman|Clear water, coral reefs and white beaches.|11.6234|92.7265|Leisure|andaman.jpg
Ooty|Cool hills, lake boating and gardens.|11.4102|76.695|Family|ooty.jpg
Munnar|Rolling tea hills and misty valleys.|10.0889|77.0595|Family|munnar.jpg
Amritsar|Golden Temple and Wagah border.|31.634|74.8723|Culture|amritsar.jpg
Jaisalmer|Golden fort, desert safari and camps.|26.9157|70.9083|Adventure|jaiselmer.jpg
Mysuru|Palace city with silk and sandalwood.|12.2958|76.6394|Culture|mysuru.jpg
Hampi|Ruins of the Vijayanagara empire.|15.335|76.46|Culture|hampi.jpg
Kolkata|Colonial buildings, sweets and art.|22.5726|88.3639|Culture|kolkata.jpg
Pondicherry|French quarter, cafes and calm beaches.|11.9416|79.8083|Leisure|pondicherry.jpg
Gangtok|Monasteries and mountain views in Sikkim.|27.3389|88.6065|Family|gangtok.jpg
Nainital|Boating on the lake in the Kumaon hills.|29.3919|79.4542|Family|nanital.jpg
Jodhpur|The Blue City below Mehrangarh Fort.|26.2389|73.0243|Culture|jodhpur.jpg
Khajuraho|Famous temples with detailed carvings.|24.8318|79.9199|Culture`.split("\n").map((l, i) => { const [name, desc, lat, lon, cat, img] = l.split("|"); return { id: i + 1, name, desc, lat: +lat, lon: +lon, cat, img: img || "" }; });
  const theme = { Leisure: "Getaway", Adventure: "Adventure Trail", Culture: "Heritage Tour", Family: "Family Holiday" };
  const base = [["Beach Escape", 4, 14999], ["Snow Trail", 5, 18500], ["Royal Heritage", 3, 11200], ["Backwater Retreat", 6, 24750]];
  const pk = dests.map((d, i) => ({ id: i + 1, name: base[i] ? base[i][0] : d.name + " " + theme[d.cat], dest: d.name, days: base[i] ? base[i][1] : between(3, 7), cat: d.cat, price: base[i] ? base[i][2] : between(8, 26) * 1000 - 1 }));
  dests.slice(0, 5).forEach((d, i) => pk.push({ id: 26 + i, name: d.name + " Weekend Special", dest: d.name, days: 3, cat: d.cat, price: between(7, 12) * 1000 - 1 }));
  const F = ["Aarav", "Riya", "Aman", "Sneha", "Rohan", "Priya", "Karan", "Neha", "Vikram", "Isha"], L = ["Sharma", "Verma", "Gupta", "Singh", "Patel", "Mehta", "Jain", "Khan", "Rao", "Das"];
  const us = Array.from({ length: 50 }, (_, i) => { const f = F[i % 10], l = L[(i * 3 + Math.floor(i / 10)) % 10]; return { name: f + " " + l, email: `${f}.${l}${i + 1}@example.com`.toLowerCase(), pass: "demo123", demo: true }; });
  const bk = Array.from({ length: 100 }, (_, i) => { const u = pick(us), p = pick(pk), n = between(1, 4); return { id: 1001 + i, email: u.email, name: u.name, pkgId: p.id, pkg: p.name, dest: p.dest, cat: p.cat, date: `2026-${String(between(1, 12)).padStart(2, "0")}-${String(between(1, 28)).padStart(2, "0")}`, people: n, total: p.price * n }; });
  const T = ["Well planned trip and great value.", "Hotel and guide were very good.", "Loved the itinerary, nothing felt rushed.", "Booking was easy and quick.", "Perfect for a family holiday.", "Weather was great and staff was helpful."];
  const rv = Array.from({ length: 15 }, () => { const p = pick(pk), u = pick(us); return { pkgId: p.id, name: u.name, rating: between(3, 5), text: pick(T) }; });
  set("destinations", dests); set("packages", pk); set("reviews", rv);
  set("users", [...get("users"), ...us]); set("bookings", [...get("bookings"), ...bk]);
  localStorage.setItem("seed", "v2");
}
if (localStorage.getItem("seed") !== "v2") seedData();
const savedDests = get("destinations");

const destinationImages = {
  Goa: "goa.jpg",
  Manali: "manali.jpg",
  Jaipur: "jaipur.jpg",
  Kerala: "kerala.jpg",
  Shimla: "shimla.jpg",
  Udaipur: "udaipur.jpg",
  Varanasi: "varanasi.jpg",
  Rishikesh: "rishikesh.jpg",
  Darjeeling: "darjeeling.jpg",
  "Leh Ladakh": "ladakh.jpg",
  Agra: "agra.jpg",
  Mumbai: "mumbai.jpg",
  Andaman: "andaman.jpg",
  Ooty: "ooty.jpg",
  Munnar: "munnar.jpg",
  Amritsar: "amritsar.jpg",
  Jaisalmer: "jaiselmer.jpg",
  Mysuru: "mysuru.jpg",
  Hampi: "hampi.jpg",
  Kolkata: "kolkata.jpg",
  Pondicherry: "pondicherry.jpg",
  Gangtok: "gangtok.jpg",
  Nainital: "nanital.jpg",
  Jodhpur: "jodhpur.jpg",
  Khajuraho: "khajuraho.jpg"
};


savedDests.forEach(d => {
  if (destinationImages[d.name]) {
    d.img = destinationImages[d.name];
  }
});

set("destinations", savedDests);

savedDests.forEach(d => {
  if (destinationImages[d.name]) {
    d.img = destinationImages[d.name];
  }
});

set("destinations", savedDests);


if (localStorage.getItem("dark") === "1") document.body.classList.add("dark");
const dm = $("#darkBtn");
if (dm) dm.onclick = () => localStorage.setItem("dark", document.body.classList.toggle("dark") ? "1" : "0");
const ab = $("#authBtn");
if (ab && user) { ab.textContent = "Logout (" + user.name.split(" ")[0] + ")"; ab.href = "#"; ab.onclick = e => { e.preventDefault(); localStorage.removeItem("currentUser"); location.reload(); }; }

const WCODE = c => c === 0 ? "Clear sky" : c <= 3 ? "Partly cloudy" : c <= 48 ? "Foggy" : c <= 67 ? "Rainy" : c <= 77 ? "Snowy" : c <= 82 ? "Showers" : "Thunderstorm";
async function weather(el) {
  try {
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${el.dataset.lat}&longitude=${el.dataset.lon}&current=temperature_2m,weather_code,wind_speed_10m`);
    const d = (await res.json()).current;
    el.textContent = `${Math.round(d.temperature_2m)}°C, ${WCODE(d.weather_code)}, wind ${d.wind_speed_10m} km/h`;
  } catch (err) { el.textContent = "Weather unavailable (check internet)"; }
}


function toggleWish(id) {
  let w = get(WK); w = w.includes(id) ? w.filter(x => x !== id) : [...w, id];
  set(WK, w); if ($("#pkgBody")) { renderPackages(window.shown || get("packages")); renderWish(); }
  if ($("#pkgPage")) $("#wishBtn").textContent = w.includes(id) ? "♥ Saved" : "♡ Save";
}


function renderPackages(list) {
  window.shown = list; const wl = get(WK);
  $("#pkgBody").innerHTML = list.length ? list.map(p => `
    <tr><td>${esc(p.name)}</td><td>${esc(p.dest)}</td><td>${p.days} days</td><td>${p.cat}</td><td>${inr(p.price)}</td>
    <td><a class="btn btn-small btn-ghost" href="package.html?id=${p.id}">Details</a>
    <button class="btn btn-small" onclick="pick(${p.id})">Book</button>
    <button class="btn btn-small btn-ghost" onclick="toggleWish(${p.id})">${wl.includes(p.id) ? "♥ Saved" : "♡ Save"}</button></td></tr>`).join("")
    : `<tr><td colspan="6">No package found. Try different filters.</td></tr>`;
}
function renderWish() {
  const w = get(WK), ps = get("packages").filter(p => w.includes(p.id));
  $("#wishList").innerHTML = ps.length ? ps.map(p => `<li class="card" style="padding:14px 20px;margin-bottom:8px"><a href="package.html?id=${p.id}">${esc(p.name)}</a> - ${esc(p.dest)} (${inr(p.price)})</li>`).join("") : "<li>No favourites yet.</li>";
}
function pick(id) { $("#bpkg").value = id; location.hash = "#booking"; }
function renderDest(all) {
  const d = get("destinations"), hue = s => [...s].reduce((a, c) => a + c.charCodeAt(0), 0) % 360;
  $("#destGrid").innerHTML = (all ? d : d.slice(0, 8)).map(x => `
    <article class="card dest" style="background-image:${x.img ? `url('${x.img}'),` : ""}linear-gradient(135deg,hsl(${hue(x.name)},55%,38%),hsl(${hue(x.name) + 40},60%,22%));background-size:cover;background-position:center">
      <div class="card-body"><h3>${esc(x.name)}</h3><p>${esc(x.desc)}</p>
      <p class="weather" data-lat="${x.lat}" data-lon="${x.lon}">Loading weather...</p>
      <a href="https://www.openstreetmap.org/?mlat=${x.lat}&mlon=${x.lon}#map=10/${x.lat}/${x.lon}" target="_blank" rel="noopener">View on map</a></div></article>`).join("");
  document.querySelectorAll("#destGrid .weather").forEach(weather);
}

if ($("#pkgBody")) {
  renderDest(false); renderPackages(get("packages")); renderWish();
  $("#moreDest").onclick = e => { const all = e.target.dataset.all !== "1"; e.target.dataset.all = all ? "1" : "0"; e.target.textContent = all ? "Show fewer" : "Show all " + get("destinations").length + " destinations"; renderDest(all); };
  $("#homeReviews").innerHTML = get("reviews").slice(-3).map(r => `<article class="card review"><p class="stars">${stars(r.rating)}</p><p>${esc(r.text)}</p><p><strong>${esc(r.name)}</strong></p></article>`).join("");


  $("#searchForm").onsubmit = e => {
    e.preventDefault();
    const d = $("#dest").value.trim().toLowerCase(), b = Number($("#budget").value) || Infinity;
    const [lo, hi] = $("#days").value.replace(" days", "").split("-").map(Number);
    renderPackages(get("packages").filter(p => p.dest.toLowerCase().includes(d) && p.price <= b && p.days >= lo && p.days <= hi));
    location.hash = "#packages";
  };


  $("#plannerForm").onsubmit = e => {
    e.preventDefault();
    const n = Number($("#people").value), t = Number($("#total").value), ty = document.querySelector("[name=type]:checked").value;
    const ok = get("packages").filter(p => p.price * n <= t && p.cat.toLowerCase() === ty).slice(0, 6);
    $("#result").innerHTML = `<p class="msg">Hi ${esc($("#name").value)}, budget per person: <b>${inr(Math.floor(t / n))}</b></p>` +
      (ok.length ? ok.map(p => `<div class="card">${esc(p.name)} (${esc(p.dest)}, ${p.days} days) - total for ${n}: <b>${inr(p.price * n)}</b> <a href="package.html?id=${p.id}">Details</a></div>`).join("")
        : `<p class="msg">No ${ty} package fits this budget. Increase budget or change trip type.</p>`);
  };


  $("#bpkg").innerHTML = get("packages").map(p => `<option value="${p.id}">${esc(p.name)} - ${esc(p.dest)} (${inr(p.price)})</option>`).join("");
  const want = new URLSearchParams(location.search).get("pkg"); if (want) $("#bpkg").value = want;
  const mine = () => get("bookings").filter(x => user && x.email === user.email);
  function renderBookings() {
    const b = mine();
    $("#bkBody").innerHTML = b.length ? b.map(x => `<tr><td>#${x.id}</td><td>${esc(x.name)}</td><td>${esc(x.pkg)}</td><td>${x.date}</td><td>${x.people}</td><td>${inr(x.total)}</td>
      <td><button class="btn btn-small btn-danger" onclick="cancelBk(${x.id})">Cancel</button></td></tr>`).join("") : `<tr><td colspan="7">No bookings yet.</td></tr>`;
  }
  window.cancelBk = id => { set("bookings", get("bookings").filter(x => x.id !== id)); renderBookings(); };
  $("#bookForm").onsubmit = e => {
    e.preventDefault();
    if (!user) { alert("Please login to book a trip."); location.href = "login.html"; return; }
    const p = get("packages").find(x => x.id == $("#bpkg").value), n = Number($("#bpeople").value);
    if (new Date($("#bdate").value) < new Date(new Date().toDateString())) return alert("Please choose a future date.");
    const b = get("bookings");
    b.push({ id: Math.max(1000, ...b.map(x => x.id)) + 1, email: user.email, name: $("#bname").value.trim(), pkgId: p.id, pkg: p.name, dest: p.dest, cat: p.cat, date: $("#bdate").value, people: n, total: p.price * n });
    set("bookings", b); renderBookings(); e.target.reset(); $("#bname").value = user.name;
    $("#bmsg").textContent = "Booking confirmed! Total: " + inr(p.price * n);
  };
  if (user) $("#bname").value = user.name; else $("#bmsg").textContent = "Please login to book a trip.";
  renderBookings();

 
  $("#printBtn").onclick = () => {
    const b = mine().slice(-1)[0];
    if (!b) return alert("Please make a booking first.");
    const doc = new window.jspdf.jsPDF();
    doc.setFontSize(20); doc.text("TripEase - Booking Receipt", 20, 25); doc.setFontSize(12);
    [`Booking ID: #${b.id}`, `Name: ${b.name}`, `Package: ${b.pkg} (${b.dest})`, `Travel date: ${b.date}`, `Travellers: ${b.people}`, `Total: INR ${b.total}`].forEach((t, i) => doc.text(t, 20, 45 + i * 10));
    doc.save(`TripEase-receipt-${b.id}.pdf`);
  };


  $("#contactForm").onsubmit = e => {
    e.preventDefault();
    const m = get("messages"); m.push({ name: $("#cname").value.trim(), email: $("#cemail").value.trim(), text: $("#ctext").value.trim(), date: new Date().toLocaleDateString() });
    set("messages", m); e.target.reset(); $("#cmsg").hidden = false;
  };
}


if ($("#pkgPage")) {
  const id = Number(new URLSearchParams(location.search).get("id")), p = get("packages").find(x => x.id === id);
  if (!p) { $("#pkgPage").innerHTML = '<h2>Package not found</h2><p><a href="index.html#packages">Back to packages</a></p>'; }
  else {
    const d = get("destinations").find(x => x.name === p.dest) || { desc: "", lat: 20, lon: 78 };
    document.title = p.name + " | TripEase";
    $("#pName").textContent = p.name; $("#pMeta").textContent = `${p.dest} | ${p.days} days | ${p.cat}`;
    $("#pPrice").textContent = inr(p.price) + " per person"; $("#pDesc").textContent = d.desc;
    $("#bookLink").href = `index.html?pkg=${p.id}#booking`;
    $("#wishBtn").textContent = get(WK).includes(p.id) ? "♥ Saved" : "♡ Save"; $("#wishBtn").onclick = () => toggleWish(p.id);
    const w = $("#pWeather"); w.dataset.lat = d.lat; w.dataset.lon = d.lon; weather(w);
    $("#pMap").src = `https://www.openstreetmap.org/export/embed.html?bbox=${d.lon - .08}%2C${d.lat - .05}%2C${d.lon + .08}%2C${d.lat + .05}&layer=mapnik&marker=${d.lat}%2C${d.lon}`;
    const act = { Leisure: ["Beach or lake time", "Local cafes and shopping", "Sunset point and dinner"], Adventure: ["Guided trek or safari", "Adventure activity", "Campfire evening"], Culture: ["Fort and monument visit", "Museum and local market", "Cultural show and dinner"], Family: ["Sightseeing by car", "Garden and boating", "Family dinner and rest"] }[p.cat];
    $("#pItin").innerHTML = Array.from({ length: p.days }, (_, i) => `<li><strong>Day ${i + 1}:</strong> ${i === 0 ? "Arrival in " + esc(p.dest) + ", hotel check-in" : i === p.days - 1 ? "Breakfast, shopping and departure" : act[(i - 1) % 3]}</li>`).join("");
    const draw = () => {
      const r = get("reviews").filter(x => x.pkgId === id), avg = r.length ? (r.reduce((s, x) => s + x.rating, 0) / r.length).toFixed(1) : "-";
      $("#pAvg").textContent = `Average rating: ${avg} / 5 (${r.length} reviews)`;
      $("#pRevs").innerHTML = r.length ? r.map(x => `<article class="card review"><p class="stars">${stars(x.rating)}</p><p>${esc(x.text)}</p><p><strong>${esc(x.name)}</strong></p></article>`).join("") : "<p>No reviews yet. Be the first!</p>";
    };
    draw();
    $("#revForm").onsubmit = e => {
      e.preventDefault();
      if (!user) { alert("Please login to write a review."); location.href = "login.html"; return; }
      const r = get("reviews"); r.push({ pkgId: id, name: user.name, rating: Number($("#rrate").value), text: $("#rtext").value.trim() });
      set("reviews", r); e.target.reset(); draw();
    };
  }
}