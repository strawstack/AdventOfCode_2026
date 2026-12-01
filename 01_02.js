function main() {
  const input = document.querySelector("pre").innerText.trim().split("\n");
  const fz = {};
  for (let d of input) {
    if (!(d in fz)) fz[d] = 0;
		fz[d] += 1;
  }
	let lst = [];
	for (let k in fz) {
    lst.push([fz[k], k]);
  }
  lst = lst.toSorted((a, b) => a[0] - b[0]);
	let a = parseInt(lst[0][1]);
  let b = parseInt(lst[1][1]);
  let c = parseInt(lst[2][1]);
  return a * b * c;
}

console.log(main());
