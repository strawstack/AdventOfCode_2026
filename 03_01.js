const get_input = () => document.querySelector("pre").innerText.trim().split("\n");

function check(grid, pos) {
  const {x, y} = pos;
  let count = 0;
  let size = 1;
  try {
    while (true) {
      if (
      	grid[x + size][y] === "#" &&
      	grid[x][y + size] === "#" &&
      	grid[x + size][y + size] === "#"
      ) {
        count += 1;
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
      if (grid[x][y] === "#") {
      	count += check(grid, {x, y});
      }
  	}
  }
  return count;
}

console.log(main());
