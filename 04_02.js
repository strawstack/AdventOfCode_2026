const get_input = () => document.querySelector("pre").innerText.trim().split("\n").join("");

function check(data, size) {
	const pat = {};
  let index = 0;
  for (let letter of data) {
    if (index in pat) {
      if (pat[index] === "?") {
        pat[index] = letter;

      } else if (letter !== "?" && pat[index] !== letter) {
        return false;

      }
    } else {
      pat[index] = letter;

    }

    index = (index + 1) % size;
  }
  return true;
}

function main() {
  const data = get_input();
  for (let size = 1; size < data.length; size++) {
		if (check(data, size)) return size;
  }
}

console.log(main());
