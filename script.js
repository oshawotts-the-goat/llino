const glitchName = document.getElementById("glitchName");
const footerName = document.getElementById("footerName");

const glitchNames = [
  "Llino",
  "Xlino",
  "L7ino",
  "Ll1no",
  "LliXo",
  "LlØno",
  "L#ino",
  "Lli#o",
  "X#1nØ",
  "7l!nX",
  "Æl1ЖØ",
  "█░1n▒",
  "L?i#Ø",
  "X7@1!",
  "Ж█Æ░▒"
];

let currentName = 0;

function replaceGlitchName() {
  currentName++;

  if (currentName >= glitchNames.length) {
    currentName = 0;
  }

  if (glitchName) {
    glitchName.textContent = glitchNames[currentName];
  }

  if (footerName) {
    footerName.textContent = glitchNames[currentName];
  }
}

setInterval(replaceGlitchName, 80);