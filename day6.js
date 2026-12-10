function test() {

  
  let input = `7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`
  
  // 1680 nodes


{
  //part 1
  let seen = new Map()
  let nodes = new Array(3000).fill().map(()=>[])
  
  input.split("\n").forEach(l=> {
    let [lhs, rhs] = l.split("-")
    rhs = rhs.split(",")
    seen.set(lhs * 1, 0)
    let left = lhs * 1
    
  	for (let i in rhs) {
      let r = rhs[i] * 1
      nodes[left].push(r)
      nodes[r].push(left)
    }
  
  })
  
  let next = []
  for (let i in nodes) {
    let node = nodes[i]
    if (node.length == 2) {
      next.push(i*1);seen.set(i*1,1)
    } 
  }

  //console.log(nodes)
  
  
  for (let j = 0; j < 1000; j++) {
    let new_next = []
    for(let i = 0; i < next.length; i++) {
      let n = next[i]
     	nodes[n].forEach(nei=>{
        let s = seen.get(nei)
        if (s == 0) {
          seen.set(nei, 1)
          new_next.push(nei)
        }
      })
    }
    if (new_next.length <= 1) {
  console.log("p1:",new_next[0])
      break
    }
    next = new_next
  }

}
{
  //part 2
  let seen = new Map()
  let nodes = new Array(3000).fill().map(()=>[])
  
  input.split("\n").forEach(l=> {
    let [lhs, rhs] = l.split("-")
    rhs = rhs.split(",")
    seen.set(lhs * 1, 0)
    let left = lhs * 1
    
  	for (let i in rhs) {
      let r = rhs[i] * 1
      nodes[left].push(r)
      nodes[r].push(left)
    }
  
  })
  
  let coord = new Array(3000).fill().map(()=>[-1,-1])
  let next = []
  for (let i in nodes) {
    let node = nodes[i]
    if (node.length == 2) {
      coord[i*1] = [0,0]
      next.push(i*1);seen.set(i*1,1);break
    } 
  }

// console.log(next)
  
  let first = true
  for (let j = 0; j < 3000; j++) {
    let new_next = []
  	let amount = new Array(3000).fill(0)
    for(let i = 0; i < next.length; i++) {
      let n = next[i]
      nodes[n].forEach(nei=>{
        amount[nei]++
      })
    }
    
 //   console.log(next.length, next)
    for(let i = 0; i < next.length; i++) {
      let n = next[i]
      let c = coord[n]
     	nodes[n].forEach(nei=>{
    //  console.log(nei)
        let s = seen.get(nei)
   //   console.log(s)
        if (s == undefined) {
          s = 0
          seen.set(nei,0)
        }
        if (s == 0) {
          if (amount[nei] == 1) {
            // edge
            if (first) {
              coord[nei] = [c[0]+1,c[1]]
              first = false
            } else {
              coord[nei] = c[0] == 0 ? [c[0],c[1]+1] : [c[0]+1,c[1]]
            }
            
         		seen.set(nei, 1)
        	  new_next.push(nei)
            
          } else if (amount[nei] == 2) {
            // mid
            if (coord[nei][0] == -1) {
              //not seen b4
            	coord[nei] = [Math.max(c[0],coord[nei][0]), Math.max(c[1],coord[nei][1])]
            } else {
            	coord[nei] = [Math.max(c[0],coord[nei][0]), Math.max(c[1],coord[nei][1])]
          		seen.set(nei, 1)
          		new_next.push(nei)
            }
          } else {
            console.log("unreachable",c,coord[nei],n,amount[nei])
          }
        }
      })
    }
    if (new_next.length < 1) {

      break
    }
    next = new_next
  }

  let i1 = [47,30]
  let i2 = [29,59]
  let i3 = [56,35]
  
  let c1 = coord[1]
  let c2 = coord[2]
  let c3 = coord[3]
  let cx = coord[2026]
  function sub(l,r){
    return [l[0]-r[0],l[1]-r[1]]
  }
  /*
  console.log(coord)
  console.log(sub(i1,i2),sub(i2,i3),sub(i1,i3))
  console.log(sub(c1,c2),sub(c2,c3),sub(c1,c3))
  console.log(sub(cx,c2),sub(cx,c3),sub(cx,c1))
  console.log(coord[1],coord[2],coord[3],coord[2026])
  */
  console.log("p2:",(47 - sub(cx,c1)[0]) +","+ (30 - sub(cx,c1)[1]))
  
  
  /*
  45,57
The light with ID 1 goes at coordinates 47,30. 13,36 = 11,17
The light with ID 2 goes at coordinates 29,59. 31,7 = 28,22
The light with ID 3 goes at coordinates 56,35. 4,31 25,31
2026: 15,9
*/
  

}
  
}
for (let i = 0; i < 1; i++){
  test()
}
