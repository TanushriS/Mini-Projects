const content = document.getElementById("content");

// Load default page
loadHome();

// Navbar Links
document.getElementById("home-link").addEventListener("click", (e) => {
  e.preventDefault();
  setActiveLink(e.target);
  loadHome();
});

document.getElementById("about-link").addEventListener("click", (e) => {
  e.preventDefault();
  setActiveLink(e.target);
  loadAbout();
});

document.getElementById("rules-link").addEventListener("click", (e) => {
  e.preventDefault();
  setActiveLink(e.target);
  loadRules();
});

// Highlight active nav link
function setActiveLink(activeLink) {
  document.querySelectorAll(".nav-links a").forEach(link => {
    link.classList.remove("active");
  });
  activeLink.classList.add("active");
}

// 🏠 Home Page (Tic Tac Toe Game)
function loadHome() {
  content.innerHTML = `
    <div class="msg-container hide">
      <p id="msg">Winner</p>
      <button id="new-game-btn">New Game</button>
    </div>

    <main>
      <h1>TIC TAC TOE Game</h1>
      <div class="container">
        <div class="game">
          <button class="box"></button>
          <button class="box"></button>
          <button class="box"></button>
          <button class="box"></button>
          <button class="box"></button>
          <button class="box"></button>
          <button class="box"></button>
          <button class="box"></button>
          <button class="box"></button>
        </div>
      </div>
      <button id="reset-btn">Reset Game</button>
    </main>
  `;

  initGame();
}

// 📖 About Page
function loadAbout() {
  content.innerHTML = `
    <div class="content">
      <h2>About</h2>
      <p>This Tic Tac Toe game is made using HTML, CSS, and JavaScript.
      It’s a simple two-player game (O vs X). Click on the boxes to play!</p>
    </div>
  `;
}

// 📜 Rules Page
function loadRules() {
  content.innerHTML = `
    <div class="content">
      <h2>Game Rules</h2>
      <ul>
        <li>Player O starts first.</li>
        <li>Players take turns marking one empty box per move.</li>
        <li>First to get 3 in a row (horizontal, vertical, diagonal) wins.</li>
        <li>If all boxes are filled with no winner, it’s a draw.</li>
      </ul>
    </div>
  `;
}

// 🎮 Game Logic
function initGame() {
  const boxes = document.querySelectorAll(".box");
  const resetBtn = document.querySelector("#reset-btn");
  const newGameBtn= document.querySelector("#new-game-btn");
  const msgContainer = document.querySelector(".msg-container");
  const msg = document.querySelector("#msg");

  let turnO = true;
  const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  boxes.forEach((box) => {
    box.addEventListener("click", () => {
      if(turnO) {
        box.innerText = "O";
        turnO = false;
      } else {
        box.innerText = "X";
        turnO = true;
      }
       
      box.disabled = true;
      checkWinner();
    });
  });

  function checkWinner() {
    for (let pattern of winPatterns) {
      const [a,b,c] = pattern;
      const val1 = boxes[a].innerText;
      const val2 = boxes[b].innerText;
      const val3 = boxes[c].innerText;

      if (val1 && val1 === val2 && val2 === val3) {
        showWinner(val1);
        return;
      }
    }

    // Draw condition
    if ([...boxes].every(b => b.innerText !== "")) {
      showDraw();
    }
  }

  function showWinner(winner) {
    msg.innerText = `🎉 Congratulations! ${winner} wins 🎉`;
    msgContainer.classList.remove("hide");
    disableBoxes();
  }

  function showDraw() {
    msg.innerText = "😅 It's a Draw!";
    msgContainer.classList.remove("hide");
  }

  function disableBoxes() {
    boxes.forEach(box => box.disabled = true);
  }

  resetBtn.addEventListener("click", loadHome);
  newGameBtn.addEventListener("click", loadHome);
}