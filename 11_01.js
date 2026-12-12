const get_input = () => document.querySelector("pre").innerText.trim().split("\n");

function parseCondition(condition) {
  if (condition.includes(" < ")) {
    const value = parseInt(condition.split(" < ")[1], 10);
    return (acc) => acc < value;
  } else { // >
    const value = parseInt(condition.split(" > ")[1], 10);
    return (acc) => acc > value;
  }
}

function parseCmd(cmd) {
  if (cmd.includes(" + ")) {
    const split_cmd = cmd.split(" + ");
    return (acc) => acc + parseInt(split_cmd[1], 10); 
    
  } else { // includes " - "
    const split_cmd = cmd.split(" - ");
    return (acc) => parseInt(split_cmd[0], 10) - acc;
  }
}

function parse(_line) {
  const line = _line.split(" = ")[1];
  if (line.includes("if")) {
    const split_if = line.split(" if ");
    return {
      cmd: parseCmd(split_if[0]),
      condition: parseCondition(split_if[1]) 
    };
  } else { // no if
    return {
      cmd: parseCmd(line),
      condition: (acc) => true 
    };
  }
}

function main() {
  const program = get_input().map(x => parse(x));
  let acc = 2026;
  for (let p of program) {
    if (p.condition(acc)) acc = p.cmd(acc);
  }
  return acc;
}

console.log(main());
