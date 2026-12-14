// 1. DATA: made-up sample schools
const schools = [
  { name: "Maple Sample School", place: "Ontario, Canada", principal: "A. Example", phone: "555-0100", email: "office@maple.example", site: "https://maple.example" },
  { name: "Cedar Demo High School", place: "Oregon, USA", principal: "B. Placeholder", phone: "555-0101", email: "office@cedar.example", site: "https://cedar.example" },
  { name: "Wattle Test College", place: "Victoria, Australia", principal: "C. Sample", phone: "555-0102", email: "office@wattle.example", site: "https://wattle.example" }
];

const questions = [
  "Is the principal's name listed?",
  "Is there a school phone number?",
  "Is there a main office email?",
  "Is there a street address?",
  "Has the site been updated this school year?",
  "Does it match the school board or education department listing?"
];

// Shortcut: $("url") finds the element with id="url"
const $ = id => document.getElementById(id);

// 2. WEBSITE CHECKER
// Make one checkbox for each question
$("questions").innerHTML = questions.map(q =>
  `<label class="q"><input type="checkbox"> ${q}</label>`).join("");

// When the link changes, reset the answers and show a link to open the site
$("url").addEventListener("input", () => {
  const link = $("url").value.trim();
  $("open").textContent = "";
  $("score").textContent = "";
  document.querySelectorAll("#questions input").forEach(b => b.checked = false);
  if (/^https?:\/\/\S+\.\S+/.test(link)) {   // does it look like a web address?
    const a = document.createElement("a");
    a.href = link;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = "Open the website to answer the questions";
    $("open").append(a);
  }
});

// When the button is clicked, count the points and give a rating
$("check").addEventListener("click", () => {
  const link = $("url").value.trim();
  if (!/^https?:\/\/\S+\.\S+/.test(link)) {
    $("score").textContent = "Enter a full link starting with https://";
    return;   // stop here
  }
  const yes = document.querySelectorAll("#questions input:checked").length;
  const secure = link.startsWith("https://");
  const total = questions.length + 1;
  const points = yes + (secure ? 1 : 0);
  const verdict = points >= 6 && secure ? "Looks reliable"
    : points >= 4 ? "Double-check this site"
    : "Not enough to trust yet";
  $("score").textContent = `${points} of ${total}: ${verdict}.` + (secure ? "" : " The link does not use HTTPS.");
});

// 3. SCHOOL SEARCH
// Fill the drop-down suggestions
$("names").innerHTML = schools.map(s => `<option value="${s.name}">`).join("");

function showSchool() {
  const term = $("search").value.trim().toLowerCase();
  const found = term ? schools.filter(s => s.name.toLowerCase().includes(term)) : [];
  $("info").innerHTML = found.map(s => `
    <h3>${s.name}</h3>
    <p>${s.place}<br>Principal: ${s.principal}<br>Phone: ${s.phone}<br>Email: ${s.email}<br>Website: ${s.site}</p>`).join("")
    || (term ? "<p>No school found. Check the spelling.</p>" : "");
}

$("search").addEventListener("change", showSchool);
$("search").addEventListener("keydown", e => {
  if (e.key === "Enter") showSchool();
});
