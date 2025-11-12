let a = 10;
let b = 5;

export const add=(x, y)=> {
  let sum = x + y;
  debugger; // <-- breakpoint
  return sum;
}

console.log(add(a, b));
