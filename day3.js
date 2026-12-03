{
  input = `#######
#######
#######
#######
#######
#######
#######`

  {
    // part1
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
}
