const get_input = () => document.querySelector("pre").innerText.trim().split("\n");

function main() {
  const data = get_input();
  return data;
}

console.log(main());
