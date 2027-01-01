// ===== Bit Manipulation =====
add('Bit Manipulation','Easy','Find the Missing Number','gfg,lc','missing-number',
'XOR every index 0..n together with every value. Matching pairs cancel out, leaving only the missing number. The sum formula <code>n(n+1)/2 - sum</code> also works, and Python integers can\'t overflow.',
R`
def missing_number(a):
    x = len(a)
    for i, v in enumerate(a):
        x ^= i ^ v
    return x
`,'O(n) time, O(1) space');

add('Bit Manipulation','Easy','Power of 2','gfg,lc','power-of-two',
'A power of two has exactly one set bit, and <code>n &amp; (n-1)</code> clears the lowest set bit. So n is a power of two if n &gt; 0 and <code>n &amp; (n-1) == 0</code>.',
R`
def is_power_of_two(n):
    return n > 0 and n & (n - 1) == 0
`,'O(1) time, O(1) space');

add('Bit Manipulation','Easy','Reverse Bits','gfg,lc','reverse-bits',
'Run 32 iterations: shift the result left and OR in the lowest bit of n, then shift n right.',
R`
def reverse_bits(n):
    res = 0
    for _ in range(32):
        res = (res << 1) | (n & 1)
        n >>= 1
    return res
`,'O(32) time, O(1) space');

add('Bit Manipulation','Easy','Number of 1 Bits','gfg,lc','number-of-1-bits',
'Brian Kernighan\'s trick: <code>n &amp;= n - 1</code> clears one set bit per iteration, so the loop runs once per set bit.',
R`
def hamming_weight(n):
    count = 0
    while n:
        n &= n - 1; count += 1
    return count
`,'O(set bits) time, O(1) space');

add('Bit Manipulation','Easy','Single Number','lc','single-number',
'<code>x ^ x = 0</code> and <code>x ^ 0 = x</code>. XOR everything together; the pairs cancel and only the single number is left.',
R`
def single_number(a):
    res = 0
    for x in a: res ^= x
    return res
`,'O(n) time, O(1) space');

add('Bit Manipulation','Easy','Check Set Bits (all bits set?)','gfg','',
'If every bit of n is set (n = 2^k − 1), then n + 1 is a power of two, so <code>n &amp; (n+1) == 0</code>.',
R`
def all_bits_set(n):
    return n > 0 and n & (n + 1) == 0
`,'O(1) time, O(1) space');

add('Bit Manipulation','Medium','Longest Consecutive 1\'s','gfg','',
'<code>n &amp;= n &lt;&lt; 1</code> shortens every run of 1s by one bit. Count how many steps it takes for n to reach 0; that\'s the length of the longest run.',
R`
def max_consecutive_ones(n):
    count = 0
    while n:
        n &= n << 1; count += 1
    return count
`,'O(longest run) time, O(1) space');

add('Bit Manipulation','Medium','Minimum X (xor) A','gfg','',
'Find X with the same number of set bits as B that minimizes X ^ A. Greedy: first spend X\'s set bits on A\'s set bits from the highest down, since matching a 1 cancels it. Put any leftover bits in the lowest positions that are still 0.',
R`
def min_xor_value(a, b):
    k, x = bin(b).count('1'), 0
    for bit in range(31, -1, -1):          # cancel A's high bits first
        if k and (a >> bit) & 1:
            x |= 1 << bit; k -= 1
    for bit in range(32):                   # leftovers go to the lowest free bits
        if k and not (x >> bit) & 1:
            x |= 1 << bit; k -= 1
    return x
`,'O(32) time, O(1) space');

add('Bit Manipulation','Hard','Maximum Subset XOR','gfg','',
'Build a <b>linear XOR basis</b> (Gaussian elimination over GF(2)). Insert each number, reducing it by the basis vectors from the high bits down. Then build the answer greedily: XOR in a basis vector whenever it makes the result bigger.',
R`
def max_subset_xor(a):
    basis = [0] * 32
    for x in a:
        for b in range(31, -1, -1):
            if not (x >> b) & 1: continue
            if not basis[b]:
                basis[b] = x; break
            x ^= basis[b]
    res = 0
    for b in range(31, -1, -1):
        res = max(res, res ^ basis[b])
    return res
`,'O(n · 32) time, O(32) space');

// ===== Backtracking =====
add('Backtracking','Medium','Permutations of a Given String','gfg,lc','permutations-ii',
'Backtracking with a <code>used[]</code> array. To skip <b>duplicate</b> permutations, sort the characters first, and skip <code>chars[i]</code> if it equals <code>chars[i-1]</code> and the previous one isn\'t currently used. (GfG lists this twice, under Strings and under Recursion.)',
R`
def permutations(s):
    res, chars, used = [], sorted(s), [False] * len(s)
    def bt(path):
        if len(path) == len(chars):
            res.append(''.join(path)); return
        for i, c in enumerate(chars):
            if used[i] or (i and chars[i] == chars[i - 1] and not used[i - 1]): continue
            used[i] = True; path.append(c)
            bt(path)
            path.pop(); used[i] = False
    bt([])
    return res
`,'O(n · n!) time, O(n) recursion depth');

add('Backtracking','Medium','Subsets','lc','subsets',
'At each index, choose to include or exclude the element. You can also build it iteratively: for each new element, add it to every subset you already have.',
R`
def subsets(a):
    res = [[]]
    for x in a:
        res += [s + [x] for s in res]
    return res
`,'O(n · 2ⁿ) time and space');

add('Backtracking','Medium','Combination Sum','gfg,lc','combination-sum',
'Backtrack with a <code>start</code> index so each combination is generated in non-decreasing order, which prevents duplicates. Recurse with the <b>same</b> index i because a number can be reused. Prune when it would overshoot the target.',
R`
def combination_sum(cands, target):
    res = []
    def bt(start, remain, path):
        if remain == 0:
            res.append(path[:]); return
        for i in range(start, len(cands)):
            if cands[i] <= remain:
                path.append(cands[i])
                bt(i, remain - cands[i], path)
                path.pop()
    bt(0, target, [])
    return res
`,'O(N^(T/min)) worst case, O(T/min) depth');

add('Backtracking','Medium','Generate Parentheses','lc','generate-parentheses',
'Backtracking with two counters: add <code>(</code> if fewer than n have been opened, and add <code>)</code> if there are more opens than closes. Every string this produces is valid.',
R`
def generate_parenthesis(n):
    res = []
    def bt(s, opened, closed):
        if len(s) == 2 * n:
            res.append(s); return
        if opened < n: bt(s + '(', opened + 1, closed)
        if closed < opened: bt(s + ')', opened, closed + 1)
    bt('', 0, 0)
    return res
`,'O(4ⁿ / √n) time (Catalan number)');

add('Backtracking','Medium','Letter Combinations of a Phone Number','lc','letter-combinations-of-a-phone-number',
'Take the Cartesian product of each digit\'s letters, building it level by level or with backtracking.',
R`
def letter_combinations(digits):
    if not digits: return []
    pad = {'2': 'abc', '3': 'def', '4': 'ghi', '5': 'jkl',
           '6': 'mno', '7': 'pqrs', '8': 'tuv', '9': 'wxyz'}
    res = ['']
    for d in digits:
        res = [p + c for p in res for c in pad[d]]
    return res
`,'O(4ⁿ · n) time');

add('Backtracking','Medium','Rat in a Maze Problem','gfg','',
'DFS from (0,0) to (n-1,n-1) through open cells (1). Mark the current cell as visited by setting it to 0 and restore it on the way back. Try moves in D, L, R, U order so the paths come out sorted.',
R`
def find_paths(m):
    n, res = len(m), []
    if m[0][0] == 0 or m[n - 1][n - 1] == 0: return res
    moves = [('D', 1, 0), ('L', 0, -1), ('R', 0, 1), ('U', -1, 0)]
    def bt(r, c, path):
        if (r, c) == (n - 1, n - 1):
            res.append(path); return
        m[r][c] = 0
        for ch, dr, dc in moves:
            nr, nc = r + dr, c + dc
            if 0 <= nr < n and 0 <= nc < n and m[nr][nc] == 1:
                bt(nr, nc, path + ch)
        m[r][c] = 1
    bt(0, 0, '')
    return res
`,'O(4^(n²)) worst case, O(n²) depth');

add('Backtracking','Medium','Josephus Problem','gfg,lc','find-the-winner-of-the-circular-game',
'Recurrence: <code>J(1) = 0</code> and <code>J(n) = (J(n-1) + k) % n</code>, using 0-based positions. After one person is removed, the remaining circle is the same problem with every position shifted by k. Add 1 for a 1-based answer.',
R`
def josephus(n, k):
    pos = 0
    for size in range(2, n + 1):
        pos = (pos + k) % size
    return pos + 1
`,'O(n) time, O(1) space');

add('Backtracking','Hard','N-Queen Problem','gfg,lc','n-queens',
'Place one queen per row. Track used columns and both diagonals in sets: <code>r - c</code> for one direction and <code>r + c</code> for the other. That makes each safety check O(1). Undo the move on the way back.',
R`
def solve_n_queens(n):
    res, cols, d1, d2 = [], set(), set(), set()
    board = [['.'] * n for _ in range(n)]
    def bt(r):
        if r == n:
            res.append([''.join(row) for row in board]); return
        for c in range(n):
            if c in cols or r - c in d1 or r + c in d2: continue
            cols.add(c); d1.add(r - c); d2.add(r + c); board[r][c] = 'Q'
            bt(r + 1)
            cols.remove(c); d1.remove(r - c); d2.remove(r + c); board[r][c] = '.'
    bt(0)
    return res
`,'O(n!) time, O(n²) space');

add('Backtracking','Easy','Shuffle Integers','gfg,lc','shuffle-the-array',
'Turn <code>[a1..an, b1..bn]</code> into <code>[a1, b1, a2, b2, …]</code>. The simple way is zip. For an O(1)-space follow-up when values are bounded, encode two values in each slot (for example <code>a[i] += (a[j] % M) * M</code>) and decode at the end.',
R`
def shuffle(a):
    n = len(a) // 2
    return [x for pair in zip(a[:n], a[n:]) for x in pair]
`,'O(n) time, O(n) space');

add('Backtracking','Hard','Hamiltonian Path','gfg','',
'Is there a path that visits every vertex exactly once? Bitmask DP: <code>dp[mask][v]</code> is true if some path visits exactly the vertices in <code>mask</code> and ends at v. Extend each path along an edge to an unvisited vertex. Fine for n up to about 15–20.',
R`
def has_hamiltonian_path(n, edges):          # vertices 1..n
    adj = [[False] * n for _ in range(n)]
    for u, v in edges:
        adj[u - 1][v - 1] = adj[v - 1][u - 1] = True
    dp = [[False] * n for _ in range(1 << n)]
    for i in range(n): dp[1 << i][i] = True
    for mask in range(1 << n):
        for u in range(n):
            if not dp[mask][u]: continue
            for v in range(n):
                if adj[u][v] and not (mask >> v) & 1:
                    dp[mask | (1 << v)][v] = True
    return any(dp[(1 << n) - 1])
`,'O(2ⁿ · n²) time, O(2ⁿ · n) space');

add('Backtracking','Medium','Find the String in Grid','gfg','',
'From every cell, try all <b>8 straight-line directions</b>. In this GfG version the word can\'t turn. Report the start cells where the word matches. LeetCode\'s Word Search, which allows turns, is the next problem.',
R`
def search_word_in_grid(grid, word):
    R, C, res = len(grid), len(grid[0]), []
    dirs = [(-1, -1), (-1, 0), (-1, 1), (0, -1), (0, 1), (1, -1), (1, 0), (1, 1)]
    for r in range(R):
        for c in range(C):
            for dr, dc in dirs:
                k, nr, nc = 0, r, c
                while (k < len(word) and 0 <= nr < R and 0 <= nc < C
                       and grid[nr][nc] == word[k]):
                    k += 1; nr += dr; nc += dc
                if k == len(word):
                    res.append([r, c]); break
    return res
`,'O(R·C·8·L) time, O(1) extra space');

add('Backtracking','Medium','Word Search','lc','word-search',
'DFS from each cell that matches the first letter, moving 4-directionally. Mark the cell as visited while it\'s on the path (overwrite it with #) and restore it when you backtrack.',
R`
def exist(board, word):
    R, C = len(board), len(board[0])
    def dfs(r, c, i):
        if i == len(word): return True
        if r < 0 or c < 0 or r >= R or c >= C or board[r][c] != word[i]: return False
        tmp, board[r][c] = board[r][c], '#'
        found = (dfs(r + 1, c, i + 1) or dfs(r - 1, c, i + 1) or
                 dfs(r, c + 1, i + 1) or dfs(r, c - 1, i + 1))
        board[r][c] = tmp
        return found
    return any(dfs(r, c, 0) for r in range(R) for c in range(C))
`,'O(R·C·3^L) time, O(L) depth');

add('Backtracking','Easy','Pascal Triangle','gfg,lc','pascals-triangle',
'Each row starts and ends with 1, and every value in between is the sum of the two values above it.',
R`
def generate_pascal(n):
    rows = [[1]]
    for _ in range(n - 1):
        prev = rows[-1]
        rows.append([1] + [prev[i] + prev[i + 1] for i in range(len(prev) - 1)] + [1])
    return rows
`,'O(n²) time and space');

add('Backtracking','Hard','Solve the Sudoku','gfg,lc','sudoku-solver',
'Collect the empty cells. Keep sets of the digits used in each row, column and 3×3 box (box index = <code>r//3*3 + c//3</code>). Backtrack through the empty cells, trying every digit that\'s still allowed.',
R`
def solve_sudoku(b):
    rows = [set() for _ in range(9)]; cols = [set() for _ in range(9)]
    boxes = [set() for _ in range(9)]; empty = []
    for r in range(9):
        for c in range(9):
            if b[r][c] == '.': empty.append((r, c))
            else:
                d = b[r][c]
                rows[r].add(d); cols[c].add(d); boxes[r // 3 * 3 + c // 3].add(d)
    def bt(i):
        if i == len(empty): return True
        r, c = empty[i]; k = r // 3 * 3 + c // 3
        for d in '123456789':
            if d in rows[r] or d in cols[c] or d in boxes[k]: continue
            b[r][c] = d; rows[r].add(d); cols[c].add(d); boxes[k].add(d)
            if bt(i + 1): return True
            b[r][c] = '.'; rows[r].remove(d); cols[c].remove(d); boxes[k].remove(d)
        return False
    bt(0)
`,'O(9^empty) worst case, O(81) space');

add('Backtracking','Hard','Largest Number in K Swaps','gfg','',
'Backtracking with greedy pruning. At position i, find the largest digit to its right. If <code>digits[i]</code> is already that digit, move on without spending a swap. Otherwise try swapping in <b>each</b> copy of that largest digit, since which copy you take matters, and recurse with k-1. Track the best string seen.',
R`
def largest_with_k_swaps(s, k):
    digits, best = list(s), [s]
    def bt(i, k):
        if k == 0 or i == len(digits): return
        mx = max(digits[i:])
        if digits[i] == mx:
            bt(i + 1, k); return
        for j in range(i + 1, len(digits)):
            if digits[j] == mx:
                digits[i], digits[j] = digits[j], digits[i]
                cur = ''.join(digits)
                if cur > best[0]: best[0] = cur
                bt(i + 1, k - 1)
                digits[i], digits[j] = digits[j], digits[i]
    bt(0, k)
    return best[0]
`,'O(n^k) worst case, O(n) space');

// ===== Dynamic Programming =====
add('Dynamic Programming','Easy','Climbing Stairs','lc','climbing-stairs',
'<code>ways(n) = ways(n-1) + ways(n-2)</code>, the Fibonacci recurrence. You only need the last two values. Start with this to warm up for DP.',
R`
def climb_stairs(n):
    a, b = 1, 1
    for _ in range(n): a, b = b, a + b
    return a
`,'O(n) time, O(1) space');

add('Dynamic Programming','Medium','0-1 Knapsack Problem','gfg','',
'<code>dp[c]</code> is the best value achievable with capacity c. For each item, loop c <b>downwards</b> so the item is used at most once: <code>dp[c] = max(dp[c], dp[c-w] + v)</code>. Looping upwards gives the unbounded knapsack instead.',
R`
def knapsack(W, wt, val):
    dp = [0] * (W + 1)
    for w, v in zip(wt, val):
        for c in range(W, w - 1, -1):
            dp[c] = max(dp[c], dp[c - w] + v)
    return dp[W]
`,'O(n · W) time, O(W) space');

add('Dynamic Programming','Medium','Partition Equal Subset Sum','gfg,lc','partition-equal-subset-sum',
'This is a subset-sum problem with target = total/2 (odd total means no). <code>dp[s]</code> is true if some subset sums to s. Loop s downwards so each number is used once. (The GfG sheet lists this twice.)',
R`
def can_partition(a):
    total = sum(a)
    if total % 2: return False
    target = total // 2
    dp = [True] + [False] * target
    for x in a:
        for s in range(target, x - 1, -1):
            dp[s] = dp[s] or dp[s - x]
    return dp[target]
`,'O(n · sum) time, O(sum) space');

add('Dynamic Programming','Medium','Coin Change (Number of Ways)','gfg,lc','coin-change-ii',
'<code>dp[a]</code> is the number of ways to make amount a. Put the coins in the <b>outer</b> loop so you count combinations, not orderings: <code>dp[a] += dp[a - coin]</code>.',
R`
def change(amount, coins):
    dp = [1] + [0] * amount
    for c in coins:
        for a in range(c, amount + 1):
            dp[a] += dp[a - c]
    return dp[amount]
`,'O(n · amount) time, O(amount) space');

add('Dynamic Programming','Medium','Number of Coins (Coin Change)','gfg,lc','coin-change',
'Minimum number of coins: <code>dp[a] = 1 + min(dp[a - c])</code> over every coin c ≤ a. Infinity marks amounts you can\'t make. Greedy fails for some coin sets, such as [1, 3, 4] with amount 6.',
R`
def coin_change(coins, amount):
    dp = [0] + [float('inf')] * amount
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a: dp[a] = min(dp[a], dp[a - c] + 1)
    return -1 if dp[amount] == float('inf') else dp[amount]
`,'O(n · amount) time, O(amount) space');

add('Dynamic Programming','Medium','Longest Common Subsequence','gfg,lc','longest-common-subsequence',
'<code>dp[i][j]</code> is the LCS of a[:i] and b[:j]. If the last characters match, it\'s <code>dp[i-1][j-1] + 1</code>; otherwise <code>max(dp[i-1][j], dp[i][j-1])</code>. Edit Distance, Longest Palindromic Subsequence and other string DPs follow this same template.',
R`
def longest_common_subsequence(a, b):
    dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            if a[i - 1] == b[j - 1]: dp[i][j] = dp[i - 1][j - 1] + 1
            else: dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[-1][-1]
`,'O(m·n) time, O(m·n) space (O(n) with rolling rows)');

add('Dynamic Programming','Easy','Best Time to Buy and Sell Stock','lc','best-time-to-buy-and-sell-stock',
'One transaction: track the lowest price so far, and the best profit from selling today.',
R`
def max_profit(prices):
    low, best = float('inf'), 0
    for p in prices:
        low = min(low, p)
        best = max(best, p - low)
    return best
`,'O(n) time, O(1) space');

add('Dynamic Programming','Medium','Stock Buy and Sell (multiple transactions)','gfg,lc','best-time-to-buy-and-sell-stock-ii',
'With unlimited transactions, take every upward move: add <code>max(0, p[i] - p[i-1])</code> for each day. GfG asks for the actual buy/sell days, which are the valley-to-peak runs.',
R`
def max_profit_multi(prices):
    return sum(max(0, prices[i] - prices[i - 1]) for i in range(1, len(prices)))
`,'O(n) time, O(1) space');

add('Dynamic Programming','Medium','Interleaved Strings','gfg,lc','interleaving-string',
'<code>dp[i][j]</code> is true if s1[:i] and s2[:j] can interleave to form s3[:i+j]. The next character of s3 comes from either s1 or s2.',
R`
def is_interleave(s1, s2, s3):
    if len(s1) + len(s2) != len(s3): return False
    dp = [[False] * (len(s2) + 1) for _ in range(len(s1) + 1)]
    dp[0][0] = True
    for i in range(len(s1) + 1):
        for j in range(len(s2) + 1):
            if i and s1[i - 1] == s3[i + j - 1] and dp[i - 1][j]: dp[i][j] = True
            if j and s2[j - 1] == s3[i + j - 1] and dp[i][j - 1]: dp[i][j] = True
    return dp[-1][-1]
`,'O(m·n) time, O(m·n) space');

add('Dynamic Programming','Hard','Edit Distance','gfg,lc','edit-distance',
'<code>dp[i][j]</code> is the minimum number of operations to turn a[:i] into b[:j]. If the characters match, it\'s dp[i-1][j-1]. Otherwise it\'s 1 + the minimum of delete (dp[i-1][j]), insert (dp[i][j-1]) and replace (dp[i-1][j-1]).',
R`
def min_distance(a, b):
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1): dp[i][0] = i
    for j in range(n + 1): dp[0][j] = j
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]: dp[i][j] = dp[i - 1][j - 1]
            else: dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
    return dp[m][n]
`,'O(m·n) time, O(m·n) space');

add('Dynamic Programming','Medium','Stickler Thief (House Robber)','gfg,lc','house-robber',
'<code>best(i) = max(best(i-1), best(i-2) + a[i])</code>: either skip this house or rob it and skip the one before. Only two variables are needed.',
R`
def rob(a):
    prev = cur = 0
    for x in a:
        prev, cur = cur, max(cur, prev + x)
    return cur
`,'O(n) time, O(1) space');

add('Dynamic Programming','Medium','Longest Common Substring','gfg','',
'Like LCS, but the match must be <b>contiguous</b>. <code>dp[i][j] = dp[i-1][j-1] + 1</code> when the characters match, otherwise <b>0</b>. The answer is the largest value anywhere in the table.',
R`
def longest_common_substring(a, b):
    best = 0
    dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
                best = max(best, dp[i][j])
    return best
`,'O(m·n) time, O(m·n) space');

add('Dynamic Programming','Hard','Egg Dropping Puzzle','gfg,lc','super-egg-drop',
'Flip the question: with m moves and e eggs, how many floors can you check? <code>f(m, e) = f(m-1, e-1) + f(m-1, e) + 1</code> (the egg breaks, the egg survives, plus the floor you dropped from). Increase m until f(m, k) ≥ n. The classic O(k·n²) DP is also fine to explain.',
R`
def super_egg_drop(k, n):
    dp = [0] * (k + 1)      # dp[e] = max floors checkable with e eggs and m moves
    m = 0
    while dp[k] < n:
        m += 1
        for e in range(k, 0, -1):
            dp[e] = dp[e] + dp[e - 1] + 1
    return m
`,'O(k · log n) time, O(k) space');

add('Dynamic Programming','Medium','Word Break','gfg,lc','word-break',
'<code>dp[i]</code> is true if s[:i] can be split into dictionary words: some j has dp[j] true and s[j:i] in the dictionary. Limit j to the maximum word length to speed it up. Another one Amazon asks a lot.',
R`
def word_break(s, word_dict):
    words = set(word_dict); maxlen = max(map(len, words), default=0)
    dp = [True] + [False] * len(s)
    for i in range(1, len(s) + 1):
        for j in range(max(0, i - maxlen), i):
            if dp[j] and s[j:i] in words:
                dp[i] = True; break
    return dp[-1]
`,'O(n · maxlen²) time, O(n) space');

add('Dynamic Programming','Hard','Wildcard Pattern Matching','gfg,lc','wildcard-matching',
'<code>dp[i][j]</code> is true if s[:i] matches p[:j]. A <code>*</code> matches nothing (dp[i][j-1]) or one more character (dp[i-1][j]). <code>?</code> or an equal character means dp[i-1][j-1]. Leading stars can match the empty string.',
R`
def is_match(s, p):
    m, n = len(s), len(p)
    dp = [[False] * (n + 1) for _ in range(m + 1)]; dp[0][0] = True
    for j in range(1, n + 1): dp[0][j] = dp[0][j - 1] and p[j - 1] == '*'
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if p[j - 1] == '*': dp[i][j] = dp[i][j - 1] or dp[i - 1][j]
            elif p[j - 1] in ('?', s[i - 1]): dp[i][j] = dp[i - 1][j - 1]
    return dp[m][n]
`,'O(m·n) time, O(m·n) space');

add('Dynamic Programming','Medium','Total Decoding Messages (Decode Ways)','gfg,lc','decode-ways',
'Like Climbing Stairs, with conditions. A single digit other than 0 adds dp[i-1]. A two-digit number from 10 to 26 adds dp[i-2]. Zeros are the main trap.',
R`
def num_decodings(s):
    prev2, prev = 1, int(s[0] != '0')      # dp[i-2], dp[i-1]
    for i in range(1, len(s)):
        cur = 0
        if s[i] != '0': cur += prev
        if 10 <= int(s[i - 1:i + 1]) <= 26: cur += prev2
        prev2, prev = prev, cur
    return prev
`,'O(n) time, O(1) space');

add('Dynamic Programming','Medium','Jump Game','gfg,lc','jump-game',
'Greedy: track the furthest index you can reach. If you ever reach an index beyond it, you\'re stuck.',
R`
def can_jump(a):
    reach = 0
    for i, x in enumerate(a):
        if i > reach: return False
        reach = max(reach, i + x)
    return True
`,'O(n) time, O(1) space');

add('Dynamic Programming','Medium','Jump Game II','lc','jump-game-ii',
'BFS by ranges. <code>end</code> is the edge of the current jump\'s reach and <code>far</code> is the furthest point the next jump could reach. When you get to <code>end</code>, take a jump and set end = far.',
R`
def jump(a):
    jumps = end = far = 0
    for i in range(len(a) - 1):
        far = max(far, i + a[i])
        if i == end:
            jumps += 1; end = far
    return jumps
`,'O(n) time, O(1) space');

add('Dynamic Programming','Hard','Special Keyboard (Max A\'s)','gfg','',
'The keys are A, Ctrl-A, Ctrl-C and Ctrl-V. For n &gt; 6 presses, the best plan ends with "Ctrl-A, Ctrl-C, then paste several times" starting after some breakpoint j. That gives <code>dp[n] = max(dp[j] * (n - j - 1))</code> for j from 1 to n-3.',
R`
def optimal_keys(n):
    if n <= 6: return n
    dp = list(range(n + 1))
    for i in range(7, n + 1):
        dp[i] = max(dp[j] * (i - j - 1) for j in range(1, i - 2))
    return dp[n]
`,'O(n²) time, O(n) space');

add('Dynamic Programming','Medium','Longest Palindromic Subsequence','gfg,lc','longest-palindromic-subsequence',
'LPS(s) = LCS(s, reversed s). Or use the interval DP: <code>dp[i][j] = dp[i+1][j-1] + 2</code> if s[i] == s[j], otherwise <code>max(dp[i+1][j], dp[i][j-1])</code>.',
R`
def longest_palindrome_subseq(s):
    n = len(s); dp = [[0] * n for _ in range(n)]
    for i in range(n - 1, -1, -1):
        dp[i][i] = 1
        for j in range(i + 1, n):
            if s[i] == s[j]: dp[i][j] = dp[i + 1][j - 1] + 2
            else: dp[i][j] = max(dp[i + 1][j], dp[i][j - 1])
    return dp[0][n - 1]
`,'O(n²) time, O(n²) space');

add('Dynamic Programming','Medium','Longest Increasing Subsequence','lc','longest-increasing-subsequence',
'Patience sorting: <code>tails[k]</code> is the smallest possible tail of an increasing subsequence of length k+1. For each x, binary-search where it goes and replace that tail, or append if x is bigger than all of them. The O(n²) DP is fine to mention first.',
R`
def length_of_lis(a):
    tails = []
    for x in a:
        i = bisect_left(tails, x)
        if i == len(tails): tails.append(x)
        else: tails[i] = x
    return len(tails)
`,'O(n log n) time, O(n) space');

add('Dynamic Programming','Medium','Unique Paths','lc','unique-paths',
'<code>dp[r][c] = dp[r-1][c] + dp[r][c-1]</code>. Keep one rolling row. (There\'s also a closed form: C(m+n-2, m-1).)',
R`
def unique_paths(m, n):
    row = [1] * n
    for _ in range(1, m):
        for c in range(1, n):
            row[c] += row[c - 1]
    return row[-1]
`,'O(m·n) time, O(n) space');

add('Dynamic Programming','Medium','Maximal Square','lc','maximal-square',
'<code>dp[r][c]</code> is the side of the largest all-1 square whose bottom-right corner is (r, c): <code>1 + min(top, left, top-left)</code> when the cell is 1. The answer is the largest side squared.',
R`
def maximal_square(M):
    R, C = len(M), len(M[0]); best = 0
    dp = [[0] * (C + 1) for _ in range(R + 1)]
    for r in range(1, R + 1):
        for c in range(1, C + 1):
            if M[r - 1][c - 1] == '1':
                dp[r][c] = 1 + min(dp[r - 1][c], dp[r][c - 1], dp[r - 1][c - 1])
                best = max(best, dp[r][c])
    return best * best
`,'O(R·C) time, O(R·C) space');

add('Dynamic Programming','Hard','Longest Increasing Path in a Matrix','lc','longest-increasing-path-in-a-matrix',
'DFS with memoization. An increasing path can\'t loop back on itself, so no visited set is needed. The longest path from a cell is 1 + the longest path from any larger neighbor.',
R`
def longest_increasing_path(M):
    R, C = len(M), len(M[0])
    @lru_cache(None)
    def dfs(r, c):
        best = 1
        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= nr < R and 0 <= nc < C and M[nr][nc] > M[r][c]:
                best = max(best, 1 + dfs(nr, nc))
        return best
    return max(dfs(r, c) for r in range(R) for c in range(C))
`,'O(R·C) time, O(R·C) space');

// ===== Design =====
add('Design','Medium','LRU Cache','lc','lru-cache',
'Combine a hash map (key → node) with a <b>doubly linked list</b> ordered by recency. get: move the node to the front. put: insert at the front, and if over capacity, evict the node at the back. Every operation is O(1). In Python you can mention <code>OrderedDict</code>, but be ready to write the linked list yourself, which is what Amazon usually wants.',
R`
class DNode:
    def __init__(self, key=0, val=0):
        self.key, self.val, self.prev, self.next = key, val, None, None

class LRUCache:
    def __init__(self, capacity):
        self.cap, self.map = capacity, {}
        self.head, self.tail = DNode(), DNode()          # sentinels
        self.head.next, self.tail.prev = self.tail, self.head

    def _remove(self, n):
        n.prev.next, n.next.prev = n.next, n.prev

    def _add_front(self, n):
        n.prev, n.next = self.head, self.head.next
        self.head.next.prev = n
        self.head.next = n

    def get(self, key):
        if key not in self.map: return -1
        n = self.map[key]
        self._remove(n); self._add_front(n)
        return n.val

    def put(self, key, value):
        if key in self.map: self._remove(self.map[key])
        n = DNode(key, value); self.map[key] = n; self._add_front(n)
        if len(self.map) > self.cap:
            lru = self.tail.prev
            self._remove(lru); del self.map[lru.key]
`,'O(1) per op, O(capacity) space');

add('Design','Medium','Insert Delete GetRandom O(1)','lc','insert-delete-getrandom-o1',
'An array for O(1) random access plus a map from value to index. To delete, swap the target with the <b>last</b> element, update that element\'s index in the map, then pop from the end.',
R`
class RandomizedSet:
    def __init__(self): self.idx, self.vals = {}, []
    def insert(self, x):
        if x in self.idx: return False
        self.idx[x] = len(self.vals); self.vals.append(x); return True
    def remove(self, x):
        if x not in self.idx: return False
        i, last = self.idx[x], self.vals[-1]
        self.vals[i], self.idx[last] = last, i
        self.vals.pop(); del self.idx[x]
        return True
    def getRandom(self): return random.choice(self.vals)
`,'O(1) average per op, O(n) space');

add('Design','Medium','Time Based Key-Value Store','lc','time-based-key-value-store',
'For each key, store parallel lists of timestamps and values. Timestamps arrive in increasing order, so they stay sorted. For get, use <code>bisect_right</code> to find the latest timestamp ≤ t.',
R`
class TimeMap:
    def __init__(self):
        self.times, self.vals = defaultdict(list), defaultdict(list)
    def set(self, key, value, timestamp):
        self.times[key].append(timestamp); self.vals[key].append(value)
    def get(self, key, timestamp):
        i = bisect_right(self.times[key], timestamp)
        return self.vals[key][i - 1] if i else ''
`,'set O(1), get O(log n)');
