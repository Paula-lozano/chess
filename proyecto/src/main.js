//-----------------------------------------------------
// CONFIGURACIÓN INICIAL DEL TABLERO
//-----------------------------------------------------
const boardEl = document.getElementById("board");

// Representación del tablero (matriz 8x8)
let board = [
    // 8
    ["bR","bN","bB","bQ","bK","bB","bN","bR"],
    ["bP","bP","bP","bP","bP","bP","bP","bP"],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["wP","wP","wP","wP","wP","wP","wP","wP"],
    ["wR","wN","wB","wQ","wK","wB","wN","wR"]
    // 1
];

// Para alternar selección
let selected = null;

//-----------------------------------------
// Renderizar tablero
//-----------------------------------------
function drawBoard() {
    boardEl.innerHTML = "";

    for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {

            const square = document.createElement("div");
            square.classList.add("square");

            // Color tipo ajedrez
            const isWhite = (r + c) % 2 === 0;
            square.classList.add(isWhite ? "white" : "black");

            square.dataset.row = r;
            square.dataset.col = c;

            const piece = board[r][c];

const alias = {
    wP: "♟",
    wR: "♜",
    wN: "♞",
    wB: "♝",
    wQ: "♛",
    wK: "♚",

    bP: "♙",
    bR: "♖",
    bN: "♘",
    bB: "♗",
    bQ: "♕",
    bK: "♔",
};

if (piece) {
    square.textContent = alias[piece];
    square.classList.add("piece-text");
}

            square.addEventListener("click", onSquareClick);
            boardEl.appendChild(square);
        }
    }
}

drawBoard();

//-----------------------------------------
// Al hacer click sobre una casilla
//-----------------------------------------
function onSquareClick(e) {
    const r = parseInt(this.dataset.row);
    const c = parseInt(this.dataset.col);

    if (!selected) {
        // seleccionar pieza
        if (board[r][c] !== "") {
            selected = { r, c };
            this.style.outline = "3px solid yellow";
        }

    } else {
        // mover pieza seleccionada
        const { r: r0, c: c0 } = selected;

        board[r][c] = board[r0][c0];
        board[r0][c0] = "";

        selected = null;
        drawBoard();
    }
}

