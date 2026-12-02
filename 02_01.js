const get_input = () => document.querySelector("pre").innerText.trim();

function main() {
  const data = get_input();
  const pat = "roygbv"; 
  let index = 0;
	let total = 0;
  for (let letter of data) {
    if (pat[index] === letter) {
      total += 6;
    } else {
      let dist = 0;
      while(true) {
        index = (index + 1) % 6;
        dist += 1;
        if (pat[index] === letter) {
          total += dist;
          break;
        }
      }
    }
  }
  return total;
}

console.log(main());
