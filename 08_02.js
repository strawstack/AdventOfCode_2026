const get_input = () => document.querySelector("pre").innerText.trim().split("\n");

function main() {
  const data = get_input();
  const seed = data[0].split(": ")[1];
  const seed_length = seed.length;
  const start = parseInt(data[1].split(": ")[1], 10) + 100000000000000;
  const length = parseInt(data[2].split(": ")[1], 10);
 
	const find = Array(length).fill(start).map((x, i) => x + i);
  const res = [];
  
  for (let t of find) {
    let cur = t;
    while (cur > seed_length) {
      const target_index = cur;
      const target_adjusted = target_index - seed_length; 
      const zone_fraction = 1/2 * (-1 + Math.sqrt(1 + 8 * target_adjusted));
      const zone = Math.ceil(zone_fraction);
      const target_index_base = (zone * (zone + 1)) / 2 + seed_length;
      const count_back = target_index - target_index_base;
      const calc = zone - count_back;
      cur = calc;
    }
    res.push(seed[cur - 1]); 
  }
 	
 	return res.join("");
  
}

console.log(main());
