// ===== Problems from LeetCode problem lists 7p5x763 ("List 1") and wt66wcm7 ("List 2") not already in the bank =====

// ---------- List 1 ----------
add('Strings','Medium','Longest Substring with At Least K Repeating Characters','lc,lcl1','longest-substring-with-at-least-k-repeating-characters',
'Divide and conquer. Any character that appears fewer than k times in the whole string can never be inside a valid substring. So split the string on that character and solve each piece recursively. If every character appears at least k times, the whole string is the answer.',
R`
def longest_substring_k(s, k):
    if len(s) < k: return 0
    cnt = Counter(s)
    for c in cnt:
        if cnt[c] < k:
            return max(longest_substring_k(part, k) for part in s.split(c))
    return len(s)
`,'O(26 · n) time (each split removes a character), O(n) space');

add('Sorting & Intervals','Medium','Non-overlapping Intervals','lc,lcl1','non-overlapping-intervals',
'Greedy: sort by <b>end</b> time and keep each interval whose start is ≥ the end of the last interval you kept. Count the rest as removed. Keeping the interval that ends earliest leaves the most room for the ones after it.',
R`
def erase_overlap_intervals(intervals):
    intervals.sort(key=lambda x: x[1])
    end, removed = float('-inf'), 0
    for s, e in intervals:
        if s >= end: end = e
        else: removed += 1
    return removed
`,'O(n log n) time, O(1) extra space');

add('Sorting & Intervals','Medium','Minimum Number of Arrows to Burst Balloons','lc,lcl1','minimum-number-of-arrows-to-burst-balloons',
'Same greedy as Non-overlapping Intervals. Sort by end and shoot an arrow at the end of the first balloon. That arrow bursts every balloon that starts at or before that point. You only need a new arrow when a balloon starts after the last arrow.',
R`
def find_min_arrow_shots(points):
    points.sort(key=lambda p: p[1])
    arrows, end = 0, float('-inf')
    for s, e in points:
        if s > end:
            arrows += 1; end = e
    return arrows
`,'O(n log n) time, O(1) extra space');

add('Sorting & Intervals','Medium','Queue Reconstruction by Height','lc,lcl1','queue-reconstruction-by-height',
'Sort people by height descending, and by k ascending when heights tie. Then insert each person at index k. Everyone already placed is at least as tall, so inserting at k gives them exactly k taller-or-equal people in front, and shorter people added later don\'t change that count.',
R`
def reconstruct_queue(people):
    people.sort(key=lambda p: (-p[0], p[1]))
    res = []
    for p in people:
        res.insert(p[1], p)
    return res
`,'O(n²) time (list inserts), O(n) space');

add('Graphs','Medium','Sequence Reconstruction','lc,lcl1','sequence-reconstruction',
'<code>nums</code> is the only shortest supersequence exactly when the graph built from the sequences has a <b>unique</b> topological order and that order equals nums. Run Kahn\'s algorithm; if the queue ever holds more than one node, there\'s more than one valid order.',
R`
def sequence_reconstruction(nums, sequences):
    n = len(nums); adj = defaultdict(set); indeg = [0] * (n + 1)
    for seq in sequences:
        for a, b in zip(seq, seq[1:]):
            if b not in adj[a]:
                adj[a].add(b); indeg[b] += 1
    q = deque(i for i in range(1, n + 1) if indeg[i] == 0); order = []
    while q:
        if len(q) > 1: return False
        u = q.popleft(); order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0: q.append(v)
    return order == nums
`,'O(n + total sequence length) time and space');

add('Binary Search','Medium','Peak Index in a Mountain Array','lc,lcl1','peak-index-in-a-mountain-array',
'The array strictly rises and then strictly falls. If <code>a[m] &lt; a[m+1]</code>, you\'re still on the way up, so the peak is to the right. Otherwise it\'s at m or to the left. Same idea as Find a Peak Element.',
R`
def peak_index_in_mountain_array(a):
    l, r = 0, len(a) - 1
    while l < r:
        m = (l + r) // 2
        if a[m] < a[m + 1]: l = m + 1
        else: r = m
    return l
`,'O(log n) time, O(1) space');

add('Binary Search','Medium','Find Right Interval','lc,lcl1','find-right-interval',
'Sort the intervals by start time, keeping each one\'s original index. For each interval, binary-search the first start that is ≥ its end. That interval is its "right interval"; if there isn\'t one, the answer is -1.',
R`
def find_right_interval(intervals):
    starts = sorted((s, i) for i, (s, e) in enumerate(intervals))
    keys = [s for s, _ in starts]
    res = []
    for s, e in intervals:
        j = bisect_left(keys, e)
        res.append(starts[j][1] if j < len(starts) else -1)
    return res
`,'O(n log n) time, O(n) space');

add('Arrays & Hashing','Easy','Transpose Matrix','lc,lcl1','transpose-matrix',
'Row i of the result is column i of the input. <code>zip(*m)</code> does exactly that. Unlike Rotate Image, this works for non-square matrices, so it can\'t be done in place.',
R`
def transpose(m):
    return [list(row) for row in zip(*m)]
`,'O(R·C) time and space');

add('Arrays & Hashing','Easy','N-Repeated Element in Size 2N Array','lc,lcl1','n-repeated-element-in-size-2n-array',
'Half of the array is one value, and every other value is unique. So the first value you see twice is the answer. O(1)-space trick: two copies of the repeated value are always at most 3 positions apart, so compare each element with the next 3.',
R`
def repeated_n_times(a):
    seen = set()
    for x in a:
        if x in seen: return x
        seen.add(x)
`,'O(n) time, O(n) space (O(1) with the distance-3 trick)');

add('Arrays & Hashing','Easy','Squares of a Sorted Array','lc,lcl1','squares-of-a-sorted-array',
'The largest square is at one of the two ends, since negative numbers can have big squares. Two pointers: compare the absolute values at both ends and write the bigger square into the result from the back.',
R`
def sorted_squares(a):
    n = len(a); res = [0] * n
    l, r = 0, n - 1
    for k in range(n - 1, -1, -1):
        if abs(a[l]) > abs(a[r]):
            res[k] = a[l] * a[l]; l += 1
        else:
            res[k] = a[r] * a[r]; r -= 1
    return res
`,'O(n) time, O(n) output');

add('Arrays & Hashing','Medium','Rotate Function','lc,lcl1','rotate-function',
'Don\'t recompute F(k) from scratch for every rotation. Each rotation adds the total sum once and subtracts n times the element that wraps to the front: <code>F(k) = F(k-1) + sum - n * a[n-k]</code>.',
R`
def max_rotate_function(a):
    n, total = len(a), sum(a)
    f = sum(i * x for i, x in enumerate(a)); best = f
    for k in range(1, n):
        f += total - n * a[n - k]
        best = max(best, f)
    return best
`,'O(n) time, O(1) space');

add('Arrays & Hashing','Easy','Jewels and Stones','lc,lcl1','jewels-and-stones',
'Put the jewel types in a set, then count the stones whose type is in the set.',
R`
def num_jewels_in_stones(jewels, stones):
    j = set(jewels)
    return sum(s in j for s in stones)
`,'O(J + S) time, O(J) space');

add('Arrays & Hashing','Easy','Monotonic Array','lc,lcl1','monotonic-array',
'In one pass, track whether you\'ve seen an increase and whether you\'ve seen a decrease. The array is monotonic unless it has both.',
R`
def is_monotonic(a):
    inc = dec = False
    for x, y in zip(a, a[1:]):
        if y > x: inc = True
        elif y < x: dec = True
    return not (inc and dec)
`,'O(n) time, O(1) space');

add('Arrays & Hashing','Easy','Sort Array By Parity','lc,lcl1','sort-array-by-parity',
'Two pointers: <code>l</code> looks for an odd number from the left and <code>r</code> looks for an even number from the right. Swap them when both are found. Everything happens in place, the same way partitioning works in quicksort.',
R`
def sort_array_by_parity(a):
    l, r = 0, len(a) - 1
    while l < r:
        if a[l] % 2 == 0: l += 1
        elif a[r] % 2 == 1: r -= 1
        else:
            a[l], a[r] = a[r], a[l]; l += 1; r -= 1
    return a
`,'O(n) time, O(1) space');

add('Strings','Medium','Longest Absolute File Path','lc,lcl1','longest-absolute-file-path',
'Split on newlines. The number of leading tabs on a line is its depth. Keep the path length for each depth: a directory at depth d sets <code>len[d+1] = len[d] + len(name) + 1</code> (the 1 is the slash). A file at depth d gives a candidate path of length <code>len[d] + len(name)</code>.',
R`
def length_longest_path(inp):
    depth_len, best = {0: 0}, 0
    for line in inp.split('\n'):
        name = line.lstrip('\t')
        d = len(line) - len(name)
        if '.' in name:
            best = max(best, depth_len[d] + len(name))
        else:
            depth_len[d + 1] = depth_len[d] + len(name) + 1
    return best
`,'O(n) time, O(depth) space');

add('Strings','Easy','Longest Palindrome','lc,lcl1','longest-palindrome',
'You can use every pair of each letter. One leftover odd letter can sit in the middle. So the answer is the sum of <code>count // 2 * 2</code> over all letters, plus 1 if any letter has an odd count.',
R`
def longest_palindrome_length(s):
    cnt = Counter(s).values()
    pairs = sum(c // 2 * 2 for c in cnt)
    return pairs + (1 if any(c % 2 for c in cnt) else 0)
`,'O(n) time, O(alphabet) space');

add('Bit Manipulation','Easy','Find the Difference','lc,lcl1','find-the-difference',
'XOR every character of both strings together. Each character that appears in both cancels out, and only the added one is left. Subtracting the sums of the character codes also works.',
R`
def find_the_difference(s, t):
    x = 0
    for c in s + t: x ^= ord(c)
    return chr(x)
`,'O(n) time, O(1) space');

add('Design','Medium','Random Pick Index','lc,lcl1','random-pick-index',
'<b>Reservoir sampling</b>: scan the array, and on the c-th time you see the target, keep its index with probability 1/c. In the end every matching index is equally likely, and you don\'t need to store the positions of each value.',
R`
class RandomPickIndex:
    def __init__(self, nums): self.nums = nums
    def pick(self, target):
        res, count = -1, 0
        for i, x in enumerate(self.nums):
            if x == target:
                count += 1
                if random.randint(1, count) == 1: res = i
        return res
`,'O(n) per pick, O(1) extra space');

add('Math & Simulation','Medium','Nth Digit','lc,lcl1','nth-digit',
'Skip whole blocks of numbers: there are 9 one-digit numbers, 90 two-digit numbers, 900 three-digit numbers, and so on. Subtract each block\'s digit count until n lands inside a block. Then find the exact number, <code>start + (n-1) // length</code>, and the digit inside it.',
R`
def find_nth_digit(n):
    length, count, start = 1, 9, 1
    while n > length * count:
        n -= length * count
        length += 1; count *= 10; start *= 10
    num = start + (n - 1) // length
    return int(str(num)[(n - 1) % length])
`,'O(log n) time, O(1) space');

add('Math & Simulation','Easy','Arranging Coins','lc,lcl1','arranging-coins',
'Find the largest k with <code>k(k+1)/2 ≤ n</code>. Either binary-search k, or solve the quadratic directly: <code>k = (isqrt(8n + 1) - 1) // 2</code>. Using an integer square root avoids floating-point errors.',
R`
from math import isqrt

def arrange_coins(n):
    return (isqrt(8 * n + 1) - 1) // 2
`,'O(1) time (O(log n) with binary search), O(1) space');

add('Math & Simulation','Easy','Lemonade Change','lc,lcl1','lemonade-change',
'Greedy: count your $5 and $10 bills. For a $20, give $10 + $5 when you can, since $5 bills are more flexible, and fall back to three $5 bills. If you can\'t make change, return False.',
R`
def lemonade_change(bills):
    five = ten = 0
    for b in bills:
        if b == 5: five += 1
        elif b == 10:
            if not five: return False
            five -= 1; ten += 1
        else:
            if ten and five: ten -= 1; five -= 1
            elif five >= 3: five -= 3
            else: return False
    return True
`,'O(n) time, O(1) space');

add('Trees','Easy','Sum of Left Leaves','lc,lcl1','sum-of-left-leaves',
'DFS. Pass along a flag saying whether the current node is a left child. Add a node\'s value only if it\'s a leaf <b>and</b> a left child.',
R`
def sum_of_left_leaves(root):
    def dfs(n, is_left):
        if not n: return 0
        if not n.left and not n.right: return n.val if is_left else 0
        return dfs(n.left, True) + dfs(n.right, False)
    return dfs(root, False)
`,'O(n) time, O(h) space');

add('Trees','Medium','Path Sum III','lc,lcl1','path-sum-iii',
'This is <b>Subarray Sum Equals K on a tree path</b>. Keep a Counter of the prefix sums along the current root-to-node path. At each node, add <code>cnt[prefix - target]</code> to the count, recurse into the children, then decrement the current prefix on the way back so other branches don\'t see it.',
R`
def path_sum_count(root, target):
    cnt = Counter({0: 1})
    def dfs(n, pre):
        if not n: return 0
        pre += n.val
        res = cnt[pre - target]
        cnt[pre] += 1
        res += dfs(n.left, pre) + dfs(n.right, pre)
        cnt[pre] -= 1
        return res
    return dfs(root, 0)
`,'O(n) time, O(h) space');

// ---------- List 2 ----------
add('Arrays & Hashing','Easy','Make Array Zero by Subtracting Equal Amounts','lc,lcl2','make-array-zero-by-subtracting-equal-amounts',
'Each operation subtracts the smallest positive value, which clears exactly one distinct value. So the answer is the number of distinct positive values.',
R`
def minimum_operations(a):
    return len(set(a) - {0})
`,'O(n) time, O(n) space');

add('Arrays & Hashing','Medium','Find Good Days to Rob the Bank','lc,lcl2','find-good-days-to-rob-the-bank',
'Precompute two arrays: <code>left[i]</code>, the number of consecutive non-increasing days ending at i, and <code>right[i]</code>, the number of consecutive non-decreasing days starting at i. Day i is good if both are ≥ time.',
R`
def good_days_to_rob_bank(security, time):
    n = len(security); left = [0] * n; right = [0] * n
    for i in range(1, n):
        if security[i] <= security[i - 1]: left[i] = left[i - 1] + 1
    for i in range(n - 2, -1, -1):
        if security[i] <= security[i + 1]: right[i] = right[i + 1] + 1
    return [i for i in range(n) if left[i] >= time and right[i] >= time]
`,'O(n) time, O(n) space');

add('Arrays & Hashing','Medium','Minimum Adjacent Swaps to Make a Valid Array','lc,lcl2','minimum-adjacent-swaps-to-make-a-valid-array',
'Move the <b>leftmost</b> minimum to the front, which takes i_min swaps, and the <b>rightmost</b> maximum to the back, which takes n-1-i_max swaps. If the minimum starts to the right of the maximum, one swap moves both at once, so subtract 1.',
R`
def minimum_swaps(a):
    n = len(a)
    i_min = a.index(min(a))
    i_max = n - 1 - a[::-1].index(max(a))
    return i_min + (n - 1 - i_max) - (1 if i_min > i_max else 0)
`,'O(n) time, O(n) space');

add('Arrays & Hashing','Medium','Plates Between Candles','lc,lcl2','plates-between-candles',
'Precompute three arrays: a prefix count of plates, the nearest candle at or to the left of each index, and the nearest candle at or to the right. For a query [a, b], shrink it to the inner candles l = rightCandle[a] and r = leftCandle[b]. The answer is <code>plates[r] - plates[l]</code> if l &lt; r, otherwise 0. Each query is O(1).',
R`
def plates_between_candles(s, queries):
    n = len(s); pre = [0] * (n + 1); left = [-1] * n; right = [n] * n
    for i, c in enumerate(s): pre[i + 1] = pre[i] + (c == '*')
    last = -1
    for i in range(n):
        if s[i] == '|': last = i
        left[i] = last
    last = n
    for i in range(n - 1, -1, -1):
        if s[i] == '|': last = i
        right[i] = last
    res = []
    for a, b in queries:
        l, r = right[a], left[b]
        res.append(pre[r] - pre[l] if l < r else 0)
    return res
`,'O(n + q) time, O(n) space');

add('Stack & Queue','Hard','Maximum Number of Robots Within Budget','lc,lcl2','maximum-number-of-robots-within-budget',
'Use a sliding window over consecutive robots. The cost is <code>max(charge) + k * sum(running)</code>. A monotonic deque gives the window\'s max charge in O(1), and a running sum tracks sum(running). Shrink from the left while the window is over budget.',
R`
def maximum_robots(charge, running, budget):
    dq, l, total, best = deque(), 0, 0, 0
    for r in range(len(charge)):
        while dq and charge[dq[-1]] <= charge[r]: dq.pop()
        dq.append(r); total += running[r]
        while dq and charge[dq[0]] + (r - l + 1) * total > budget:
            if dq[0] == l: dq.popleft()
            total -= running[l]; l += 1
        best = max(best, r - l + 1)
    return best
`,'O(n) time, O(n) space');

add('Stack & Queue','Medium','Sum of Subarray Ranges','lc,lcl2','sum-of-subarray-ranges',
'Sum of (max - min) over all subarrays = (sum of all subarray maxes) - (sum of all subarray mins). Compute each part with a monotonic stack: when element j is popped at index i, it\'s the max (or min) of <code>(j - left) * (i - j)</code> subarrays. Popping on strict comparisons means ties are counted only once. (An O(n²) double loop is fine to mention first.)',
R`
def sub_array_ranges(a):
    n = len(a)
    def total(better):                 # sum over subarrays of their max (or min)
        res, st = 0, []
        for i in range(n + 1):
            while st and (i == n or better(a[i], a[st[-1]])):
                j = st.pop()
                left = st[-1] if st else -1
                res += a[j] * (j - left) * (i - j)
            st.append(i)
        return res
    return total(lambda x, y: x > y) - total(lambda x, y: x < y)
`,'O(n) time, O(n) space');

add('Stack & Queue','Hard','Sum of Total Strength of Wizards','lc,lcl2','sum-of-total-strength-of-wizards',
'For each wizard i as the <b>minimum</b>, a monotonic stack finds L (the previous strictly smaller value) and R (the next smaller-or-equal value). You then need the sum of sum(l..r) over all subarrays inside (L, R) that contain i. With prefix sums P and <i>prefix sums of prefix sums</i> PP, that total is <code>(PP[R+1]-PP[i+1])·(i-L) - (PP[i+1]-PP[L+1])·(R-i)</code>. Multiply by a[i]. Python handles the big integers; in Java or C++, take the modulo at every step.',
R`
def total_strength(a):
    MOD = 10**9 + 7; n = len(a)
    left, right, st = [-1] * n, [n] * n, []
    for i in range(n):
        while st and a[st[-1]] >= a[i]: right[st.pop()] = i
        left[i] = st[-1] if st else -1
        st.append(i)
    P = [0] * (n + 1)
    for i, x in enumerate(a): P[i + 1] = P[i] + x
    PP = [0] * (n + 2)
    for i in range(n + 1): PP[i + 1] = PP[i] + P[i]
    res = 0
    for i in range(n):
        L, R = left[i], right[i]
        res += a[i] * ((PP[R + 1] - PP[i + 1]) * (i - L) - (PP[i + 1] - PP[L + 1]) * (R - i))
    return res % MOD
`,'O(n) time, O(n) space');

add('Stack & Queue','Hard','Build Binary Expression Tree From Infix Expression','lc,lcl2','build-binary-expression-tree-from-infix-expression',
'Shunting-yard with two stacks: one of nodes and one of operators. Before pushing an operator, first build nodes from any operators on the stack with <b>higher or equal precedence</b>, which handles left-to-right order. At <code>)</code>, build until you reach <code>(</code>. Building a node pops one operator and two nodes (right first, then left). (LeetCode calls the node class <code>Node</code>.)',
R`
class ExprNode:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def exp_tree(s):
    prec = {'+': 1, '-': 1, '*': 2, '/': 2}
    nodes, ops = [], []
    def build():
        op = ops.pop(); r = nodes.pop(); l = nodes.pop()
        nodes.append(ExprNode(op, l, r))
    for c in s:
        if c.isdigit(): nodes.append(ExprNode(c))
        elif c == '(': ops.append(c)
        elif c == ')':
            while ops[-1] != '(': build()
            ops.pop()
        else:
            while ops and ops[-1] != '(' and prec[ops[-1]] >= prec[c]: build()
            ops.append(c)
    while ops: build()
    return nodes[-1]
`,'O(n) time, O(n) space');

add('Heap & Hash','Hard','Find the K-Sum of an Array','lc,lcl2','find-the-k-sum-of-an-array',
'The largest subsequence sum is the sum of the positive numbers. Any other subsequence equals that maximum minus a subset of the <b>absolute values</b> (dropping a positive or adding a negative). So the kth largest sum = max − (the (k-1)th smallest subset sum of the abs values). Sort the abs values and generate subset sums in increasing order with a heap: from (sum, i), push (sum + b[i+1]) and (sum − b[i] + b[i+1]).',
R`
def k_sum(nums, k):
    mx = sum(x for x in nums if x > 0)
    b = sorted(abs(x) for x in nums)
    h, sub = [(b[0], 0)], 0
    for _ in range(k - 1):
        sub, i = heapq.heappop(h)
        if i + 1 < len(b):
            heapq.heappush(h, (sub + b[i + 1], i + 1))
            heapq.heappush(h, (sub - b[i] + b[i + 1], i + 1))
    return mx - sub
`,'O(n log n + k log k) time, O(k) space');

add('Heap & Hash','Hard','Sequentially Ordinal Rank Tracker','lc,lcl2','sequentially-ordinal-rank-tracker',
'Two heaps, like Find Median in a Stream. <code>best</code> holds the i best locations returned so far, ordered so its <i>worst</i> item is on top. <code>rest</code> holds all the others, with the best on top. On add, push into best and move best\'s worst item into rest. On get, move rest\'s top into best and return it. "Better" means a higher score, or a lexicographically smaller name when scores tie.',
R`
class _Worse:                                # heap order: the worst location first
    def __init__(self, score, name): self.score, self.name = score, name
    def __lt__(self, o): return (self.score, o.name) < (o.score, self.name)

class SORTracker:
    def __init__(self): self.best, self.rest = [], []     # rest: (-score, name), best first
    def add(self, name, score):
        heapq.heappush(self.best, _Worse(score, name))
        w = heapq.heappop(self.best)
        heapq.heappush(self.rest, (-w.score, w.name))
    def get(self):
        s, n = heapq.heappop(self.rest)
        heapq.heappush(self.best, _Worse(-s, n))
        return n
`,'O(log n) per op, O(n) space');

add('Heap & Hash','Medium','Minimum Number of Keypresses','lc,lcl2','minimum-number-of-keypresses',
'9 keys, each holding up to 3 letters. Greedy: sort the letters by frequency, highest first. The 9 most frequent cost 1 press each, the next 9 cost 2, and the last 8 cost 3. So letter i in that order costs <code>i // 9 + 1</code> presses.',
R`
def minimum_keypresses(s):
    freqs = sorted(Counter(s).values(), reverse=True)
    return sum(f * (i // 9 + 1) for i, f in enumerate(freqs))
`,'O(n) time, O(1) space');

add('Sorting & Intervals','Easy','Maximum Units on a Truck','lc,lcl2','maximum-units-on-a-truck',
'Greedy: sort the box types by units per box, highest first, and take as many boxes of each as still fit.',
R`
def maximum_units(box_types, truck_size):
    total = 0
    for count, units in sorted(box_types, key=lambda b: -b[1]):
        take = min(count, truck_size)
        total += take * units; truck_size -= take
        if truck_size == 0: break
    return total
`,'O(n log n) time, O(1) extra space');

add('Strings','Hard','Total Appeal of A String','lc,lcl2','total-appeal-of-a-string',
'Count what each position contributes. A character at index i adds 1 to the appeal of every substring where it\'s the <b>first</b> copy of that letter: the start can be anywhere after the previous copy, so <code>i - last[c]</code> choices, and the end anywhere from i onward, so <code>n - i</code> choices.',
R`
def appeal_sum(s):
    last, res, n = {}, 0, len(s)
    for i, c in enumerate(s):
        res += (i - last.get(c, -1)) * (n - i)
        last[c] = i
    return res
`,'O(n) time, O(alphabet) space');

add('Strings','Hard','Count Unique Characters of All Substrings of a Given String','lc,lcl2','count-unique-characters-of-all-substrings-of-a-given-string',
'Count what each position contributes. A character at index i is unique in every substring that contains i but no other copy of it. Those substrings start after the previous copy and end before the next one: <code>(i - prev) * (next - i)</code>.',
R`
def unique_letter_string(s):
    pos = defaultdict(lambda: [-1])
    for i, c in enumerate(s): pos[c].append(i)
    res = 0
    for p in pos.values():
        p.append(len(s))
        for k in range(1, len(p) - 1):
            res += (p[k] - p[k - 1]) * (p[k + 1] - p[k])
    return res
`,'O(n) time, O(n) space');

add('Strings','Medium','Minimum Number of Swaps to Make the Binary String Alternating','lc,lcl2','minimum-number-of-swaps-to-make-the-binary-string-alternating',
'If the counts of 1s and 0s differ by more than 1, it\'s impossible. Otherwise, try each target pattern the counts allow ("1010…" needs ones ≥ zeros, "0101…" needs zeros ≥ ones). For a pattern, count the mismatched positions; one swap fixes two of them, so the cost is mismatches / 2. Return the smaller cost.',
R`
def min_swaps_alternating(s):
    ones = s.count('1'); zeros = len(s) - ones
    if abs(ones - zeros) > 1: return -1
    def mismatches(first):
        other = '0' if first == '1' else '1'
        return sum(c != (first if i % 2 == 0 else other) for i, c in enumerate(s))
    res = []
    if ones >= zeros: res.append(mismatches('1') // 2)
    if zeros >= ones: res.append(mismatches('0') // 2)
    return min(res)
`,'O(n) time, O(1) space');

add('Strings','Hard','Minimum Number of Moves to Make Palindrome','lc,lcl2','minimum-number-of-moves-to-make-palindrome',
'Greedy from the outside in. Take the first character and find its <b>last</b> copy. Moving that copy to the end costs <code>len - 1 - j</code> adjacent swaps; then remove both and repeat. If the first character has no other copy, it\'s the odd middle character: it costs <code>len // 2</code> swaps to center it, then remove it.',
R`
def min_moves_to_make_palindrome(s):
    s, moves = list(s), 0
    while s:
        j = len(s) - 1 - s[::-1].index(s[0])     # last occurrence of s[0]
        if j == 0:                               # unique char: goes to the middle
            moves += len(s) // 2
            s.pop(0)
        else:
            moves += len(s) - 1 - j
            s.pop(j); s.pop(0)
    return moves
`,'O(n²) time, O(n) space');

add('Binary Search','Hard','Find K-th Smallest Pair Distance','lc,lcl2','find-k-th-smallest-pair-distance',
'Binary search <b>on the answer</b> d. After sorting, two pointers count the pairs with distance ≤ d in O(n). Find the smallest d with at least k such pairs.',
R`
def smallest_distance_pair(a, k):
    a.sort()
    def count(d):
        c = l = 0
        for r in range(len(a)):
            while a[r] - a[l] > d: l += 1
            c += r - l
        return c
    lo, hi = 0, a[-1] - a[0]
    while lo < hi:
        m = (lo + hi) // 2
        if count(m) >= k: hi = m
        else: lo = m + 1
    return lo
`,'O(n log n + n log W) time, O(1) extra space');

add('Graphs','Hard','Race Car','lc,lcl2','race-car',
'BFS over states (position, speed). <b>A</b> moves to (pos + speed, speed * 2). <b>R</b> keeps the position and resets the speed to -1 or +1. Prune positions that are too far away (|pos| &gt; 2·target), since you\'d never want to be there. The first time you reach the target is the shortest instruction sequence. (A DP over powers of two is faster but harder to get right in an interview.)',
R`
def racecar(target):
    q, seen = deque([(0, 1, 0)]), {(0, 1)}
    while q:
        pos, speed, steps = q.popleft()
        if pos == target: return steps
        for p, s in ((pos + speed, speed * 2), (pos, -1 if speed > 0 else 1)):
            if (p, s) not in seen and abs(p) <= 2 * target:
                seen.add((p, s)); q.append((p, s, steps + 1))
`,'O(T log T) states in practice, O(T log T) space');

add('Dynamic Programming','Hard','Word Break II','lc,lcl2','word-break-ii',
'Return <b>all</b> the sentences, not just true or false. Memoized DFS on the start index: for each dictionary word that matches at i, combine it with every sentence for the rest of the string. The output itself can be exponential, so memoization mostly saves repeated work.',
R`
def word_break_ii(s, word_dict):
    words = set(word_dict)
    @lru_cache(None)
    def go(i):
        if i == len(s): return ['']
        res = []
        for j in range(i + 1, len(s) + 1):
            w = s[i:j]
            if w in words:
                for rest in go(j):
                    res.append(w + (' ' + rest if rest else ''))
        return res
    return go(0)
`,'Exponential in the worst case (output size), O(n²) distinct states');

add('Dynamic Programming','Medium','Number of Ways to Select Buildings','lc,lcl2','number-of-ways-to-select-buildings',
'Count the subsequences "010" and "101". Scan once, keeping counts of 0, 1, "01" and "10" seen so far. A new <code>0</code> completes every "01" before it into "010", and extends every earlier 1 into a "10". A new 1 works the same way in reverse.',
R`
def number_of_ways(s):
    c0 = c1 = c01 = c10 = res = 0
    for ch in s:
        if ch == '0':
            res += c01; c10 += c1; c0 += 1
        else:
            res += c10; c01 += c0; c1 += 1
    return res
`,'O(n) time, O(1) space');

add('Dynamic Programming','Medium','Maximum Length of Subarray With Positive Product','lc,lcl2','maximum-length-of-subarray-with-positive-product',
'Track two lengths for subarrays ending here: <code>pos</code> (positive product) and <code>neg</code> (negative product). A zero resets both. A positive number extends both (neg only if it\'s non-zero). A negative number swaps them: the new pos is neg + 1 (if neg exists) and the new neg is pos + 1.',
R`
def get_max_len(a):
    pos = neg = best = 0
    for x in a:
        if x == 0:
            pos = neg = 0
        elif x > 0:
            pos += 1
            neg = neg + 1 if neg else 0
        else:
            pos, neg = (neg + 1 if neg else 0), pos + 1
        best = max(best, pos)
    return best
`,'O(n) time, O(1) space');

add('Dynamic Programming','Hard','Substring With Largest Variance','lc,lcl2','substring-with-largest-variance',
'Try every ordered pair of letters (a, b) and run a <b>modified Kadane</b>: a counts +1, b counts −1, and a valid substring must contain at least one b. If the running sum goes negative, restart, but remember a b was seen. When a later b shows up, you can drop a leading b instead of subtracting again. There are only 26·25 pairs, so this is O(26² · n).',
R`
def largest_variance(s):
    chars, best = set(s), 0
    for a in chars:
        for b in chars:
            if a == b: continue
            var, has_b, first_b = 0, False, False
            for c in s:
                if c == a:
                    var += 1
                elif c == b:
                    has_b = True
                    if first_b and var >= 0:
                        first_b = False           # drop the leading b instead
                    elif var - 1 < 0:
                        first_b, var = True, -1   # restart at this b
                    else:
                        var -= 1
                if has_b: best = max(best, var)
    return best
`,'O(26² · n) time, O(26) space');

add('Dynamic Programming','Hard','Maximum Number of Books You Can Take','lc,lcl2','maximum-number-of-books-you-can-take',
'<code>dp[i]</code> is the most books you can take from a contiguous range ending at shelf i, taking all books[i] from shelf i. Going left, you take books[i]-1, books[i]-2, and so on, until a shelf j can\'t supply that much (<code>books[j] - j &lt; books[i] - i</code>). A monotonic stack finds that j. Shelves j+1..i give an arithmetic series, plus dp[j]. With no such j, the series runs down to 1 or to shelf 0.',
R`
def maximum_books(books):
    n = len(books); dp = [0] * n; st = []; best = 0
    def series(hi, cnt): return (hi + hi - cnt + 1) * cnt // 2
    for i in range(n):
        while st and books[st[-1]] - st[-1] >= books[i] - i: st.pop()
        if st:
            j = st[-1]
            dp[i] = series(books[i], i - j) + dp[j]
        else:
            dp[i] = series(books[i], min(books[i], i + 1))
        st.append(i)
        best = max(best, dp[i])
    return best
`,'O(n) time, O(n) space');

add('Math & Simulation','Medium','Find Triangular Sum of an Array','lc,lcl2','find-triangular-sum-of-an-array',
'Simulate: replace the array with <code>(a[i] + a[i+1]) % 10</code> until one number is left. That\'s O(n²), which is fine for n ≤ 1000. Follow-up: the answer is the sum of C(n-1, i) · a[i] mod 10.',
R`
def triangular_sum(a):
    while len(a) > 1:
        a = [(x + y) % 10 for x, y in zip(a, a[1:])]
    return a[0]
`,'O(n²) time, O(n) space');

add('Math & Simulation','Medium','Minimum Health to Beat Game','lc,lcl2','minimum-health-to-beat-game',
'You need total damage + 1 health, minus whatever the armor blocks. Since the armor can only be used once, use it on the biggest hit, where it blocks <code>min(max(damage), armor)</code>.',
R`
def minimum_health(damage, armor):
    return sum(damage) - min(max(damage), armor) + 1
`,'O(n) time, O(1) space');

add('Math & Simulation','Medium','Sequential Digits','lc,lcl2','sequential-digits',
'There are only 36 numbers with sequential digits. They\'re all substrings of "123456789". Generate them by length, then by start position (which keeps them sorted), and keep the ones in [low, high].',
R`
def sequential_digits(low, high):
    digits, res = '123456789', []
    for length in range(len(str(low)), len(str(high)) + 1):
        for start in range(10 - length):
            x = int(digits[start:start + length])
            if low <= x <= high: res.append(x)
    return res
`,'O(1) time (at most 36 numbers), O(1) space');

add('Design','Easy','Design Parking System','lc,lcl2','design-parking-system',
'Keep a counter of free slots per car type (1 = big, 2 = medium, 3 = small). To park, check and decrement. This is a good warm-up, and an interviewer may extend it into the full parking lot OOD question (see the Design tab).',
R`
class ParkingSystem:
    def __init__(self, big, medium, small):
        self.free = [0, big, medium, small]
    def addCar(self, car_type):
        if self.free[car_type] == 0: return False
        self.free[car_type] -= 1
        return True
`,'O(1) per op, O(1) space');

add('Design','Hard','Design In-Memory File System','lc,lcl2','design-in-memory-file-system',
'A tree of directory nodes, where each node has a dict of subdirectories and a dict of files (name → content). <code>mkdir</code> walks the path, creating directories as needed. <code>ls</code> on a file returns just its name; on a directory it returns the sorted children. Appending to a file concatenates the content. It\'s close to the Amazon "Unix find" OOD question.',
R`
class FileSystem:
    def __init__(self): self.root = {'dirs': {}, 'files': {}}
    def _split(self, path): return [p for p in path.split('/') if p]
    def _walk(self, parts):
        node = self.root
        for p in parts:
            node = node['dirs'].setdefault(p, {'dirs': {}, 'files': {}})
        return node
    def ls(self, path):
        parts = self._split(path)
        if parts:
            parent = self._walk(parts[:-1])
            if parts[-1] in parent['files']: return [parts[-1]]
        node = self._walk(parts)
        return sorted(list(node['dirs']) + list(node['files']))
    def mkdir(self, path): self._walk(self._split(path))
    def addContentToFile(self, path, content):
        parts = self._split(path); node = self._walk(parts[:-1])
        node['files'][parts[-1]] = node['files'].get(parts[-1], '') + content
    def readContentFromFile(self, path):
        parts = self._split(path)
        return self._walk(parts[:-1])['files'][parts[-1]]
`,'O(path length) per op (+ sort for ls)');

add('Design','Medium','Design an Expression Tree With Evaluate Function','lc,lcl2','design-an-expression-tree-with-evaluate-function',
'Build the tree from postfix with a stack: numbers become leaves, and an operator pops right then left and creates a node. The point of the question is the <b>OOD</b>: an abstract <code>Node.evaluate()</code>, with number and operator subclasses, and the operators in a lookup table so adding a new one (like %) doesn\'t change existing code (Open/Closed).',
R`
from abc import ABC, abstractmethod

class ExpNode(ABC):
    @abstractmethod
    def evaluate(self) -> int: ...

class Num(ExpNode):
    def __init__(self, v): self.v = v
    def evaluate(self): return self.v

class BinOp(ExpNode):
    OPS = {'+': lambda a, b: a + b, '-': lambda a, b: a - b,
           '*': lambda a, b: a * b, '/': lambda a, b: int(a / b)}
    def __init__(self, op, l, r): self.op, self.l, self.r = op, l, r
    def evaluate(self): return BinOp.OPS[self.op](self.l.evaluate(), self.r.evaluate())

class TreeBuilder:
    def buildTree(self, postfix):
        st = []
        for t in postfix:
            if t in BinOp.OPS:
                r = st.pop(); l = st.pop(); st.append(BinOp(t, l, r))
            else:
                st.append(Num(int(t)))
        return st[0]
`,'O(n) build and evaluate, O(n) space');
