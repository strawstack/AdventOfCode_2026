const get_input = () => document.querySelector("pre").innerText.trim().split("\n");

function main() {
  const data = get_input();
  const seed = data[0].split(": ")[1];
  const start = parseInt(data[1].split(": ")[1], 10);
  const length = parseInt(data[2].split(": ")[1], 10);
    
  let pass = seed.split("");
  let index = 0;
  while (pass.length < start + length) {
    const slice = pass.slice(index, 2 * index + 1).reverse();
    pass = [...pass, ...slice]
    index += 1;
  }
  
  return pass.slice(start - 1, start - 1 + length).join("");
}

console.log(main());
