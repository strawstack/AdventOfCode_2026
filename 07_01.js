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

function createMaybe(graph) {
  return (node) => {
    if (!(node in graph.in)) graph.in[node] = true;
    if (!(node in graph.out)) graph.out[node] = true;    
  };
}

function halfway(lookup, _a, _b) {
  const a = lookup[_a];
  const b = lookup[_b];
  return {
    x: (Math.max(a.x, b.x) - Math.min(a.x, b.x)) / 2 + Math.min(a.x, b.x),
    y: (Math.max(a.y, b.y) - Math.min(a.y, b.y)) / 2 + Math.min(a.y, b.y)
  };
}

function add(lookup, _a, b) {
  const a = lookup[_a];
  return {x: a.x + b.x, y: a.y + b.y};
}

function main() {
  const data = get_input().map(x => parse(x));
  const lookup = {};
//   const graph = { in: {}, out: {} };
//   const maybe = createMaybe(graph);
  
//   for (let d of data) {
//     if (d.type === "between") {
//       maybe(d.source);
//       maybe(d.target[0]);
//       maybe(d.target[1]);
//       graph.out[d.source][d.target[0]] = true;
//       graph.out[d.source][d.target[1]] = true;
//       graph.in[d.target[0]][d.source] = true;
//       graph.in[d.target[1]][d.source] = true;
      
//     } else if (d.type === "at") {
//       lookup[d.source] = d.target;
      
//     } else { // d.type === "offset"
//       maybe(d.source);
//       maybe(d.target);
//       graph.out[d.source][d.target] = true;
//       graph.out[d.target][d.source] = true;
//     }
//   }
  
  while (!("SHOVEL" in lookup)) {
    // For each node, search lookup for out edges
    for (let d of data) {
			if (d.type === "between") {
				if (d.target[0] in lookup && d.target[1] in lookup) {
          lookup[d.source] = halfway(lookup, d.target[0], d.target[1]);
        }
        
      } else if (d.type === "at") {
				lookup[d.source] = d.target;
        
      } else {
        if (d.target in lookup) {
					lookup[d.source] = add(lookup, d.target, d.offset);
        }
      }
    }
  }
  
  const {x, y} = lookup["SHOVEL"];
  return `${x},${y}`;
}

console.log(main());
