const get_input = () => document.querySelector("pre").innerText.trim().split("\n");

function parse(line) {
  if (line.includes("between")) {
    let temp = line.split(" is between ");
    return {
      type: "between",
      source: temp[0],
      target: temp[1].split(" and ")
    };
  } else if (line.includes("is at")) {
    let temp = line.split(" is at ");
    let temp2 = temp[1].split(",").map(x => parseInt(x, 10));
    return {
      type: "at",
      source: temp[0],
      target: {x: temp2[0], y: temp2[1]}
    };
  } else { // is offset
    let temp = line.split(" is ");
    let temp2 = temp[1].split(" from ");
    let temp3 = temp2[0].split(",").map(x => parseInt(x, 10));
    return {
      type: "offset",
      source: temp[0],
      target: temp2[1],
      offset: {x: temp3[0], y: temp3[1]}
    };
  }
}

function main() {
  const data = get_input().map(x => parse(x));
  for (let d of data) {
    console.log(d);
  }
  return data;
}

console.log(main());
