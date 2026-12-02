{
let input = `roygbvroygbvroygbv`
  {
  // part 1
  let a = {"r":0,"o":1,"y":2,"g":3,"b":4,"v":5}
  let last = 0
  let pos = input.split("").reduce((i, c)=>{let p = a[c]; i += p - last + (last < p ? 0 : 6); last = p; return i}, 0)
  console.log("part1",pos)
  }
  {
    // part 1 alt
  let a = {"r":0,"o":1,"y":2,"g":3,"b":4,"v":5}
let c = input.split("")
let less = 0
for (let i = 1; i < input.length; i++) {
  if (a[c[i-1]] < a[c[i]]) {less++}
}
  console.log(input.length, less, (input.length - less) * 6 - 1)
  }
  // part 2
  console.log(input.length * 6 - 5)
}
