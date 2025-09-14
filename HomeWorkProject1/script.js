let matrix = [];
let labels = [];

// Matrix Creation
function generateTable() {
  const n = +document.getElementById("vertexCount").value;
  labels = Array.from({ length: n }, (_, i) => String.fromCharCode(65 + i));
  matrix = Array.from({ length: n }, () => Array(n).fill(Infinity));

  let html = "<table><tr><th></th>";
  for (let i = 0; i < n; i++) html += `<th>${labels[i]}</th>`;
  html += "</tr>";

  for (let i = 0; i < n; i++) {
    html += `<tr><th>${labels[i]}</th>`;
    for (let j = 0; j < n; j++) {
      if (i === j) {
        matrix[i][j] = 0;
        html += "<td>0</td>";
      } else {
        html += `<td><input id="c-${i}-${j}" type="number" min="0"></td>`;
      }
    }
    html += "</tr>";
  }
  html += "</table>";

  document.getElementById("matrixContainer").innerHTML = html;
  document.getElementById("pathContainer").style.display = "block";
}

// Matrix Analysis
function readMatrix() {
  for (let i = 0; i < labels.length; i++) {
    for (let j = 0; j < labels.length; j++) {
      if (i !== j) {
        let val = document.getElementById(`c-${i}-${j}`).value;
        matrix[i][j] = val ? +val : Infinity;
      }
    }
  }
}

// Алгоритм Дейкстры
function dijkstra(start) {
  let n = labels.length;
  let dist = Array(n).fill(Infinity);
  let used = Array(n).fill(false);
  dist[start] = 0;

  for (let i = 0; i < n; i++) {
    let u = -1;
    for (let j = 0; j < n; j++) {
      if (!used[j] && (u === -1 || dist[j] < dist[u])) u = j;
    }
    used[u] = true;

    for (let v = 0; v < n; v++) {
      if (matrix[u][v] < Infinity) {
        dist[v] = Math.min(dist[v], dist[u] + matrix[u][v]);
      }
    }
  }
  return dist;
}

// The search of the path
function findPath() {
  readMatrix();
  let start = labels.indexOf(document.getElementById("start").value.toUpperCase());
  let end = labels.indexOf(document.getElementById("end").value.toUpperCase());

  if (start === -1 || end === -1) {
    document.getElementById("result").innerText = "Неверные вершины!";
    return;
  }

  let dist = dijkstra(start);
  document.getElementById("result").innerText =
    dist[end] === Infinity ? "Нет пути" : "Кратчайший путь: " + dist[end];
}
