class Node {
  constructor(value, adjacent = new Set()) {
    this.value = value;
    this.adjacent = adjacent;
  }
}

class Graph {
  constructor() {
    this.nodes = new Set();
  }

  // this function accepts a Node instance and adds it to the nodes property on the graph
  addVertex(vertex) {
    this.nodes.add(vertex);
  }

  // this function accepts an array of Node instances and adds them to the nodes property on the graph
  addVertices(vertexArray) {
    for (let vertex of vertexArray) {
      this.addVertex(vertex);
    }
  }

  // this function accepts two vertices and updates their adjacent values to include the other vertex
  addEdge(v1, v2) {
    v1.adjacent.add(v2);
    v2.adjacent.add(v1);
  }

  // this function accepts two vertices and updates their adjacent values to remove the other vertex
  removeEdge(v1, v2) {
    v1.adjacent.delete(v2);
    v2.adjacent.delete(v1);
  }

  // this function accepts a vertex and removes it from the nodes property, it also updates any adjacency lists that include that vertex
  removeVertex(vertex) {
    for (let adjacentVertex of vertex.adjacent) {
      this.removeEdge(vertex, adjacentVertex);
    }
    this.nodes.delete(vertex);
  }

  // this function returns an array of Node values using DFS
  depthFirstSearch(start) {
    let result = [];
    let visited = new Set();

    function dfs(vertex) {
      if (!vertex || visited.has(vertex)) return;
      visited.add(vertex);
      result.push(vertex.value);
      for (let neighbor of vertex.adjacent) {
        dfs(neighbor);
      }
    }

    dfs(start);
    return result;
  }

  // this function returns an array of Node values using BFS
  breadthFirstSearch(start) {
    let result = [];
    let visited = new Set();
    let queue = [start];

    visited.add(start);

    while (queue.length) {
      let currentVertex = queue.shift();

      result.push(currentVertex.value);

      for (let neighbor of currentVertex.adjacent) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }

    return result;
  }

//Further Study

  // Find the shortest path between two nodes in the graph
  shortestPath(source, target) {
    let queue = [[source]];
    let visited = new Set([source]);

    while (queue.length) {
      let path = queue.shift();
      let current = path[path.length - 1];

      if (current === target) {
        return path.map(node => node.value);
      }

      for (let neighbor of current.adjacent) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push([...path, neighbor]);
        }
      }
    }

    return null;
  }

  //hasCycle - determines if the graph contains a cycle
  hasCycle() {
    let visited = new Set();

    const dfs = (vertex, parent) => {
      visited.add(vertex);

      for (let neighbor of vertex.adjacent) {
        if (!visited.has(neighbor)) {
          if (dfs(neighbor, vertex)) return true;
        } else if (neighbor !== parent) {
          return true;
        }
      }

      return false;
    };

    for (let vertex of this.nodes) {
      if (!visited.has(vertex)) {
        if (dfs(vertex, null)) return true;
      }
    }

    return false;
  }
}

//numberOfIslands - counts the number of connected components in the graph
function numIslands(grid) {
  if (!grid.length) return 0;

  let rows = grid.length;
  let cols = grid[0].length;
  let count = 0;

  function dfs(r, c) {
    if (
      r < 0 ||
      r >= rows ||
      c < 0 ||
      c >= cols ||
      grid[r][c] === "0"
    ) {
      return;
    }

    grid[r][c] = "0";

    dfs(r + 1, c);
    dfs(r - 1, c);
    dfs(r, c + 1);
    dfs(r, c - 1);
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === "1") {
        count++;
        dfs(r, c);
      }
    }
  }

  return count;
}

//Course Schedule - determines if it's possible to finish all courses given their prerequisites
function canFinish(numCourses, prerequisites) {
  let graph = Array.from({ length: numCourses }, () => []);
  let visiting = new Set();
  let visited = new Set();

  for (let [course, prereq] of prerequisites) {
    graph[prereq].push(course);
  }

  function dfs(course) {
    if (visiting.has(course)) return false;
    if (visited.has(course)) return true;

    visiting.add(course);

    for (let nextCourse of graph[course]) {
      if (!dfs(nextCourse)) return false;
    }

    visiting.delete(course);
    visited.add(course);

    return true;
  }

  for (let course = 0; course < numCourses; course++) {
    if (!dfs(course)) return false;
  }

  return true;
}

//graphValidTree - determines if a graph is a valid tree (connected and no cycles)
function validTree(n, edges) {
  if (edges.length !== n - 1) return false;

  let graph = Array.from({ length: n }, () => []);

  for (let [a, b] of edges) {
    graph[a].push(b);
    graph[b].push(a);
  }

  let visited = new Set();

  function dfs(node) {
    visited.add(node);

    for (let neighbor of graph[node]) {
      if (!visited.has(neighbor)) {
        dfs(neighbor);
      }
    }
  }

  dfs(0);

  return visited.size === n;
}

//courseScheduleII - returns the order of courses to finish all courses given their prerequisites
function findOrder(numCourses, prerequisites) {
  let graph = Array.from({ length: numCourses }, () => []);
  let inDegree = Array(numCourses).fill(0);

  for (let [course, prereq] of prerequisites) {
    graph[prereq].push(course);
    inDegree[course]++;
  }

  let queue = [];

  for (let i = 0; i < numCourses; i++) {
    if (inDegree[i] === 0) {
      queue.push(i);
    }
  }

  let result = [];

  while (queue.length) {
    let current = queue.shift();
    result.push(current);

    for (let next of graph[current]) {
      inDegree[next]--;
      if (inDegree[next] === 0) {
        queue.push(next);
      }
    }
  }

  return result.length === numCourses ? result : [];
}

// cloneGraph - returns a deep copy of a graph
function cloneGraph(node) {
  if (!node) return null;

  let cloned = new Map();

  function dfs(originalNode) {
    if (cloned.has(originalNode)) {
      return cloned.get(originalNode);
    }

    let newNode = new Node(originalNode.val);
    cloned.set(originalNode, newNode);

    for (let neighbor of originalNode.neighbors) {
      newNode.neighbors.push(dfs(neighbor));
    }

    return newNode;
  }

  return dfs(node);
}

//shortestReach - finds the shortest distance between two nodes in an unweighted graph
function bfs(n, m, edges, s) {
  let graph = Array.from({ length: n + 1 }, () => []);

  for (let [a, b] of edges) {
    graph[a].push(b);
    graph[b].push(a);
  }

  let distances = Array(n + 1).fill(-1);
  let queue = [s];

  distances[s] = 0;

  while (queue.length) {
    let node = queue.shift();

    for (let neighbor of graph[node]) {
      if (distances[neighbor] === -1) {
        distances[neighbor] = distances[node] + 6;
        queue.push(neighbor);
      }
    }
  }

  distances.splice(s, 1);
  distances.shift();

  return distances;
}

//roadsAndLibraries - finds the minimum cost to connect all cities with roads or libraries
function roadsAndLibraries(n, c_lib, c_road, cities) {
  if (c_lib <= c_road) {
    return n * c_lib;
  }

  let graph = Array.from({ length: n + 1 }, () => []);

  for (let [a, b] of cities) {
    graph[a].push(b);
    graph[b].push(a);
  }

  let visited = new Set();
  let totalCost = 0;

  function dfs(city) {
    visited.add(city);
    let size = 1;

    for (let neighbor of graph[city]) {
      if (!visited.has(neighbor)) {
        size += dfs(neighbor);
      }
    }

    return size;
  }

  for (let city = 1; city <= n; city++) {
    if (!visited.has(city)) {
      let componentSize = dfs(city);

      totalCost += c_lib;
      totalCost += (componentSize - 1) * c_road;
    }
  }

  return totalCost;
}

//evenTree - finds the number of edges to remove to make a tree even
function evenTree(t_nodes, t_edges, t_from, t_to) {
  let graph = Array.from({ length: t_nodes + 1 }, () => []);

  for (let i = 0; i < t_edges; i++) {
    let parent = t_from[i];
    let child = t_to[i];

    graph[parent].push(child);
    graph[child].push(parent);
  }

  let removableEdges = 0;
  let visited = new Set();

  function dfs(node) {
    visited.add(node);
    let subtreeSize = 1;

    for (let neighbor of graph[node]) {
      if (!visited.has(neighbor)) {
        let childSubtreeSize = dfs(neighbor);

        if (childSubtreeSize % 2 === 0) {
          removableEdges++;
        } else {
          subtreeSize += childSubtreeSize;
        }
      }
    }

    return subtreeSize;
  }

  dfs(1);

  return removableEdges;
}

module.exports = {Graph, Node, validTree, canFinish, findOrder, cloneGraph, bfs, roadsAndLibraries, evenTree}