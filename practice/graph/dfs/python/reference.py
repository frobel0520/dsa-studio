def build_adjacency_list(
    num_nodes: int,
    edges: list[tuple[int, int]],
    directed: bool = False,
) -> list[list[int]]:
    """依邊列表建立鄰接表，並將每個節點的鄰居依編號由小到大排序。"""
    adj: list[list[int]] = [[] for _ in range(num_nodes)]
    for u, v in edges:
        adj[u].append(v)
        if not directed:
            adj[v].append(u)
    for neighbors in adj:
        neighbors.sort()
    return adj


def dfs_traversal(
    num_nodes: int,
    edges: list[tuple[int, int]],
    start: int,
    directed: bool = False,
) -> list[int]:
    """從 start 出發執行 DFS，鄰居依編號由小到大走訪，回傳走訪順序。"""
    if start < 0 or start >= num_nodes:
        return []

    adj = build_adjacency_list(num_nodes, edges, directed=directed)
    visited: set[int] = set()
    order: list[int] = []

    def dfs(u: int) -> None:
        visited.add(u)
        order.append(u)
        for v in adj[u]:
            if v not in visited:
                dfs(v)

    dfs(start)
    return order
