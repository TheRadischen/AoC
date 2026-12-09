function test() {
  input = `[9] [*9] [/2] [1->9] [oct] [bksp]`

  let ins = {
    vals: [9],
    muls: [9],
    divs: [2,10],
    repl: [[1,9]],
  }
  
  

  {
	// part1
      function next(num, depth,nums) {
    nums[num] = 1
    if (depth == 3) {return}
    for (let i in ins.vals) {
      let x = ins.vals[i]
      let next_num = num * 10 + x
      next(next_num, depth+1,nums)
    }
    for (let i in ins.muls) {
      let x = ins.muls[i]
      let next_num = num * x
      next(next_num, depth+1,nums)
    }
    for (let i in ins.divs) {
      let x = ins.divs[i]
      let next_num = Math.floor(num / x)
      next(next_num, depth+1,nums)
    }
    for (let i in ins.repl) {
      let x = ins.repl[i]
      let next_num = String(num).replaceAll(x[0],x[1]) * 1
      next(next_num, depth+1,nums)
    }
    let n = num
    let o = 0
    let b = 1
    while (n > 0) {
      o += n % 8 * b
      b *= 10
      n = Math.floor(n / 8)
    }
    next(o, depth+1,nums)
  }
    let nums = new Array(1000).fill(0)
    
    next(0,0,nums)

    let m = 0
    for (let i = 0; i < 1000; i++){
      if (nums[i] == 1) {

        m += i
      }
    }
    console.log(m)

  }
  
  {
	// part2
  function next(num,nums) {
		let nexts = []
    for (let i in ins.vals) {
      let x = ins.vals[i]
      let next_num = num * 10 + x
      nexts.push(next_num)
    }
    for (let i in ins.muls) {
      let x = ins.muls[i]
      let next_num = num * x
      nexts.push(next_num)
    }
    for (let i in ins.divs) {
      let x = ins.divs[i]
      let next_num = Math.floor(num / x)
      nexts.push(next_num)
    }
    for (let i in ins.repl) {
      let x = ins.repl[i]
      let next_num = String(num).replaceAll(x[0],x[1]) * 1
      nexts.push(next_num)
    }
    let n = num
    let o = 0
    let b = 1
    while (n > 0) {
      o += n % 8 * b
      b *= 10
      n = Math.floor(n / 8)
    }
    nexts.push(o)
    

    for (let i = 0; i < nexts.length; i++) {
      let n = nexts[i]
      if (n >= 10000){continue}
      if (nums[n] == 1){continue}
      nums[n] = 1
      next(n, nums)
    }
  }
    
    let nums = new Array(10000).fill(0)
    
    next(0,nums)

    let m = 0
    for (let i = 0; i < 10000; i++){
      if (nums[i] == 1) {
        m += i
      }
    }
    console.log(m)

  }
  
}
for (let i = 0; i < 1; i++){
  test()
}
