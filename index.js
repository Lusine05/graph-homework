const Graph = require("./graph.js");
const g = new Graph();
g.addEdge("A", "B");
g.addEdge("B", "C");
g.addEdge("C", "A"); 
g.addEdge("C", "D"); 
g.printGraph();
console.log(g.hasCycle()); // true
console.log(g.shortestPath("A", "D")); 
console.log(g.shortestPath("B", "D"));