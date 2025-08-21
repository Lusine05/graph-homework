class Graph {
    constructor() {
        this.adjList = {};
    }
    addEdge(u, v, w) {
        if (!this.adjList[u]) this.adjList[u] = [];
        if (!this.adjList[v]) this.adjList[v] = [];
        this.adjList[u].push(v);
        this.adjList[v].push(u); 
    }
    hasCycle() {
        const visited = {};
        const dfs = (node, parent) => {
            visited[node] = true;
            const neighbors = this.adjList[node];
            if (!neighbors) return false;
            for (let i = 0; i < neighbors.length; i++) {
                const neighbor = neighbors[i];
                if (!visited[neighbor]) {
                    if (dfs(neighbor, node)) return true;
                } else if (neighbor !== parent) {
                    return true; 
                }
            }
            return false;
        };
        for (let node in this.adjList) {
            if (!visited[node] && dfs(node, null)) return true;
        }
        return false;
        
    }
    shortestPath(start, end) {
        if (start === end) return 0;
        const visited = {};
        const queue = [[start, 0]]; 
        while (queue.length > 0) {
            const [node, dist] = queue.shift();
            if (node === end) return dist;
            visited[node] = true;
            for (let neighbor of this.adjList[node]) {
                if (!visited[neighbor]) {
                    visited[neighbor] = true;
                    queue.push([neighbor, dist + 1]);
                }
            }
        }
        return -1; 
    }
    printGraph() {
        for (let node in this.adjList) {
            console.log(node, "->", this.adjList[node]);
        }
    }
}
module.exports = Graph;