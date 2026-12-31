let room = document.getElementById("room");
let message = document.getElementById("message");

function getNumber(id) {
  return Number(document.getElementById(id).value);
}

// CSE-1, CSE-2 ... jaisi list banata hai
function makeList(name, total) {
  let list = [];
  for (let i = 1; i <= total; i++) {
    list.push(name + "-" + i);
  }
  return list;
}

// CSV ki har line: rollno,branch
function readCSV(text) {
  let branches = { CSE: [], ECE: [], ME: [] };
  let seen = [];
  let lines = text.split("\n");

  for (let i = 0; i < lines.length; i++) {
    let parts = lines[i].split(",");
    if (parts.length < 2) continue;

    let roll = parts[0].trim();
    let branch = parts[1].trim().toUpperCase();

    // galat branch aur repeat roll number chhod do
    if (roll && branches[branch] && !seen.includes(roll.toUpperCase())) {
      branches[branch].push(roll);
      seen.push(roll.toUpperCase());
    }
  }
  return branches;
}

// left aur upar wali seat se alag branch chuno
function pickBranch(branches, leftName, topName) {
  let names = ["CSE", "ECE", "ME"];
  let best = "";

  for (let i = 0; i < names.length; i++) {
    let name = names[i];
    let count = branches[name].length;

    if (count == 0) continue;
    if (name == leftName || name == topName) continue;

    // jiske zyada students bache hai use pehle
    if (best == "" || count > branches[best].length) {
      best = name;
    }
  }

  return best;
}

function makeSeating(branches) {
  let rooms = getNumber("rooms");
  let rows = getNumber("rows");
  let cols = getNumber("cols");
  let total = branches.CSE.length + branches.ECE.length + branches.ME.length;

  room.innerHTML = "";

  if (rooms < 1 || rows < 1 || cols < 1) {
    message.textContent ="Rooms, rows and columns must be at least 1" ;
    return;
  }
  if (total == 0) {
    message.textContent = "Please add students";
    return;
  }

  room.style.gridTemplateColumns = "repeat(" + cols + ", minmax(70px, 1fr))";

  for (let n = 1; n <= rooms; n++) {
    let heading = document.createElement("h3");
    heading.textContent = "Room " + n;
    heading.style.gridColumn = "1 / -1";
    room.appendChild(heading);

    let previousRow = [];

    for (let r = 0; r < rows; r++) {
      let currentRow = [];

      for (let c = 0; c < cols; c++) {
        let best = pickBranch(branches, currentRow[c - 1], previousRow[c]);

        let seat = document.createElement("div");
        seat.className = "seat";
        seat.dataset.room = n;

        if (best == "") {
          seat.textContent = "Empty";
        } else {
          seat.textContent = branches[best].shift();
          seat.classList.add(best.toLowerCase());
        }

        currentRow.push(best);
        room.appendChild(seat);
      }
      previousRow = currentRow;
    }
  }

  let remaining = branches.CSE.length + branches.ECE.length + branches.ME.length;
  if (remaining > 0) {
    message.textContent = remaining + " students could not be seated";
  } else {
    message.textContent = "All students have been seated";
  }
}

document.getElementById("generate").addEventListener("click", function () {
  let file = document.getElementById("csvFile").files[0];

  if (file) {
    file.text().then(function (text) {
      makeSeating(readCSV(text));
    });
    return;
  }

  let cse = getNumber("cse");
  let ece = getNumber("ece");
  let me = getNumber("me");

  if (cse < 0 || ece < 0 || me < 0) {
    room.innerHTML = "";
    message.textContent = "Student count cannot be negative";
  }

  makeSeating({
    CSE: makeList("CSE", cse),
    ECE: makeList("ECE", ece),
    ME: makeList("ME", me)
  });
});

document.getElementById("searchBtn").addEventListener("click", function () {
  let value = document.getElementById("searchInput").value.trim().toUpperCase();
  let seats = document.querySelectorAll(".seat");
  let found = null;

  for (let i = 0; i < seats.length; i++) {
    seats[i].classList.remove("highlight");
    if (seats[i].textContent.toUpperCase() == value && value != "EMPTY") {
      found = seats[i];
    }
  }

  if (found) {
    found.classList.add("highlight");
    found.scrollIntoView({ block: "center" });
    message.textContent =  value + " is in Room " + found.dataset.room;
  } else {
    message.textContent = "Roll number not found";
  }
});

document.getElementById("printBtn").addEventListener("click", function () {
  window.print();
});