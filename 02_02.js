const get_input = () => document.querySelector("pre").innerText.trim();

// const get_input = () => "rvvvbg";

// roygbv
function main() {
  const d = get_input().split("").reduce((a, c) => {
    if (!(c in a)) a[c] = 0;
    a[c] += 1;
    return a;
  }, {});
  return [
    d.r * 6 + 5,
    (d.v - 1) * 6 + 5,
    (d.b - 1) * 6 + 5,
    (d.g - 1) * 6 + 4,
    (d.o - 1) * 6,
  ].reduce((a, c) => a + c);
}

console.log(main());
