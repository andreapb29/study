// ===== Trees =====
add('Trees','Easy','Inorder Traversal','gfg,lc','binary-tree-inorder-traversal',
'The recursive version is trivial (left, node, right), so interviewers often ask for the <b>iterative</b> one: go left as far as possible pushing nodes, pop and visit one, then move to its right child. For a BST, inorder gives the values in sorted order.',
R`
def inorder(root):
    res, st, cur = [], [], root
    while cur or st:
        while cur:
            st.append(cur); cur = cur.left
        cur = st.pop()
        res.append(cur.val)
        cur = cur.right
    return res
`,'O(n) time, O(h) space');

add('Trees','Easy','Preorder Traversal','gfg,lc','binary-tree-preorder-traversal',
'Iterative: pop a node, visit it, then push its <b>right</b> child before its left so the left one is processed first.',
R`
def preorder(root):
    if not root: return []
    res, st = [], [root]
    while st:
        n = st.pop(); res.append(n.val)
        if n.right: st.append(n.right)
        if n.left: st.append(n.left)
    return res
`,'O(n) time, O(h) space');

add('Trees','Medium','Binary Tree Level Order Traversal','lc','binary-tree-level-order-traversal',
'BFS with a queue. Process exactly <code>len(q)</code> nodes per round so each level comes out as its own list. Many tree problems are a small variation on this template.',
R`
def level_order(root):
    if not root: return []
    res, q = [], deque([root])
    while q:
        level = []
        for _ in range(len(q)):
            n = q.popleft(); level.append(n.val)
            if n.left: q.append(n.left)
            if n.right: q.append(n.right)
        res.append(level)
    return res
`,'O(n) time, O(w) space (w = max width)');

add('Trees','Medium','Kth Largest Element in BST','gfg,lc','kth-smallest-element-in-a-bst',
'A <b>reverse</b> inorder walk (right, node, left) visits BST values from largest to smallest, so stop at the kth one. For kth <i>smallest</i> (LeetCode 230), use normal inorder.',
R`
def kth_largest_bst(root, k):
    st, cur = [], root
    while cur or st:
        while cur:
            st.append(cur); cur = cur.right
        cur = st.pop()
        k -= 1
        if k == 0: return cur.val
        cur = cur.left
`,'O(h + k) time, O(h) space');

add('Trees','Easy','Left View of Binary Tree','gfg','',
'DFS visiting left before right, tracking depth. The first node you reach at each depth is the one visible from the left. (BFS also works: take the first node of each level.)',
R`
def left_view(root):
    res = []
    def dfs(n, d):
        if not n: return
        if d == len(res): res.append(n.val)
        dfs(n.left, d + 1); dfs(n.right, d + 1)
    dfs(root, 0)
    return res
`,'O(n) time, O(h) space');

add('Trees','Medium','Right View of Binary Tree','gfg,lc','binary-tree-right-side-view',
'Same as the left view, but visit the <b>right</b> child first. Or run BFS and take the last node of each level.',
R`
def right_side_view(root):
    res = []
    def dfs(n, d):
        if not n: return
        if d == len(res): res.append(n.val)
        dfs(n.right, d + 1); dfs(n.left, d + 1)
    dfs(root, 0)
    return res
`,'O(n) time, O(h) space');

add('Trees','Medium','Check for BST (Validate BST)','gfg,lc','validate-binary-search-tree',
'Pass down the allowed range <code>(lo, hi)</code>: going left narrows <code>hi</code> to the node\'s value, going right narrows <code>lo</code>. Common trap: checking only the immediate children isn\'t enough.',
R`
def is_valid_bst(root, lo=float('-inf'), hi=float('inf')):
    if not root: return True
    if not (lo < root.val < hi): return False
    return (is_valid_bst(root.left, lo, root.val) and
            is_valid_bst(root.right, root.val, hi))
`,'O(n) time, O(h) space');

add('Trees','Easy','Diameter of a Binary Tree','gfg,lc','diameter-of-binary-tree',
'For each node, the longest path through it is <code>height(left) + height(right)</code>. Compute heights bottom-up and update a global best as you go. LeetCode counts <b>edges</b>; GfG counts <b>nodes</b>, so add 1 for GfG.',
R`
def diameter_of_binary_tree(root):
    best = 0
    def height(n):
        nonlocal best
        if not n: return 0
        l, r = height(n.left), height(n.right)
        best = max(best, l + r)
        return 1 + max(l, r)
    height(root)
    return best
`,'O(n) time, O(h) space');

add('Trees','Medium','Boundary Traversal of Binary Tree','gfg,lc','boundary-of-binary-tree',
'Collect three parts, counterclockwise: (1) the root, (2) the left boundary top-down, excluding leaves, (3) every leaf from left to right, (4) the right boundary bottom-up, excluding leaves. Leaves appear in exactly one part.',
R`
def boundary_traversal(root):
    if not root: return []
    is_leaf = lambda n: not n.left and not n.right
    res = [] if is_leaf(root) else [root.val]
    n = root.left
    while n:                                   # left boundary
        if not is_leaf(n): res.append(n.val)
        n = n.left if n.left else n.right
    def leaves(n):
        if not n: return
        if is_leaf(n): res.append(n.val); return
        leaves(n.left); leaves(n.right)
    leaves(root)
    right, n = [], root.right
    while n:                                   # right boundary
        if not is_leaf(n): right.append(n.val)
        n = n.right if n.right else n.left
    return res + right[::-1]
`,'O(n) time, O(h) space');

add('Trees','Easy','Height of Binary Tree','gfg,lc','maximum-depth-of-binary-tree',
'Height = 1 + max(height of left, height of right), with an empty tree having height 0. BFS that counts levels also works.',
R`
def max_depth(root):
    if not root: return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))
`,'O(n) time, O(h) space');

add('Trees','Easy','Invert Binary Tree','lc','invert-binary-tree',
'Swap the left and right child of every node, recursively or with BFS.',
R`
def invert_tree(root):
    if root:
        root.left, root.right = invert_tree(root.right), invert_tree(root.left)
    return root
`,'O(n) time, O(h) space');

add('Trees','Easy','Symmetric Tree','lc','symmetric-tree',
'Two subtrees are mirrors if their roots are equal and <code>a.left</code> mirrors <code>b.right</code> and <code>a.right</code> mirrors <code>b.left</code>.',
R`
def is_symmetric(root):
    def mirror(a, b):
        if not a or not b: return a is b
        return a.val == b.val and mirror(a.left, b.right) and mirror(a.right, b.left)
    return mirror(root, root)
`,'O(n) time, O(h) space');

add('Trees','Medium','Lowest Common Ancestor in a Binary Tree','gfg,lc','lowest-common-ancestor-of-a-binary-tree',
'Recurse into both subtrees. If <code>p</code> and <code>q</code> are found on different sides, the current node is the LCA. Otherwise return whichever side found something. If the current node is p or q, return it. For a BST, just walk down from the root using the values.',
R`
def lowest_common_ancestor(root, p, q):
    if not root or root is p or root is q: return root
    l = lowest_common_ancestor(root.left, p, q)
    r = lowest_common_ancestor(root.right, p, q)
    return root if l and r else l or r
`,'O(n) time, O(h) space');

add('Trees','Hard','Binary Tree to DLL','gfg','',
'An inorder walk visits nodes in DLL order. Keep a <code>prev</code> pointer and link <code>prev.right = node</code> and <code>node.left = prev</code>. The first node visited becomes the head.',
R`
def bt_to_dll(root):
    head = prev = None
    def dfs(n):
        nonlocal head, prev
        if not n: return
        dfs(n.left)
        if prev: prev.right, n.left = n, prev
        else: head = n
        prev = n
        dfs(n.right)
    dfs(root)
    return head
`,'O(n) time, O(h) space');

add('Trees','Easy','Root to Leaf Path Sum','gfg,lc','path-sum',
'Subtract each node\'s value from the target on the way down. At a leaf, check whether what\'s left equals the leaf\'s value.',
R`
def has_path_sum(root, target):
    if not root: return False
    if not root.left and not root.right: return root.val == target
    rest = target - root.val
    return has_path_sum(root.left, rest) or has_path_sum(root.right, rest)
`,'O(n) time, O(h) space');

add('Trees','Easy','Reverse Level Order Traversal','gfg,lc','binary-tree-level-order-traversal-ii',
'Do a normal BFS level by level, then reverse the list of levels. (GfG wants a flat list from the bottom level up, left to right within each level.)',
R`
def reverse_level_order(root):
    if not root: return []
    levels, q = [], deque([root])
    while q:
        level = []
        for _ in range(len(q)):
            n = q.popleft(); level.append(n.val)
            if n.left: q.append(n.left)
            if n.right: q.append(n.right)
        levels.append(level)
    return [v for level in reversed(levels) for v in level]
`,'O(n) time, O(n) space');

add('Trees','Medium','Construct Tree from Inorder & Preorder','gfg,lc','construct-binary-tree-from-preorder-and-inorder-traversal',
'The first preorder element is the root. Its position in inorder splits the tree into left and right subtrees. Use a value-to-index map for O(1) lookups and an iterator over preorder that both recursive calls share.',
R`
def build_tree(preorder, inorder):
    idx = {v: i for i, v in enumerate(inorder)}
    it = iter(preorder)
    def build(lo, hi):
        if lo > hi: return None
        v = next(it); node = TreeNode(v); m = idx[v]
        node.left = build(lo, m - 1)
        node.right = build(m + 1, hi)
        return node
    return build(0, len(inorder) - 1)
`,'O(n) time, O(n) space');

add('Trees','Medium','ZigZag Tree Traversal','gfg,lc','binary-tree-zigzag-level-order-traversal',
'Level-order BFS, reversing every other level (or appending to a deque from alternating ends).',
R`
def zigzag_level_order(root):
    if not root: return []
    res, q, ltr = [], deque([root]), True
    while q:
        level = []
        for _ in range(len(q)):
            n = q.popleft(); level.append(n.val)
            if n.left: q.append(n.left)
            if n.right: q.append(n.right)
        res.append(level if ltr else level[::-1])
        ltr = not ltr
    return res
`,'O(n) time, O(n) space');

add('Trees','Hard','Serialize and Deserialize a Binary Tree','gfg,lc','serialize-and-deserialize-binary-tree',
'Preorder DFS with a marker (<code>#</code>) for null children gives a string that rebuilds exactly one tree. To deserialize, read the tokens back in the same preorder.',
R`
class Codec:
    def serialize(self, root):
        out = []
        def dfs(n):
            if not n: out.append('#'); return
            out.append(str(n.val)); dfs(n.left); dfs(n.right)
        dfs(root)
        return ','.join(out)

    def deserialize(self, data):
        it = iter(data.split(','))
        def dfs():
            v = next(it)
            if v == '#': return None
            n = TreeNode(int(v))
            n.left = dfs(); n.right = dfs()
            return n
        return dfs()
`,'O(n) time, O(n) space');

add('Trees','Hard','Binary Tree Maximum Path Sum','lc','binary-tree-maximum-path-sum',
'For each node, compute the best <i>downward</i> gain it can offer its parent: <code>val + max(left, right)</code>, treating negative gains as 0. The best path that <i>bends</i> at this node is <code>val + left + right</code>; update a global max with it.',
R`
def max_path_sum(root):
    best = float('-inf')
    def gain(n):
        nonlocal best
        if not n: return 0
        l, r = max(gain(n.left), 0), max(gain(n.right), 0)
        best = max(best, n.val + l + r)
        return n.val + max(l, r)
    gain(root)
    return best
`,'O(n) time, O(h) space');

add('Trees','Hard','Vertical Order Traversal of a Binary Tree','lc','vertical-order-traversal-of-a-binary-tree',
'Give each node a (column, row) position: the left child is column-1, the right is column+1. Collect <code>(col, row, val)</code> for every node, sort the list, then group by column.',
R`
def vertical_traversal(root):
    nodes = []
    def dfs(n, r, c):
        if not n: return
        nodes.append((c, r, n.val))
        dfs(n.left, r + 1, c - 1); dfs(n.right, r + 1, c + 1)
    dfs(root, 0, 0)
    nodes.sort()
    res, last = [], None
    for c, r, v in nodes:
        if c != last: res.append([]); last = c
        res[-1].append(v)
    return res
`,'O(n log n) time, O(n) space');

add('Trees','Medium','All Nodes Distance K in Binary Tree','lc','all-nodes-distance-k-in-binary-tree',
'Turn the tree into an undirected graph by recording each node\'s parent. Then BFS from <code>target</code> through left, right and parent with a visited set, and collect the nodes at distance k.',
R`
def distance_k(root, target, k):
    parent = {}
    def dfs(n, p):
        if n:
            parent[n] = p; dfs(n.left, n); dfs(n.right, n)
    dfs(root, None)
    q, seen, res = deque([(target, 0)]), {target}, []
    while q:
        n, d = q.popleft()
        if d == k: res.append(n.val); continue
        for nb in (n.left, n.right, parent[n]):
            if nb and nb not in seen:
                seen.add(nb); q.append((nb, d + 1))
    return res
`,'O(n) time, O(n) space');

// ===== Graphs =====
add('Graphs','Easy','BFS of Graph','gfg','',
'Use a queue plus a visited set. Mark a node visited when you <b>enqueue</b> it, not when you dequeue it, so it can\'t be added twice. BFS finds the shortest paths in unweighted graphs.',
R`
def bfs(adj, src=0):
    seen, order, q = {src}, [], deque([src])
    while q:
        u = q.popleft(); order.append(u)
        for v in adj[u]:
            if v not in seen:
                seen.add(v); q.append(v)
    return order
`,'O(V + E) time, O(V) space');

add('Graphs','Easy','DFS of Graph','gfg','',
'Recursive DFS with a visited set. On very deep graphs Python\'s recursion limit can hit, so mention the iterative version with an explicit stack.',
R`
def dfs(adj, src=0):
    seen, order = set(), []
    def go(u):
        seen.add(u); order.append(u)
        for v in adj[u]:
            if v not in seen: go(v)
    go(src)
    return order
`,'O(V + E) time, O(V) space');

add('Graphs','Medium','Number of Islands','gfg,lc','number-of-islands',
'Scan the grid. Each time you find a <code>\'1\'</code>, count a new island and flood-fill it (DFS or BFS) to <code>\'0\'</code> so it isn\'t counted again. Ask whether you\'re allowed to modify the grid; if not, use a visited set. GfG\'s version counts 8 directions; LeetCode\'s counts 4.',
R`
def num_islands(g):
    R, C = len(g), len(g[0]); count = 0
    def sink(r, c):
        if r < 0 or c < 0 or r >= R or c >= C or g[r][c] != '1': return
        g[r][c] = '0'
        sink(r + 1, c); sink(r - 1, c); sink(r, c + 1); sink(r, c - 1)
    for r in range(R):
        for c in range(C):
            if g[r][c] == '1':
                count += 1; sink(r, c)
    return count
`,'O(R·C) time, O(R·C) worst-case stack');

add('Graphs','Medium','Max Area of Island','lc','max-area-of-island',
'Same flood fill as Number of Islands, but the DFS returns the size of the island it filled. Keep the maximum.',
R`
def max_area_of_island(g):
    R, C = len(g), len(g[0])
    def area(r, c):
        if r < 0 or c < 0 or r >= R or c >= C or g[r][c] != 1: return 0
        g[r][c] = 0
        return 1 + area(r + 1, c) + area(r - 1, c) + area(r, c + 1) + area(r, c - 1)
    return max((area(r, c) for r in range(R) for c in range(C)), default=0)
`,'O(R·C) time, O(R·C) stack');

add('Graphs','Medium','Topological Sort (Course Schedule II)','gfg,lc','course-schedule-ii',
'Kahn\'s algorithm: compute in-degrees and start a queue with every node of in-degree 0. Pop a node, append it to the order, and decrement its neighbors\' in-degrees. If fewer than n nodes come out, there\'s a cycle. In Course Schedule, the pair <code>[a, b]</code> means b comes before a.',
R`
def find_order(n, prerequisites):
    adj, indeg = defaultdict(list), [0] * n
    for a, b in prerequisites:          # b -> a
        adj[b].append(a); indeg[a] += 1
    q = deque(i for i in range(n) if indeg[i] == 0); order = []
    while q:
        u = q.popleft(); order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0: q.append(v)
    return order if len(order) == n else []      # [] means a cycle
`,'O(V + E) time, O(V + E) space');

add('Graphs','Medium','Course Schedule (Detect Cycle in a Directed Graph)','gfg,lc','course-schedule',
'DFS with three colors: 0 = unvisited, 1 = on the current path, 2 = done. Reaching a node with color 1 means you followed a back edge, which is a cycle. Kahn\'s algorithm works too: there\'s a cycle if not every node gets output.',
R`
def has_cycle_directed(n, adj):
    state = [0] * n
    def dfs(u):
        state[u] = 1
        for v in adj[u]:
            if state[v] == 1: return True
            if state[v] == 0 and dfs(v): return True
        state[u] = 2
        return False
    return any(state[u] == 0 and dfs(u) for u in range(n))

def can_finish(n, prerequisites):
    adj = [[] for _ in range(n)]
    for a, b in prerequisites: adj[b].append(a)
    return not has_cycle_directed(n, adj)
`,'O(V + E) time, O(V) space');

add('Graphs','Medium','Detect Cycle in an Undirected Graph','gfg,lc','redundant-connection',
'Union-Find: for each edge, if both endpoints already have the same root, this edge closes a cycle. (A DFS that tracks each node\'s parent also works: reaching a visited node that isn\'t your parent means a cycle.)',
R`
def has_cycle_undirected(n, edges):
    parent = list(range(n))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]; x = parent[x]
        return x
    for u, v in edges:
        ru, rv = find(u), find(v)
        if ru == rv: return True
        parent[ru] = rv
    return False
`,'O(E · α(V)) time, O(V) space');

add('Graphs','Medium','Steps by Knight','gfg','',
'BFS from the start square using the 8 knight moves. The BFS level at which you reach the target is the minimum number of moves. Stay inside the 1..n board.',
R`
def min_knight_steps(n, start, target):
    moves = [(1, 2), (2, 1), (-1, 2), (-2, 1), (1, -2), (2, -1), (-1, -2), (-2, -1)]
    start, target = tuple(start), tuple(target)
    q, seen = deque([(start, 0)]), {start}
    while q:
        (r, c), d = q.popleft()
        if (r, c) == target: return d
        for dr, dc in moves:
            nr, nc = r + dr, c + dc
            if 1 <= nr <= n and 1 <= nc <= n and (nr, nc) not in seen:
                seen.add((nr, nc)); q.append(((nr, nc), d + 1))
    return -1
`,'O(n²) time, O(n²) space');

add('Graphs','Hard','Strongly Connected Components (Kosaraju\'s Algorithm)','gfg','',
'(1) DFS the graph and record nodes in order of finish time. (2) Reverse every edge. (3) DFS the reversed graph, starting from nodes in decreasing finish time. Each DFS tree in step 3 is one SCC.',
R`
def kosaraju(n, adj):
    seen, order = [False] * n, []
    def dfs1(u):
        seen[u] = True
        for v in adj[u]:
            if not seen[v]: dfs1(v)
        order.append(u)
    for u in range(n):
        if not seen[u]: dfs1(u)
    radj = [[] for _ in range(n)]
    for u in range(n):
        for v in adj[u]: radj[v].append(u)
    seen, count = [False] * n, 0
    def dfs2(u):
        seen[u] = True
        for v in radj[u]:
            if not seen[v]: dfs2(v)
    for u in reversed(order):
        if not seen[u]:
            dfs2(u); count += 1
    return count
`,'O(V + E) time, O(V + E) space');

add('Graphs','Hard','Alien Dictionary','gfg,lc','alien-dictionary',
'Compare each pair of adjacent words. The first position where they differ gives an edge <code>x → y</code> (x comes before y). Topologically sort the letters. Edge cases: if a word comes before its own prefix (e.g. "abc" before "ab"), the order is invalid; if there\'s a cycle, there is no valid order.',
R`
def alien_order(words):
    adj = {c: set() for w in words for c in w}
    indeg = {c: 0 for c in adj}
    for a, b in zip(words, words[1:]):
        for x, y in zip(a, b):
            if x != y:
                if y not in adj[x]:
                    adj[x].add(y); indeg[y] += 1
                break
        else:
            if len(a) > len(b): return ''
    q = deque(c for c in indeg if indeg[c] == 0); res = []
    while q:
        c = q.popleft(); res.append(c)
        for d in adj[c]:
            indeg[d] -= 1
            if indeg[d] == 0: q.append(d)
    return ''.join(res) if len(res) == len(adj) else ''
`,'O(total chars) time, O(alphabet²) space');

add('Graphs','Medium','Dijkstra Algorithm (Network Delay Time)','gfg,lc','network-delay-time',
'A min-heap of <code>(distance, node)</code>. Pop the closest node. Skip it if it\'s stale (its distance is worse than the best already recorded). Otherwise relax its edges. Only valid for <b>non-negative</b> weights.',
R`
def dijkstra(n, adj, src):            # adj[u] = [(v, w), ...]
    dist = [float('inf')] * n; dist[src] = 0
    h = [(0, src)]
    while h:
        d, u = heapq.heappop(h)
        if d > dist[u]: continue
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(h, (dist[v], v))
    return dist
`,'O((V + E) log V) time, O(V + E) space');

add('Graphs','Hard','Word Ladder','lc','word-ladder',
'BFS over words, where neighbors differ by exactly one letter. Generate them by trying all 26 letters at each position and checking the word set. Remove words (or mark them seen) once enqueued. The BFS level is the length of the transformation.',
R`
def ladder_length(begin, end, word_list):
    words = set(word_list)
    if end not in words: return 0
    q, seen = deque([(begin, 1)]), {begin}
    while q:
        w, d = q.popleft()
        if w == end: return d
        for i in range(len(w)):
            for ch in 'abcdefghijklmnopqrstuvwxyz':
                nw = w[:i] + ch + w[i + 1:]
                if nw in words and nw not in seen:
                    seen.add(nw); q.append((nw, d + 1))
    return 0
`,'O(N · L · 26) time, O(N · L) space');

add('Graphs','Medium','Clone Graph','lc','clone-graph',
'BFS or DFS with a map from original node to its clone. Create a clone the first time you see a node, and always append the <i>clone</i> of each neighbor.',
R`
def clone_graph(node):
    if not node: return None
    copies = {node: Node(node.val)}; q = deque([node])
    while q:
        u = q.popleft()
        for v in u.neighbors:
            if v not in copies:
                copies[v] = Node(v.val); q.append(v)
            copies[u].neighbors.append(copies[v])
    return copies[node]
`,'O(V + E) time, O(V) space');

add('Graphs','Medium','Pacific Atlantic Water Flow','lc','pacific-atlantic-water-flow',
'Search in reverse: start from each ocean\'s border cells and BFS <i>uphill</i> (to neighbors with height ≥ the current cell). The answer is the cells reached from both oceans.',
R`
def pacific_atlantic(h):
    R, C = len(h), len(h[0])
    def bfs(starts):
        seen, q = set(starts), deque(starts)
        while q:
            r, c = q.popleft()
            for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if (0 <= nr < R and 0 <= nc < C and (nr, nc) not in seen
                        and h[nr][nc] >= h[r][c]):
                    seen.add((nr, nc)); q.append((nr, nc))
        return seen
    pac = bfs([(0, c) for c in range(C)] + [(r, 0) for r in range(R)])
    atl = bfs([(R - 1, c) for c in range(C)] + [(r, C - 1) for r in range(R)])
    return [list(p) for p in pac & atl]
`,'O(R·C) time, O(R·C) space');

add('Graphs','Medium','Number of Provinces','lc','number-of-provinces',
'Count connected components in an adjacency matrix: run DFS from every unvisited node. Union-Find works just as well.',
R`
def find_circle_num(M):
    n, seen = len(M), set()
    def dfs(u):
        for v in range(n):
            if M[u][v] and v not in seen:
                seen.add(v); dfs(v)
    count = 0
    for u in range(n):
        if u not in seen:
            seen.add(u); dfs(u); count += 1
    return count
`,'O(n²) time, O(n) space');

add('Graphs','Medium','Surrounded Regions','lc','surrounded-regions',
'Flip the problem around: any \'O\' connected to the border survives. Mark those from the border (with S here), then turn every remaining O into X and every S back into O.',
R`
def solve(board):
    R, C = len(board), len(board[0])
    def mark(r, c):
        if 0 <= r < R and 0 <= c < C and board[r][c] == 'O':
            board[r][c] = 'S'
            mark(r + 1, c); mark(r - 1, c); mark(r, c + 1); mark(r, c - 1)
    for r in range(R): mark(r, 0); mark(r, C - 1)
    for c in range(C): mark(0, c); mark(R - 1, c)
    for r in range(R):
        for c in range(C):
            board[r][c] = 'O' if board[r][c] == 'S' else 'X'
`,'O(R·C) time, O(R·C) stack');

add('Graphs','Medium','Shortest Path in Binary Matrix','lc','shortest-path-in-binary-matrix',
'BFS from (0,0) in <b>8 directions</b> over cells equal to 0. The path length counts cells, so the start is 1. Return -1 if the start or end cell is blocked.',
R`
def shortest_path_binary_matrix(g):
    n = len(g)
    if g[0][0] or g[n - 1][n - 1]: return -1
    q = deque([(0, 0, 1)]); g[0][0] = 1
    while q:
        r, c, d = q.popleft()
        if (r, c) == (n - 1, n - 1): return d
        for dr in (-1, 0, 1):
            for dc in (-1, 0, 1):
                nr, nc = r + dr, c + dc
                if 0 <= nr < n and 0 <= nc < n and g[nr][nc] == 0:
                    g[nr][nc] = 1; q.append((nr, nc, d + 1))
    return -1
`,'O(n²) time, O(n²) space');

add('Graphs','Medium','Cheapest Flights Within K Stops','lc','cheapest-flights-within-k-stops',
'Bellman-Ford limited to <code>k+1</code> rounds, since k stops means at most k+1 edges. Each round relaxes from a <b>copy</b> of the previous distances so a single round can\'t chain several edges together.',
R`
def find_cheapest_price(n, flights, src, dst, k):
    dist = [float('inf')] * n; dist[src] = 0
    for _ in range(k + 1):
        nd = dist[:]
        for u, v, w in flights:
            if dist[u] + w < nd[v]: nd[v] = dist[u] + w
        dist = nd
    return -1 if dist[dst] == float('inf') else dist[dst]
`,'O(k · E) time, O(V) space');

add('Graphs','Hard','Critical Connections in a Network','lc','critical-connections-in-a-network',
'Tarjan\'s bridge-finding algorithm. DFS assigns each node a discovery time and a <code>low</code> value: the earliest discovery time reachable from its subtree using at most one back edge. Edge u-v is a bridge if <code>low[v] &gt; disc[u]</code>. This is a well-known Amazon problem.',
R`
def critical_connections(n, connections):
    adj = [[] for _ in range(n)]
    for u, v in connections: adj[u].append(v); adj[v].append(u)
    disc, low, res, t = [-1] * n, [0] * n, [], [0]
    def dfs(u, parent):
        disc[u] = low[u] = t[0]; t[0] += 1
        for v in adj[u]:
            if v == parent: continue
            if disc[v] == -1:
                dfs(v, u)
                low[u] = min(low[u], low[v])
                if low[v] > disc[u]: res.append([u, v])
            else:
                low[u] = min(low[u], disc[v])
    dfs(0, -1)
    return res
`,'O(V + E) time, O(V + E) space');

add('Graphs','Medium','Accounts Merge','lc','accounts-merge',
'Union-Find over emails: union every email in an account with that account\'s first email. Then group emails by their root and attach the owner\'s name to each group.',
R`
def accounts_merge(accounts):
    parent = {}
    def find(x):
        parent.setdefault(x, x)
        if parent[x] != x: parent[x] = find(parent[x])
        return parent[x]
    owner = {}
    for acc in accounts:
        name, first = acc[0], acc[1]
        for e in acc[1:]:
            owner[e] = name
            parent[find(e)] = find(first)
    groups = defaultdict(list)
    for e in owner: groups[find(e)].append(e)
    return [[owner[root]] + sorted(es) for root, es in groups.items()]
`,'O(N log N) time (sorting), O(N) space');

add('Graphs','Medium','Min Cost to Connect All Points','lc','min-cost-to-connect-all-points',
'Minimum spanning tree with <b>Prim\'s</b> algorithm on a complete graph using Manhattan distances. Grow the tree from node 0 and always add the cheapest edge to a node not in the tree yet. Kruskal with Union-Find also works.',
R`
def min_cost_connect_points(points):
    n, seen, h, total = len(points), set(), [(0, 0)], 0
    while len(seen) < n:
        d, u = heapq.heappop(h)
        if u in seen: continue
        seen.add(u); total += d
        for v in range(n):
            if v not in seen:
                w = abs(points[u][0] - points[v][0]) + abs(points[u][1] - points[v][1])
                heapq.heappush(h, (w, v))
    return total
`,'O(n² log n) time, O(n²) space');

add('Graphs','Medium','Evaluate Division (Currency Conversion)','lc,igo','evaluate-division',
'Build a weighted graph: the rate a→b = r means an edge a→b with weight r and an edge b→a with weight 1/r. To convert src to dst, BFS or DFS from src and multiply the weights along the path. If either currency is unknown or there\'s no path, return -1. IGotAnOffer reports this as a currency-rates question; LeetCode\'s Evaluate Division is the same problem.',
R`
def calc_equation(equations, values, queries):
    g = defaultdict(dict)
    for (a, b), v in zip(equations, values):
        g[a][b] = v
        g[b][a] = 1 / v
    def bfs(src, dst):
        if src not in g or dst not in g: return -1.0
        q, seen = deque([(src, 1.0)]), {src}
        while q:
            u, prod = q.popleft()
            if u == dst: return prod
            for v, w in g[u].items():
                if v not in seen:
                    seen.add(v); q.append((v, prod * w))
        return -1.0
    return [bfs(a, b) for a, b in queries]

# currency version: calc_equation([("USD","EUR"),("EUR","BRL")], [0.9, 6.0], [("USD","BRL")]) -> [5.4]
`,'O(Q · (V + E)) time, O(V + E) space');

add('Graphs','Medium','Graph Valid Tree','lc,igo','graph-valid-tree',
'A graph on n nodes is a tree when it has <b>exactly n-1 edges</b> and <b>no cycle</b>. With n-1 edges and no cycle, it has to be connected. Check the edge count first, then add edges with Union-Find. If an edge joins two nodes that already share a root, it makes a cycle.',
R`
def valid_tree(n, edges):
    if len(edges) != n - 1: return False
    parent = list(range(n))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]; x = parent[x]
        return x
    for u, v in edges:
        ru, rv = find(u), find(v)
        if ru == rv: return False
        parent[ru] = rv
    return True
`,'O(E · α(n)) time, O(n) space');

add('Graphs','Hard','Reconstruct Itinerary','lc,igo','reconstruct-itinerary',
'You need to use every ticket (edge) exactly once, starting at JFK, which makes this an <b>Eulerian path</b>. Use Hierholzer\'s algorithm: keep each airport\'s destinations sorted, walk as far as you can always taking the smallest destination, and add an airport to the route only when it has no tickets left. Reverse the route at the end.',
R`
def find_itinerary(tickets):
    g = defaultdict(list)
    for a, b in sorted(tickets, reverse=True):   # pop() then gives the smallest
        g[a].append(b)
    route, st = [], ['JFK']
    while st:
        while g[st[-1]]:
            st.append(g[st[-1]].pop())
        route.append(st.pop())
    return route[::-1]
`,'O(E log E) time, O(E) space');

// ===== Trie =====
add('Trie','Medium','Trie Insert and Search','gfg,lc','implement-trie-prefix-tree',
'Nested dicts. Each level maps a character to a child node, and an end marker (<code>\'$\'</code>) means "a word ends here". Insert, search and startsWith are all O(L) for a word of length L.',
R`
class Trie:
    def __init__(self): self.root = {}
    def insert(self, w):
        n = self.root
        for c in w: n = n.setdefault(c, {})
        n['$'] = True
    def _walk(self, s):
        n = self.root
        for c in s:
            if c not in n: return None
            n = n[c]
        return n
    def search(self, w):
        n = self._walk(w); return n is not None and '$' in n
    def startsWith(self, p):
        return self._walk(p) is not None
`,'O(L) per op, O(total chars) space');

add('Trie','Medium','Trie Delete','gfg','',
'Recursively walk down to the end of the word and remove its end marker. On the way back up, delete each child node that is now empty and doesn\'t end another word. The return value tells the parent whether it can prune that child.',
R`
def trie_delete(node, w, i=0):
    """Returns True if 'node' became empty and can be removed by its parent."""
    if i == len(w):
        if '$' not in node: return False      # word not present
        del node['$']
        return len(node) == 0
    c = w[i]
    if c not in node: return False
    if trie_delete(node[c], w, i + 1):
        del node[c]
        return len(node) == 0
    return False
`,'O(L) time, O(L) stack');

add('Trie','Easy','Print Unique Rows in a Given Binary Matrix','gfg','',
'Insert each row into a trie of 0/1 branches (or a set of tuples). A row is new if it reaches a node that hasn\'t been marked as the end of a row yet. Print rows in the order they first appear.',
R`
def unique_rows(M):
    seen, res = set(), []
    for row in M:
        t = tuple(row)
        if t not in seen:
            seen.add(t); res.append(row)
    return res
`,'O(R·C) time, O(R·C) space');

add('Trie','Easy','Longest Common Prefix','gfg,lc','longest-common-prefix',
'Horizontal scan: start with the first word as the prefix and shorten it until each word starts with it. Trie version: insert every word, then walk down from the root while the node has exactly one child and isn\'t the end of a word.',
R`
def longest_common_prefix(words):
    if not words: return ''
    prefix = words[0]
    for w in words[1:]:
        while not w.startswith(prefix):
            prefix = prefix[:-1]
    return prefix
`,'O(total chars) time, O(1) extra space');

add('Trie','Medium','Minimum XOR Value Pair','gfg','',
'After sorting, the pair with the minimum XOR is always <b>adjacent</b>. Their common high bits cancel out, and any non-adjacent pair shares no more high bits than one of the adjacent pairs between them. (A bitwise trie also gives O(n · 32).)',
R`
def min_xor_pair(a):
    a = sorted(a)
    return min(a[i] ^ a[i + 1] for i in range(len(a) - 1))
`,'O(n log n) time, O(n) space');

add('Trie','Hard','Palindrome Pairs','gfg,lc','palindrome-pairs',
'Split each word into prefix + suffix at every position. If the prefix is a palindrome and the reverse of the suffix is another word j, then words[j] + word is a palindrome. If the suffix is a palindrome and the reverse of the prefix is a word j, then word + words[j] is. Use a hash map from word to index. Skip the k = 0 split in the first case so pairs aren\'t counted twice.',
R`
def palindrome_pairs(words):
    idx = {w: i for i, w in enumerate(words)}; res = []
    for i, w in enumerate(words):
        for k in range(len(w) + 1):
            pre, suf = w[:k], w[k:]
            if pre == pre[::-1] and k != 0:
                j = idx.get(suf[::-1])
                if j is not None and j != i: res.append([j, i])
            if suf == suf[::-1]:
                j = idx.get(pre[::-1])
                if j is not None and j != i: res.append([i, j])
    return res
`,'O(n · L²) time, O(n · L) space');

add('Trie','Medium','Search Suggestions System','lc','search-suggestions-system',
'Sort the products. For each prefix the user has typed, binary-search the first product ≥ that prefix and take up to 3 of the following products that start with it. A trie that keeps the top 3 words at each node also works. This is a well-known Amazon problem.',
R`
def suggested_products(products, search_word):
    products.sort(); res, prefix = [], ''
    for c in search_word:
        prefix += c
        i = bisect_left(products, prefix)
        res.append([p for p in products[i:i + 3] if p.startswith(prefix)])
    return res
`,'O(n log n + L · log n) time, O(1) extra space');

add('Trie','Medium','Design Add and Search Words Data Structure','lc','design-add-and-search-words-data-structure',
'A trie where search supports the wildcard <code>.</code>: when you hit a dot, try every child recursively.',
R`
class WordDictionary:
    def __init__(self): self.root = {}
    def addWord(self, w):
        n = self.root
        for c in w: n = n.setdefault(c, {})
        n['$'] = True
    def search(self, w):
        def dfs(n, i):
            if i == len(w): return '$' in n
            if w[i] == '.':
                return any(k != '$' and dfs(child, i + 1) for k, child in n.items())
            return w[i] in n and dfs(n[w[i]], i + 1)
        return dfs(self.root, 0)
`,'Add O(L); search O(26^dots · L) worst case');

add('Trie','Hard','Word Search II','lc','word-search-ii',
'Build a trie of all the words, then DFS from every cell, following the trie as you go. Store the full word at its end node so you can collect it directly. To keep it fast, remove a word once found and prune trie nodes that become empty.',
R`
def find_words(board, words):
    root = {}
    for w in words:
        n = root
        for c in w: n = n.setdefault(c, {})
        n['$'] = w
    R, C, res = len(board), len(board[0]), []
    def dfs(r, c, parent):
        ch = board[r][c]; node = parent[ch]
        if '$' in node: res.append(node.pop('$'))
        board[r][c] = '#'
        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= nr < R and 0 <= nc < C and board[nr][nc] in node:
                dfs(nr, nc, node)
        board[r][c] = ch
        if not node: parent.pop(ch)           # prune
    for r in range(R):
        for c in range(C):
            if board[r][c] in root: dfs(r, c, root)
    return res
`,'O(R·C · 4 · 3^(L-1)) worst case, O(total chars) space');

// ===== Heap & Hash =====
add('Heap & Hash','Easy','Minimum Cost of Ropes','gfg,lc','minimum-cost-to-connect-sticks',
'Greedy with a min-heap: always join the two shortest ropes. A rope\'s length gets added to the cost every time it\'s part of a join, so short ropes should be joined first (the same idea as Huffman coding). GfG lists this twice: "Connect n ropes with minimum cost" and "Minimum Cost of ropes".',
R`
def min_cost_ropes(ropes):
    heapq.heapify(ropes); cost = 0
    while len(ropes) > 1:
        s = heapq.heappop(ropes) + heapq.heappop(ropes)
        cost += s
        heapq.heappush(ropes, s)
    return cost
`,'O(n log n) time, O(n) space');

add('Heap & Hash','Medium','Top K Frequent Elements','lc','top-k-frequent-elements',
'Count frequencies, then use bucket sort by frequency: bucket[f] holds the values that appear f times. Walk the buckets from the highest frequency down until you have k values. A heap gives O(n log k).',
R`
def top_k_frequent(a, k):
    buckets = [[] for _ in range(len(a) + 1)]
    for x, c in Counter(a).items(): buckets[c].append(x)
    res = []
    for c in range(len(buckets) - 1, 0, -1):
        for x in buckets[c]:
            res.append(x)
            if len(res) == k: return res
    return res
`,'O(n) time, O(n) space');

add('Heap & Hash','Medium','Top K Frequent Words','lc','top-k-frequent-words',
'Same as above, but ties are broken alphabetically. Sort with the key <code>(-count, word)</code>, or use <code>heapq.nsmallest</code> with that key to get O(n log k).',
R`
def top_k_frequent_words(words, k):
    cnt = Counter(words)
    return heapq.nsmallest(k, cnt, key=lambda w: (-cnt[w], w))
`,'O(n log k) time, O(n) space');

add('Heap & Hash','Medium','Kth Element in Matrix (Kth Smallest in Sorted Matrix)','gfg,lc','kth-smallest-element-in-a-sorted-matrix',
'Push the first element of each row into a min-heap. Pop k-1 times, each time pushing the next element from the same row. The top of the heap is then the answer. (Binary search on the value range also works, in O(n log range).)',
R`
def kth_smallest(m, k):
    n = len(m)
    h = [(m[i][0], i, 0) for i in range(min(n, k))]
    heapq.heapify(h)
    for _ in range(k - 1):
        v, i, j = heapq.heappop(h)
        if j + 1 < len(m[0]): heapq.heappush(h, (m[i][j + 1], i, j + 1))
    return h[0][0]
`,'O(k log n) time, O(n) space');

add('Heap & Hash','Hard','Find Median in a Stream','gfg,lc','find-median-from-data-stream',
'Two heaps: a <b>max-heap</b> (stored negated) for the lower half and a min-heap for the upper half. Keep them balanced so the lower half has the same size or one more. The median is the top of the lower heap, or the average of both tops.',
R`
class MedianFinder:
    def __init__(self): self.lo, self.hi = [], []    # lo is a max-heap (negated)
    def addNum(self, x):
        heapq.heappush(self.lo, -x)
        heapq.heappush(self.hi, -heapq.heappop(self.lo))
        if len(self.hi) > len(self.lo):
            heapq.heappush(self.lo, -heapq.heappop(self.hi))
    def findMedian(self):
        if len(self.lo) > len(self.hi): return -self.lo[0]
        return (-self.lo[0] + self.hi[0]) / 2
`,'add O(log n), median O(1)');

add('Heap & Hash','Easy','Kth Largest Element in a Stream','gfg,lc','kth-largest-element-in-a-stream',
'Keep a min-heap holding the k largest values seen so far. Its top is the kth largest. On each add, push the new value and pop if the heap has grown past k.',
R`
class KthLargest:
    def __init__(self, k, nums):
        self.k, self.h = k, []
        for x in nums: self.add(x)
    def add(self, x):
        heapq.heappush(self.h, x)
        if len(self.h) > self.k: heapq.heappop(self.h)
        return self.h[0]
`,'O(log k) per add, O(k) space');

add('Heap & Hash','Medium','Rearrange Characters (Reorganize String)','gfg,lc','reorganize-string',
'Greedy with a max-heap of character counts. Always place the most frequent character, but hold it back for one turn (in <code>prev</code>) so the same character is never placed twice in a row. It\'s impossible if any count is greater than <code>(n+1)//2</code>.',
R`
def reorganize_string(s):
    h = [(-c, ch) for ch, c in Counter(s).items()]; heapq.heapify(h)
    res, prev = [], None
    while h:
        c, ch = heapq.heappop(h); res.append(ch)
        if prev: heapq.heappush(h, prev)
        prev = (c + 1, ch) if c + 1 < 0 else None
    return ''.join(res) if len(res) == len(s) else ''
`,'O(n log A) time, O(A) space (A = alphabet)');

add('Heap & Hash','Medium','Nearly Sorted (k-sorted) Array','gfg','',
'Each element is at most k positions from where it belongs, so the smallest remaining element is always among the next k+1. Slide a min-heap of size k+1 across the array.',
R`
def sort_k_sorted(a, k):
    h, res = a[:k + 1], []
    heapq.heapify(h)
    for x in a[k + 1:]:
        res.append(heapq.heappushpop(h, x))
    while h: res.append(heapq.heappop(h))
    return res
`,'O(n log k) time, O(k) space');

add('Heap & Hash','Medium','Nuts and Bolts Problem','gfg','',
'You may only compare a nut with a bolt, never nut with nut or bolt with bolt. Use a quicksort-style approach: partition the nuts around a bolt, which also finds that bolt\'s matching nut; partition the bolts around that nut; then recurse on both sides. (The GfG version also gives a fixed order you can simply sort by.)',
R`
def match_nuts_bolts(nuts, bolts, lo=0, hi=None):
    if hi is None: hi = len(nuts) - 1
    if lo >= hi: return
    def partition(arr, pivot):
        i = j = lo
        while j < hi:
            if arr[j] < pivot:
                arr[i], arr[j] = arr[j], arr[i]; i += 1; j += 1
            elif arr[j] == pivot:
                arr[j], arr[hi] = arr[hi], arr[j]    # park the match at the end
            else:
                j += 1
        arr[i], arr[hi] = arr[hi], arr[i]
        return i
    p = partition(nuts, bolts[hi])
    partition(bolts, nuts[p])
    match_nuts_bolts(nuts, bolts, lo, p - 1)
    match_nuts_bolts(nuts, bolts, p + 1, hi)
`,'O(n log n) average time, O(log n) stack');

add('Heap & Hash','Easy','Check if Two Strings are k-Anagrams','gfg','',
'With equal lengths, the number of changes needed is the total surplus of characters in a over b: <code>sum(max(0, ca[c] - cb[c]))</code>. They\'re k-anagrams if that number is ≤ k.',
R`
def are_k_anagrams(a, b, k):
    if len(a) != len(b): return False
    ca, cb = Counter(a), Counter(b)
    return sum(max(0, ca[c] - cb[c]) for c in ca) <= k
`,'O(n) time, O(alphabet) space');

add('Heap & Hash','Medium','Sort an Array According to the Other (Relative Sort)','gfg,lc','relative-sort-array',
'Count the values in a1. Output each value of a2 in a2\'s order, as many times as it appears in a1. Then output whatever is left in sorted order.',
R`
def relative_sort(a1, a2):
    cnt, res = Counter(a1), []
    for x in a2:
        res += [x] * cnt.pop(x, 0)
    for x in sorted(cnt):
        res += [x] * cnt[x]
    return res
`,'O(n log n) time, O(n) space');

add('Heap & Hash','Medium','Swapping Pairs Make Sum Equal','gfg','',
'Swapping x from a with y from b changes the difference in sums by 2(x - y). So you need <code>x - y = (sumA - sumB) / 2</code>. That diff must be even, then check each x for a matching y in a set.',
R`
def can_swap_to_equal(a, b):
    diff = sum(a) - sum(b)
    if diff % 2: return False
    target, sb = diff // 2, set(b)
    return any(x - target in sb for x in a)
`,'O(n + m) time, O(m) space');

add('Heap & Hash','Medium','Smallest Distinct Window','gfg','',
'Find the shortest substring that contains every distinct character of s. It\'s a sliding window where the "need" is the number of distinct characters: grow until the window has all of them, then shrink as much as you can.',
R`
def smallest_distinct_window(s):
    need = len(set(s)); cnt = Counter(); l = 0; best = len(s)
    for r, c in enumerate(s):
        cnt[c] += 1
        while len(cnt) == need:
            best = min(best, r - l + 1)
            cnt[s[l]] -= 1
            if cnt[s[l]] == 0: del cnt[s[l]]
            l += 1
    return best
`,'O(n) time, O(alphabet) space');

add('Heap & Hash','Easy','Find First Repeated Character','gfg','',
'Scan left to right with a set. The first character that\'s already in the set is the first one whose repeat appears earliest. Clarify which definition they mean: some versions instead want the repeated character whose <i>first</i> occurrence is leftmost, which needs counts first.',
R`
def first_repeated_char(s):
    seen = set()
    for c in s:
        if c in seen: return c
        seen.add(c)
    return '-1'
`,'O(n) time, O(alphabet) space');
