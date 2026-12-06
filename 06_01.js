const get_input = () => document.querySelector("pre").innerText.trim().split("\n")
	.map(n => n.split("-"))
	.map(n => [n[0], n[1].split(",")]);

const off = [
  {x: 0, y: -1},
  {x: 1, y: 0},
  {x: 0, y: 1},
  {x: -1, y: 0}
];

function getAdj(grid, xx, yy) {
  const size = grid.length; // Assume square
  let adj = [];
  for (let p of off) {
    const d = {x: p.x + xx, y: p.y + yy};
    if (d.y >= 0 && d.y < size && d.x >=0 && d.x < size) {
      adj.push(grid[d.y][d.x]);
    }
  }
  return adj;
}

function matchAdj(adj, list) {
  for (let a of adj) {
    if (!list.includes(a)) return false;
  }
  return true;
}

function findPoint(conn, _adj, used) {
  const adjCount = _adj.length;
  const adj = _adj.filter(x => x != undefined);
  // Find a point with 'adjCount' neighbours
  // and 'adj' key values
  // that is not in 'used'
  for (let key in conn) {
    if (
      !(key in used) && // not used
      conn[key].length === adjCount && // match adj count 
      matchAdj(adj, conn[key]) // adj match
    ) {
 			used[key] = true;
      return key;
    }
  }
  return false;
}

function fill(grid, x, y, conn, used) {
  const adj = getAdj(grid, x, y);
  const target = findPoint(conn, adj, used);
  once = false;
  grid[y][x] = target;
}

function main() {
  const data = get_input();
  const conn = {};
  data.forEach(d => {
		if (!(d[0] in conn)) conn[d[0]] = [];
		conn[d[0]].push(...d[1]);
    d[1].forEach(x => {
      if (!(x in conn)) conn[x] = [];
      conn[x].push(d[0]);
    });
  });

  const totalPoints = Object.keys(conn).length;
  const sideLength = Math.sqrt(totalPoints);
  let topLeft = undefined;
	for (let key in conn) {
    if (conn[key].length === 2) {
      topLeft = key;
      break;
    }
  }
    
  const grid = Array(sideLength).fill(undefined);
  for (let i = 0; i < sideLength; i++) {
    grid[i] = Array(sideLength).fill(undefined);
  }
   
  const used = {};
  for (let y = 0; y < sideLength; y++) {
    for (let x = 0; x < sideLength; x++) {
      if (y === 0 && x === 0) {
        used[topLeft] = true;
        grid[0][0] = topLeft;
      } else {
      	fill(grid, x, y, conn, used);
      }
    }    
  }
	const half = Math.floor(sideLength/2);
  return grid[half][half];
}

console.log(main());
