const get_input = () => document.querySelector("pre").innerText.trim().split("\n");

function add(a, b) {
  return {
    x: a.x + b.x,
    y: a.y + b.y    
  };
}

function rot(pos, size) {
  let orig = [
    {...pos},
    {x: pos.x + size, y: pos.y},
    {x: pos.x + size, y: pos.y + size},
    {x: pos.x, y: pos.y + size}
  ];
  let rtn = [];
  for (let d = 0; d < size; d++) {
    rtn.push([
      add(orig[0], {x: d, y: 0}),
      add(orig[1], {x: 0, y: d}),
      add(orig[2], {x: -d, y: 0}),
      add(orig[3], {x: 0, y: -d})
    ]);
  }
  return rtn;
}

function check(grid, pos) {
  let count = 0;
  let size = 1;
  try {
    while (true) {
			for (let a of rot(pos, size)) {
        if (
        	grid[a[0].x][a[0].y] === "#" &&
        	grid[a[1].x][a[1].y] === "#" &&
        	grid[a[2].x][a[2].y] === "#" &&
					grid[a[3].x][a[3].y] === "#"
        ) {
          count += 1;
        }
      }
      size += 1;
    }
  } catch(e){}
  return count;
}

function main() {
  const grid = get_input();
  let count = 0;
  for (let y = 0; y < grid.length; y++) {
  	for (let x = 0; x < grid[y].length; x++) {
      count += check(grid, {x, y});
  	}
  }
  return count;
}

// const start_time = new Date();
console.log(main());
// console.log(`time: ${new Date() - start_time}`);
