const debug = false;

const get_input = () => document.querySelector("pre").innerText.trim().split("\n").map(x => x.split(""));

// const get_input = () => [
//   "...#..",
// 	"......",
// 	"F...F.",
// 	"L..7..",
// 	"......",
// 	"...#.."
// ].map(x => x.split(""));

// const get_input = () => [
//   "..........",
//   ".|.F..|...",
//   "..|....-..",
//   "...L.F-..J",
//   "L...#...-.",
//   ".....-...|",
//   "..7#L..|..",
//   "|.........",
//   "..||..-.-.",
//   ".........."
// ].map(x => x.split(""));

// Legend
//  0
// 3.1
//  2

const offset = [
  {x:  0,  y: -1}, // 0
  {x:  1,  y:  0}, // 1
  {x:  0,  y:  1}, // 2
  {x: -1,  y:  0}, // 3
];

const printCost = {
  "|": 2,
  "-": 3,
  "F": 5,
  "7": 7,
  "L": 11,
  "J": 13
};

const lookup = {
  "02": "|",
  "13": "-",
  "12": "F",
  "23": "7",
  "01": "L",
  "03": "J"
};

const reverse = Object.keys(lookup).reduce((a, c) => {
  a[lookup[c]] = c;
  return a;
}, {});

function inBounds(grid, y, x) {
  const ROWS = grid.length;
  const COLS = grid[0].length;
  return x >= 0 && x < COLS && y >= 0 && y < ROWS; 
}

function add(a, b) {
  return {x: a.x + b.x, y: a.y + b.y};
}

function hash(lst) {
  return lst.map(x => x.toString()).join("");
}

function flip(dir) {
  if (dir === 0) return 2;
  if (dir === 1) return 3;
  if (dir === 2) return 0;
  if (dir === 3) return 1;
}

function isOpen(grid, pos, dir) {
  const value = grid[pos.y][pos.x];
  if (value === ".") return true;
  if (value === "#") return false;
  const openDirs = reverse[value];
  return openDirs.includes(dir.toString());
}

function isOpenNoDot(grid, pos, dir) {
  const value = grid[pos.y][pos.x];
  if (value === "#" || value === ".") return false;
  const openDirs = reverse[value];
  return openDirs.includes(dir.toString());
}

function check(grid, y, x) {
  if (grid[y][x] !== ".") return false;
  if (debug) console.log("function check");
  let res = []; // Including dots
  let res2 = []; // No dots
  offset.forEach((os, i) => {
    if (debug) console.log(os, i);
    const otherPos = add({x, y}, os);
    if (inBounds(grid, otherPos.y, otherPos.x) && isOpen(grid, otherPos, flip(i))) {
			res.push(i);
    }
    if (inBounds(grid, otherPos.y, otherPos.x) && isOpenNoDot(grid, otherPos, flip(i))) {
			res2.push(i);
    }    
  });
  const h = hash(res);
  const h2 = hash(res2);
  if (h in lookup) {
    const symb = lookup[h];
    grid[y][x] = symb;
    return true;
    
  } else if (h2 in lookup) {
    const symb = lookup[h2];
    grid[y][x] = symb;
    return true;
    
  } else {
  	return false;
    
  }
}

function calc(grid, y, x) {
  const value = grid[y][x];
  if (value in printCost) {
  	const base = printCost[value];
    return base * (1 + y + x * 1000);
  } else {
  	return 0;
  }
}

function getCost(grid) {
  const ROWS = grid.length;
  const COLS = grid[0].length;
  let total = 0;
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      total += calc(grid, y, x);
    }    
  }
  return total;
}

function main() {
  const grid = get_input();
  const ROWS = grid.length;
  const COLS = grid[0].length;
  let count = null;
  do {
    count = 0;
    for (let y = 0; y < ROWS; y++) {
      for (let x = 0; x < COLS; x++) {
				if (check(grid, y, x)) count += 1;
      }    
    }
  } while (count !== 0);
  
  if (debug) console.log(grid.map(x => x.join("")).join("\n"));
  
  return getCost(grid);
}

console.log(main());
