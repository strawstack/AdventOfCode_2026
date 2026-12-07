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
    lookup[d.target] = add(lookup[d.source], mul(-1, d.offset));
  } else { // d.target in lookup
    lookup[d.source] = add(lookup[d.target], d.offset);
  }
}

function solveBetween(d, lookup) {
  const ak = d.source;
  const bk = d.target[0];
  const ck = d.target[1];
  
  const a = lookup[ak];
  const b = lookup[bk];
  const c = lookup[ck];
  
	if (!(ak in lookup)) {
    lookup[ak] = add(
      mul( 
        1/2,
        add(b, mul(-1, c))
    	),
    	c
    );
    
  } else if (!(bk in lookup)) {
    lookup[bk] = add(
    	c,
      mul(
        2, 
        add(a, mul(-1, c))
      )
    );
    
  } else { // !(ck in lookup)
    lookup[ck] = add(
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

function missingReady(lookup, d) {
  // Is n - 1 nodes from d.nodes present in lookup?
  let count = 0;
  for (let n of d.nodes) {
    if (n in lookup) count += 1;
  }
  return d.nodes.length - count;
}

function getReadyCount(data, lookup) {
  let count = 0;
  for (let d of data) {
  	if (isReady(lookup, d)) count += 1;
  }
  return count;
}

function main() {
  const data = get_input().map(x => parse(x));
  
  const all = {};
  for (let d of data) {
    for (let n of d.nodes) {
      all[n] = true;
    }
  }
//   console.log(`Symbols: ${Object.keys(all).length}`);
  
	const lookup = {};
  const find = "X";
  let prev = null;
  while (!(find in lookup)) {
    const readyCount = getReadyCount(data, lookup);
    if (readyCount === prev) break;
    prev = readyCount;
    for (let d of data) {
			if (isReady(lookup, d)) solve(d, lookup);
    }
  }
  if (find in lookup) {
    const {x, y} = lookup[find];
    return `${x},${y}`;
    
  } else {
//     console.log(lookup);
//     console.log(Object.keys(lookup).length);
    for (let d of data) {
      console.log(missingReady(lookup, d));
    }
  }
  return null;
}

console.log(main());
