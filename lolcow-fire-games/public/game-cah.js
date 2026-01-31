// ===========================================
// CARDS AGAINST HUMANITY
// ===========================================

let cahState = {};

socket.on("cah-state", (data) => {
  console.log("CAH STATE:", data);
  cahState = data;
  showScreen("cahScreen");
  renderCAH();
});

function renderCAH() {
  const data = cahState;
  
  // Black card
  document.getElementById("blackCard").textContent = data.blackCard || "...";
  
  // Czar
  document.getElementById("czarName").textContent = data.czarName;
  
  // Scoreboard
  const sb = document.getElementById("cahScoreboard");
  sb.innerHTML = data.players.map(p => `
    <div class="score-row ${p.isCzar ? 'czar' : ''} ${p.submitted ? 'submitted' : ''}">
      <span>${p.name}${p.isCzar ? ' 👑' : ''}</span>
      <span>${p.score} pts</span>
    </div>
  `).join("");
  
  // Submissions
  const table = document.getElementById("cahTable");
  if (data.isCzar) {
    // Czar sees cards
    if (data.allSubmitted) {
      table.innerHTML = data.submissions.map(s => `
        <div class="white-card pickable" onclick="pickWinner('${s.odumid}')">
          ${s.card}
        </div>
      `).join("");
    } else {
      table.innerHTML = '<div class="waiting">Waiting for submissions...</div>';
    }
  } else {
    // Player sees submission status
    if (data.submitted) {
      table.innerHTML = '<div class="waiting">Card submitted! Waiting...</div>';
    } else {
      table.innerHTML = data.submissions.map(() => 
        '<div class="white-card face-down">?</div>'
      ).join("") || '<div class="waiting">Submit a card!</div>';
    }
  }
  
  // Hand
  const hand = document.getElementById("cahHand");
  if (data.isCzar) {
    hand.innerHTML = '<div class="czar-msg">You are the Card Czar! Wait for submissions.</div>';
  } else if (data.submitted) {
    hand.innerHTML = '<div class="submitted-msg">Card submitted!</div>';
  } else {
    hand.innerHTML = data.myHand.map((card, i) => `
      <div class="white-card playable" onclick="playCard(${i}, '${escapeForAttr(card)}')">
        ${card === "__BLANK__" ? "✏️ Custom" : card}
      </div>
    `).join("");
  }
}

function escapeForAttr(str) {
  return str.replace(/'/g, "\\'").replace(/"/g, "&quot;");
}

function playCard(index, card) {
  if (card === "__BLANK__") {
    const custom = prompt("Write your own card:");
    if (custom && custom.trim()) {
      socket.emit("cah-submit", { card: card, custom: custom.trim() });
    }
  } else {
    if (confirm("Play this card?")) {
      socket.emit("cah-submit", { card: card });
    }
  }
}

function pickWinner(odumid) {
  if (confirm("Pick this card as the winner?")) {
    socket.emit("cah-pick", odumid);
  }
}
