{
  

let  input = `#...#
.....
..#.#
.....
#.#.#`
  
  input = `#######
#######
#######
#######
#######
#######
#######`

  {
    // part1
    console.time()
    let lines = input.split("\n")
    let map = lines.map(l=>{return l.split("").map(c=>c=="#"?1:0)})
    let width = map[0].length
    let height = map.length

    let square = 0
    for (let col = 0; col < width; col++){
      for (let row = 0; row < height; row++){
        if (map[row][col] == 0){continue}
          for (let r = row + 1; r < height; r++){
            if (map[r][col] == 0){continue}
            let d = r - row
            let c = col + d
            if (c >= width) {continue}
            if (map[r][c] == 1 && map[row][c] == 1) {square++}
          }
      }
    }
    console.log(square)
    console.timeEnd()
  }
  {
    // part2
    console.time()
    let lines = input.split("\n")
    let map = lines.map(l=>{return l.split("").map(c=>c=="#"?1:0)})
    let width = map[0].length
    let height = map.length

    let square = 0
    for (let col = 0; col < width; col++){
      for (let row = 0; row < height; row++){
        if (map[row][col] == 0){continue}
          for (let r = row; r < height; r++){
            for (let c = col + 1; c < width; c++){
              if (map[r][c] == 0){continue}
              if (r == row && c == col){continue}
              let dr = r - row
              let dc = c - col
              let c1 = col - dr
              let r1 = row + dc
              let c2 = c - dr
              let r2 = r + dc
              if (c1 < 0 || r2 >= height) {continue}
              if (map[r1][c1] == 1 && map[r2][c2] == 1) {square++}
            }
          }
      }
    }
    console.log(square)
    console.timeEnd()
  }
  {
    // part22
    console.time()
    let lines = input.split("\n")
    let map = lines.map(l=>{return l.split("").map(c=>c=="#"?1:0)})
    let width = map[0].length
    let height = map.length

    let square = 0
    for (let col = 0; col < width; col++){
      for (let row = 0; row < height; row++){
        if (map[row][col] == 0){continue}
        let down = Math.min(height, col + row + 1)
          for (let r = row; r < down; r++){
        		let right = Math.min(width, height - r + col)
            for (let c = col + 1; c < right; c++){
              if (map[r][c] == 0){continue}
              let dr = r - row
              let dc = c - col
              let c1 = col - dr
              let r1 = row + dc
              let c2 = c - dr
              let r2 = r + dc
              if (map[r1][c1] == 1 && map[r2][c2] == 1) {square++}
            }
          }
      }
    }
    console.log(square)
    console.timeEnd()
  }
  {
    // part23
    console.time()
    class Vec2{
      constructor(x,y){
        this.x = x;
        this.y = y;
      }
    }
    let lines = input.split("\n")
    let map = lines.map(l=>{return l.split("").map(c=>c=="#"?1:0)})
    let width = lines[0].length
    let height = lines.length
    let rows = new Array(width).fill().map(()=>[])
    
    for (let col = 0; col < width; col++){
      for (let row = 0; row < height; row++){
        if (lines[row][col] == ".") {continue}
        let p = new Vec2(col, row)
        rows[row].push(p)
      }
    }

    let square = 0

    for (let row = 0; row < height; row++){
      let r = rows[row]
    	for (let col = 0; col < r.length; col++){
      	let p = r[col]
        let down = Math.min(height, p.x + p.y + 1)
        for (let rs = p.y; rs < down; rs++){
      		let cr = rows[rs]
          for (let i = 0; i < cr.length; i++){
            let p2 = cr[i]
            if (p2.x <= p.x ){continue}
            
            	let dr = p2.y - p.y
              let dc = p2.x - p.x
              let c1 = p.x - dr
              let r1 = p.y + dc
              let c2 = p2.x - dr
              let r2 = p2.y + dc    
              
							if ( r2 >= width || c1 >= width ){
                continue
                
              }
              
              if (map[r1][c1] == 1 && map[r2][c2] == 1) {square++}
            
          }
        }
      }
    }

    console.log(square)
    console.timeEnd()
  }
  {
    // part24
    console.time()
    class Vec2{
      constructor(x,y){
        this.x = x;
        this.y = y;
      }
    }
    let lines = input.split("\n")
    let map = lines.map(l=>{return l.split("").map(c=>c=="#"?1:0)})
    let width = lines[0].length
    let height = lines.length
    let rows = new Array(width).fill().map(()=>[])
    
    for (let col = 0; col < width; col++){
      for (let row = 0; row < height; row++){
        if (lines[row][col] == ".") {continue}
        let p = new Vec2(col, row)
        rows[row].push(p)
      }
    }

    let square = 0

    for (let row = 0; row < height; row++){
      let r = rows[row]
    	for (let col = 0; col < r.length; col++){
      	let p = r[col]
        let down = Math.min(height, p.x + p.y + 1)
        outer: for (let rs = p.y; rs < down; rs++){
      		let cr = rows[rs]
          for (let i = 0; i < cr.length; i++){
            let p2 = cr[i]
            if (p2.x <= p.x ){continue}
            if (p2.x >= height - p2.y + p.x){continue outer}
            
            	let dr = p2.y - p.y
              let dc = p2.x - p.x
              let c1 = p.x - dr
              let r1 = p.y + dc
              let c2 = p2.x - dr
              let r2 = p2.y + dc    

              if (map[r1][c1] == 1 && map[r2][c2] == 1) {square++}
          }
        }
      }
    }
    console.log(square)
    console.timeEnd()
  }
}
