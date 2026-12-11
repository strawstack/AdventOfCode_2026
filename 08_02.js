const get_input = () => document.querySelector("pre").innerText.trim().split("\n");

function main() {
  const data = get_input();
  const seed = data[0].split(": ")[1];
  const start = parseInt(data[1].split(": ")[1], 10) + 100000000000000;
  const length = parseInt(data[2].split(": ")[1], 10);
  
  // Example case:
  
  // On https://www.wolframalpha.com
  // Use this equation to determine the "zone" that contains the answer:
  // (n * (n + 1)) / 2 = target_index + base
  
  // (n * (n + 1)) / 2 = 60 + 5
  // n = 10.9...
  
  // The 10th addition to the password adds 10 letters 
  // (n * (n + 1)) / 2; n = 10
  // Result: 55
  
  // n = 10 get us to 55. 55 Plus a base of 5 is 60
  // So, the last letter of the 10th index is the first letter of the pass
  
  // 
  
}

console.log(main());
