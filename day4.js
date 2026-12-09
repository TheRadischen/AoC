function test() {

  let input = `rro??
?g
?g???
??r?????
??g?
??
yy?v?o
???v
b?g??
?y??v?or
????r?o
??
?????
?r??v?r`
  
  {
    // part1  
    let sum = 0
  	input.split("\n").forEach(l=>{
    let s = ""
		let start = 0
    for (let i = 0 ; i < l.length; i++) {
			if (l[i] == "?"){start += 1; continue}
      break
    }
    if (start+1 >= l.length){sum += 1; return}
    let gap = 1
      
    outer: while (gap + start < l.length) {
    	s = l.substring(start,start+gap)
      
      for (let i = 0; i + start < l.length; i++) {
        let c = l[start + i]
        if (c == "?") {continue}
        if (c == s[i % gap]) {continue}
        if (s[i % gap] == "?") {
          s = setCharAt(s,i%gap,c)
          continue
        } 
        
      	gap++
        continue outer
      }
      break

    }
      sum += gap
    
  })
    console.log(sum)
  }

  function check(s,t) {
    for (let i = 0; i < t.length; i++) {
      if (s[i%s.length] != t[i] && t[i] != "?"){return false}
    }
    return true
  }

function setCharAt(str,index,chr) {
    if(index > str.length-1) return str;
    return str.substring(0,index) + chr + str.substring(index+1);
}
  

  {
    // part 2 

  	let l = input.replaceAll("\n","")
    console.log(l)
    let s = ""
		let start = 0
    for (let i = 0 ; i < l.length; i++) {
			if (l[i] == "?"){start += 1; continue}
      break
    }
    if (start+1 >= l.length){sum += 1; return}
    let gap = 1
      
    outer: while (gap + start < l.length) {
    	s = l.substring(start,start+gap)
      
      for (let i = 0; i + start < l.length; i++) {
        let c = l[start + i]
        if (c == "?") {continue}
        if (c == s[i % gap]) {continue}
        if (s[i % gap] == "?") {
          s = setCharAt(s,i%gap,c)
          continue
        } 
        
      	gap++
        continue outer
      }
      break

    }

    console.log(gap)
  }

  
  
  
}
for (let i = 0; i < 1; i++){
  test()
}
