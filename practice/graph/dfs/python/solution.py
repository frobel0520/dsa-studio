def build_adjacency_list(
    num_nodes: int,
    edges: list[tuple[int, int]],
    directed: bool = False,
) -> list[list[int]]:
    """依邊列表建立鄰接表，並將每個節點的鄰居依編號由小到大排序。"""
    raise NotImplementedError("請在此手寫建圖（鄰接表）")


def dfs_traversal(
    num_nodes: int,
    edges: list[tuple[int, int]],
    start: int,
    directed: bool = False,
) -> list[int]:
    """從 start 出發執行 DFS，鄰居依編號由小到大走訪，回傳走訪順序。"""
    raise NotImplementedError("請在此手寫 Graph DFS")
