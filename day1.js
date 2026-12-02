{
  let input = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`
  
  
    // part1
    let c = Array(1000).fill().map(()=>{return {n:0,i:0}})
    input.split("\n").forEach(e=>{e=1*e;c[e].n = e;c[e].i++})
    c = c.filter(e=>e.n).sort((l,r)=>{return l.i - r.i})
    console.log(c[0].n*c[1].n*c[2].n)
    //part 2
    c.sort((l,r)=>{return r.i - l.i})
    console.log(c[0].n*c[1].n*c[2].n)

}
