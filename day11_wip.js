function test() {
  let input = `acc = acc + 48 if acc < 460
acc = 1538 - acc
acc = 2109 - acc if acc > 1055
acc = acc + 513
acc = acc + -8 if acc > 1554
acc = 3937 - acc
acc = 4773 - acc if acc > 2385
acc = acc + 1 if acc > 2380
acc = 4765 - acc if acc < 2382
acc = acc + -1 if acc < 2384
acc = 4769 - acc if acc < 2385
acc = acc + -359`
  
  
	{
    // part 1
    let sum = input.split("\n").reduce((a,l)=>{
      //console.log(a)
      let line = l.split(" ")
      if (line.length == 9) {
        if (line[7] == "<") {
          if (a >= line[8] * 1){return a}
        } else {
          if (a <= line[8] * 1){return a}
        }
      }
      if (line[3] == "+") {
				return a + line[4] * 1
      } else {
        return line[2] * 1 - a
      }
      
    }, 2026)
    console.log(sum)
  }	
  
  {
    // part 2
    
    function test(line, val){
      if (line[7] == "<") {
        if (val < line[8] * 1){return true}
        return false
      }
      if (val > line[8] * 1){return true}
      return false
    }

    
    let lines = input.split("\n")
    let ranges = []
    ranges.push([2026,1])
    
    for (let i = lines.length-1; i >= 0; i--) {
      console.time()
      let next_ranges = []
      let line = lines[i].split(" ")
      
      if (line.length == 9 && false){
				if (line[3] == "+") {
          ranges.forEach(v=>{
            let v2 = v[0] - line[4] * 1
            if (test(line, v2)){next_ranges.add(v2)}
            if (!test(line, v)){next_ranges.add(v)}
          })

        } else {
          ranges.forEach(v=>{
            let v2 = line[2] * 1 - v[0]
            if (test(line, v2)){next_ranges.add(v2)}
            if (!test(line, v)){next_ranges.add(v)}
          })
        }
      } else {
        if (line[3] == "+") {
          ranges.forEach(v=>{next_ranges.push([v[0] - line[4] * 1,v[1]])})
        } else {
          ranges.forEach(v=>{next_ranges.push([line[2] * 1 - v[0], v[1]])})
        }
      }
      
      console.timeEnd()
      console.log(ranges.length,ranges)
      
      ranges = []
      next_ranges.sort((l,r)=>{return l[0] - r[0]})
      let k = 0
      for (; k < next_ranges.length - 1; k++) {
        let last = next_ranges[k]
        let cur = next_ranges[k+1]
        if (last[0] + last[1] >= cur[0]) {
          ranges.push([last[0], cur[0]-last[0]+cur[1]])
          k++
          continue
        }
        ranges.push(last)
      }
      
      if (k < next_ranges.length){
        ranges.push(next_ranges[next_ranges.length - 1])
      }
      
      
    }
    
    console.log(ranges)
  }
/*
  {
    // part 2
    
    
    
    function test(line, val){
      if (line[7] == "<") {
        if (val < line[8] * 1){return true}
        return false
      }
      if (val > line[8] * 1){return true}
      return false
    }
    let lines = input.split("\n")
    let vals = new Set()
    vals.add(2026)
    console.log(lines)
    
    for (let i = lines.length-1; i >= 0; i--) {
      console.time()
      let next_vals = new Set()
      let line = lines[i].split(" ")
      if (line.length == 9) {
				if (line[3] == "+") {
          vals.forEach(v=>{
            let v2 = v - line[4] * 1
            if (test(line, v2)){next_vals.add(v2)}
            if (!test(line, v)){next_vals.add(v)}
          })

        } else {
          vals.forEach(v=>{
            let v2 = line[2] * 1 - v
            if (test(line, v2)){next_vals.add(v2)}
            if (!test(line, v)){next_vals.add(v)}
          })
        }
      } else {
        if (line[3] == "+") {
          vals.forEach(v=>{next_vals.add(v - line[4] * 1)})
        } else {
          vals.forEach(v=>{next_vals.add(line[2] * 1 - v)})
        }
      }
      
      console.timeEnd()
      console.log(next_vals.size)
      vals = next_vals
    }
    
    console.log(vals)
  }
*/

}
for (let i = 0; i < 1; i++){
  test()
}

