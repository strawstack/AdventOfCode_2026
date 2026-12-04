const debug = false;

const get_input = () => document.querySelector("pre").innerText.trim().split("\n");

// const get_input = () => {
//   return [
//     "rgbrgbrgbr",
//     "?rv",
//     "o??v???y",
//     "??bg?v??",
//     "??b?????",
//     "???"
//   ];
// }

function to_fz(line) {
  const fz = {};
  for (let c of line) {
    if (c === "?") continue;
    if (!(c in fz)) fz[c] = 0;
    fz[c] += 1;
  }
  return fz;
}

function check(line, line_index, pat, pat_index) {
  if (line_index >= line.length) return true;
  if (line[line_index] === "?" || line[line_index] === pat[pat_index]) {
    return check(line, line_index + 1, pat, (pat_index + 1) % pat.length);
  }
  return false;
}

function inc(_pat, keys) {
  let pat = [..._pat];
  let index = 0;
  while (true) {
    if (index >= pat.length) {
      // Extend number of digits
      pat.push(keys[0]);
      return pat;
    }
    let key_index = keys.indexOf(pat[index]);
    if (key_index < keys.length - 1) {
      // Increment digit
      pat[index] = keys[key_index + 1];
      return pat;
    } else {
      // Reset digit and increment
      pat[index] = keys[0];
      index += 1;
    }
  }
}

function sol2(line, keys) {
  let pat = [keys[0]];
  while (true) {
    if (check(line, 0, pat, 0)) {
      if (debug) console.log(`pat: ${pat}`);
      return pat.length
    };
    pat = inc(pat, keys);
  }
}

function sol(line) {
  if (line.every(x => x === "?")) return 1;
  const keys = Object.keys(to_fz(line));
  return sol2(line, keys);
}

function main() {
  const data = get_input();
  let count = 0;
 	// count length of each instruction set
  for (let line of data) {
    if (debug) console.log(`line: ${line}`);
  	count += sol(line.split("")); 
  }
  return count;
}

console.log(main());
