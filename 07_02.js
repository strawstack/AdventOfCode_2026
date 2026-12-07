const get_input = () => document.querySelector("pre").innerText.trim().split("\n");

function parse(line) {
  if (line.includes("between")) {
    let temp = line.split(" is between ");
    let temp2 = temp[1].split(" and ");
    return {
      type: "between",
      source: temp[0],
      target: temp2,
      line,
      nodes: [temp[0], temp2[0], temp2[1]]
    };
  } else if (line.includes("is at")) {
    let temp = line.split(" is at ");
    let temp2 = temp[1].split(",").map(x => parseInt(x, 10));
    return {
      type: "at",
      source: temp[0],
      target: {x: temp2[0], y: temp2[1]},
      line,
      nodes: [temp[0]]
    };
  } else { // is offset
    let temp = line.split(" is ");
    let temp2 = temp[1].split(" from ");
    let temp3 = temp2[0].split(",").map(x => parseInt(x, 10));
    return {
      type: "offset",
      source: temp[0],
      target: temp2[1],
      offset: {x: temp3[0], y: temp3[1]},
      line,
      nodes: [temp[0], temp2[1]]
    };
  }
}

function add(a, b) {
  return {x: a.x + b.x, y: a.y + b.y};
}

function mul(s, v) {
  return {x: s * v.x, y: s * v.y};
}

function solveAt(d, lookup) {
  lookup[d.source] = d.target;
}

function solveOffset(d, lookup) {
  if (d.source in lookup) {
    lookup[d.target] = add(d.source, mul(-1, d.offset));
  } else { // d.target in lookup
    lookup[d.source] = add(d.target, d.offset);
  }
}

function solveBetween(d, lookup) {
  const a = d.source;
  const b = d.target[0];
  const c = d.target[1];
	if (!(a in lookup)) {
    lookup[a] = add(
      mul( 
        1/2,
        add(b, mul(-1, c))
    	),
    	c
    );
    
  } else if (!(b in lookup)) {
    lookup[b] = add(
    	c,
      mul(
        2, 
        add(a, mul(-1, c))
      )
    );
    
  } else { // !(c in lookup)
    lookup[c] = add(
    	b,
      mul(
        2, 
        add(a, mul(-1, b))
      )
    );
  }
}

function solve(d, lookup) {
  if (d.type === "between") {
    solveBetween(d, lookup);
    
  } else if (d.type === "offset") {
    solveOffset(d, lookup);
    
  } else { // d.type === "at"
    solveAt(d, lookup);
    
  }
}

function isReady(lookup, d) {
  // Is n - 1 nodes from d.nodes present in lookup?
  let count = 0;
  for (let n of d.nodes) {
    if (n in lookup) count += 1;
  }
  return d.nodes.length - count <= 1;
}

function main() {
  const data = get_input().map(x => parse(x));
  const lookup = {};
  while (!("X" in lookup)) {
    for (let d of data) {
			if (isReady(lookup, d)) solve(d, lookup);
    }
  }
  const {x, y} = lookup["X"];
  return `${x},${y}`;
}

console.log(main());
