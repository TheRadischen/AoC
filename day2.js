{
	let input = `roygbvroygbvroygbv`
  
  // part 1
  let a = {"r":0,"o":1,"y":2,"g":3,"b":4,"v":5}
  let last = 0
  let pos = input.split("").reduce((i, c)=>{let p = a[c]; i += (last < p ? p - last : p - last + 6); last = p; return i}, 0)
  console.log("part1",pos)
  
  // part 2
  let m = {"r":0,"o":0,"y":0,"g":0,"b":0,"v":0}
  input.split("").forEach(c=>{m[c] += 1})
  let res = 0
  for(let p in m){res += m[p] * 6}
  console.log("part2",res - 5) 
}
