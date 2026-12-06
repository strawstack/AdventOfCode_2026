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
  throw new Error("Point not found");
  return false;
}

function fill(grid, x, y, conn, used) {
  const adj = getAdj(grid, x, y);
  const target = findPoint(conn, adj, used);
  once = false;
  grid[y][x] = target;
}

function check(grid) {
  // The light with ID 1 goes at coordinates 47,30.
  // The light with ID 2 goes at coordinates 29,59.
  // The light with ID 3 goes at coordinates 56,35.
  return grid[30][47] === "1" && grid[59][29] === "2" && grid[35][56] === "3"; 
}

function getLocation(grid, pointKey, sideLength) {
  for (let y = 0; y < sideLength; y++) {
		for (let x = 0; x < sideLength; x++) {
    	if (grid[y][x] === pointKey) return {x, y};
    }
  }
}

function add(a, b) {
  return {x: a.x + b.x, y: a.y + b.y};
}

function eq(a, b) {
  return a.x === b.x && a.y === b.y;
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
  let topLefts = [];
	for (let key in conn) {
    if (conn[key].length === 2) topLefts.push(key);
  }
  
  for (let tl of topLefts) {
    for (let z = 0; z < 2; z++) {
      
      const grid = Array(sideLength).fill(undefined);
      for (let i = 0; i < sideLength; i++) {
        grid[i] = Array(sideLength).fill(undefined);
      }

      const used = {};
      for (let y = 0; y < sideLength; y++) {
        for (let x = 0; x < sideLength; x++) {
          if (y === 0 && x === 0) {
            used[tl] = true;
            grid[0][0] = tl;

          } else if (y === 0 && x === 1) {
						const n = conn[tl][z];
            used[n] = true;
            grid[0][1] = n;

          } else {
            fill(grid, x, y, conn, used);
          }
        }    
      }

      const coord = getLocation(grid, "1", sideLength);
      const offset = {x: 47 - coord.x, y: 30 - coord.y};
      
      const two = getLocation(grid, "2", sideLength);
      const three = getLocation(grid, "3", sideLength);
      const p2 = add(two, offset); 
      const p3 = add(three, offset);
      
      if (eq(p2, {x: 29, y: 59}) && eq(p3, {x: 56, y: 35})) {
      	const final = add(getLocation(grid, "2026", sideLength), offset);
        return `${final.x},${final.y}`;
      }

    }
  }
  return false;
}

console.log(main());
