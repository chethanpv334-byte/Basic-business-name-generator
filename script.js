const adj = {
    0:"Crazy",
    1:"Amazing",
    2:"Fire"
}

const shop_name = {
    0:"Engine",
    1:"Food",
    2:"Garments"
}

const another = {
    0:"Bros",
    1:"Limited",
    2:"Hub"
}
 
let c1 = Math.floor(Math.random()*3)
let c2 = Math.floor(Math.random()*3)
let c3 = Math.floor(Math.random()*3)

console.log(`your business  name is ${adj[c1]+shop_name[c2]+another[c3]}`)
console.log(c1)