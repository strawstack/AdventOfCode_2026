//const get_input = () => document.querySelector("pre").innerText.trim().split("\n");

function main() {
	const btns = [
    (c) => c * 5,
    (c) => c * 6,
    (c) => c * 10 + 1,
    (c) => parseInt(c.toString(8), 10),
    (c) => parseInt(c.toString().replaceAll("0", "8"), 10),
    (c) => Math.floor(c / 10),
    (c) => c * 10 + 7,
    (c) => Math.floor(c / 3),
    (c) => parseInt(c.toString().replaceAll("1", "9"), 10)
  ];
  const values = {
    0: true
  };
  for (let n = 0; n < 3; n++) {
    const temp = {...values};
    for (let i = 0; i < btns.length; i++) {
			for (let _v in temp) {
        const v = parseInt(_v);
        const res = btns[i](v);
        if (isNaN(res)) {
          console.log(`i: ${i}, v: ${v}, res: ${res}`);
        }
        values[res] = true;
      }
    } 
  }
  return Object.keys(values).map(x => parseInt(x, 10)).reduce((a, c) => a + c);
}

console.log(main());
