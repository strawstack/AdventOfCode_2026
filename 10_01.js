const get_input = () => document.querySelector("pre").innerText.trim().split("\n\n").map(x => x.split("\n").map(x => x.split("")));

const dirs = [
  {x: 0, y: -1},
  {x: 1, y: 0},
  {x: 0, y: 1},
  {x: -1, y: 0}
];

function getRobotPos(region) {
  const ans = [];
  region.forEach((row, y) => {
    row.forEach((cell, x) => {
      if (cell === "@") ans.push({x, y});
    });
  });
  return ans;
}

function add(a, b) {
  return {x: a.x + b.x, y: a.y + b.y};
}

function getChildren(region, pos) {
  let res = [];
  for (let d of dirs) {
    const other = add(pos, d);
    if (
      region[other.y][other.x] === "." || 
      region[other.y][other.x] === "S"
    ) {
      res.push(other);
    }
  }
  return res;
}

function hash({x, y}) {
  return `${x}:${y}`;
}

function isDone(region, {x, y}) {
  return region[y][x] === "S";
}

function getMinPath(region, robot) {
  const seen = {};
  let steps = 0;
  let nodes = [robot];
  let next = [];
  while (true) {
    next = [];
    for (let n of nodes) {
      const cur = n;
      seen[hash(cur)] = true;
      const children = getChildren(region, cur);
      for (let child of children) {
        if (hash(child) in seen) continue;
        if (isDone(region, child)) return steps + 1;
        next.push(child);
      }
    }
    nodes = next;
    steps += 1;
  }
  return 0;
}

function solve(region) {
  const robots = getRobotPos(region);
  let total = 0;
  for (let robot of robots) {
 		total += getMinPath(region, robot);
  }
  return total;
}

function main() {
  const regions = get_input();
  let total = 1;
  for (let region of regions) {
    total *= solve(region);
  }
  return total;
}

console.log(main());
