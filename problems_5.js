// ===== Problems from "Top 120 Most Frequently Asked Amazon SDE-1 Interview Questions" (LeetCode discuss) =====
// that were not already in the bank. Entries already in the bank are tagged in app.js (LC120 set).

add('Arrays & Hashing','Easy','Contains Duplicate','lc,lc120','contains-duplicate',
'If a set built from the array is smaller than the array, something repeats. To stop at the first repeat instead, scan with a set and return as soon as you see a value twice.',
R`
def contains_duplicate(a):
    return len(set(a)) != len(a)
`,'O(n) time, O(n) space');

add('Arrays & Hashing','Easy','Move Zeroes','lc,lc120','move-zeroes',
'Use a write pointer: each time you find a non-zero value, swap it to <code>write</code> and advance <code>write</code>. The non-zero values keep their relative order, and the zeros end up at the back. Everything happens in place.',
R`
def move_zeroes(a):
    write = 0
    for i in range(len(a)):
        if a[i] != 0:
            a[write], a[i] = a[i], a[write]
            write += 1
`,'O(n) time, O(1) space');

add('Arrays & Hashing','Medium','Maximize Distance to Closest Person','lc,lc120','maximize-distance-to-closest-person',
'There are three kinds of gaps. Empty seats at the start: the distance is the index of the first person. Empty seats at the end: the distance is (n-1) minus the last person\'s index. A gap between two people: sit in the middle, so the distance is <code>gap // 2</code>. Take the maximum.',
R`
def max_dist_to_closest(seats):
    prev, best = -1, 0
    for i, s in enumerate(seats):
        if s:
            best = i if prev == -1 else max(best, (i - prev) // 2)
            prev = i
    return max(best, len(seats) - 1 - prev)
`,'O(n) time, O(1) space');

add('Strings','Easy','First Unique Character in a String','lc,lc120','first-unique-character-in-a-string',
'Make two passes: count every character first, then return the first index whose character has a count of 1.',
R`
def first_uniq_char(s):
    cnt = Counter(s)
    for i, c in enumerate(s):
        if cnt[c] == 1: return i
    return -1
`,'O(n) time, O(alphabet) space');

add('Strings','Medium','String Compression','lc,lc120','string-compression',
'Use a read pointer and a write pointer, both in place. For each run of equal characters, write the character once, then write the digits of the run length if the run is longer than 1. Return the write position.',
R`
def compress(chars):
    write = i = 0
    while i < len(chars):
        j = i
        while j < len(chars) and chars[j] == chars[i]: j += 1
        chars[write] = chars[i]; write += 1
        if j - i > 1:
            for d in str(j - i):
                chars[write] = d; write += 1
        i = j
    return write
`,'O(n) time, O(1) space');

add('Strings','Medium','Using a Robot to Print the Lexicographically Smallest String','lc,lc120','using-a-robot-to-print-the-lexicographically-smallest-string',
'Treat t as a stack. Push characters of s onto it one at a time. Pop from t onto the paper as long as the top of t is ≤ the smallest character still left in s, because nothing better can come later. A precomputed suffix-minimum array makes that check O(1). (The Top 120 list shows this as #1165 with a broken link; the real problem is #2434.)',
R`
def robot_with_string(s):
    n = len(s); suffix_min = list(s)
    for i in range(n - 2, -1, -1):
        suffix_min[i] = min(s[i], suffix_min[i + 1])
    t, res = [], []
    for i, c in enumerate(s):
        t.append(c)
        while t and (i == n - 1 or t[-1] <= suffix_min[i + 1]):
            res.append(t.pop())
    return ''.join(res)
`,'O(n) time, O(n) space');

add('Strings','Medium','Count the Number of Substrings With Dominant Ones','lc,lc120','count-the-number-of-substrings-with-dominant-ones',
'A substring is dominant if <code>ones &gt;= zeros²</code>. That means a dominant substring has at most about √n zeros. For each right end r, loop over z = 0, 1, 2, … zeros. The starts that give exactly z zeros form a range between two consecutive zero positions. Of those, count the starts where the length is ≥ z² + z, which is the same as ones ≥ z². (The Top 120 list shows this as #2404; the real problem is #3234, and it\'s Medium.)',
R`
def number_of_substrings(s):
    n, res = len(s), 0
    zeros = [i for i, c in enumerate(s) if c == '0']
    for r in range(n):
        k = bisect_right(zeros, r)          # zeros[0..k-1] are <= r
        z, hi = 0, r                         # hi = latest start with exactly z zeros
        while True:
            lo = zeros[k - z - 1] + 1 if k - z - 1 >= 0 else 0
            top = min(hi, r - (z * z + z) + 1)   # length >= z^2 + z  <=>  ones >= z^2
            if top >= lo: res += top - lo + 1
            z += 1
            if z > k or z * z + z > r + 1: break
            hi = zeros[k - z]
    return res
`,'O(n√n) time, O(n) space');

add('Linked List','Easy','Middle of the Linked List','lc,lc120','middle-of-the-linked-list',
'Slow and fast pointers: fast moves 2 steps for each 1 step slow takes. When fast reaches the end, slow is in the middle. If the length is even, this returns the second of the two middle nodes, which is what LeetCode wants.',
R`
def middle_node(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    return slow
`,'O(n) time, O(1) space');

add('Binary Search','Medium','Search a 2D Matrix','lc,lc120','search-a-2d-matrix',
'Each row starts after the previous one ends, so the whole matrix reads as one sorted array of length R·C. Binary search over index i and map it to <code>m[i // C][i % C]</code>. (This is different from the row- and column-sorted version, which uses the staircase walk.)',
R`
def search_matrix_flat(m, t):
    R, C = len(m), len(m[0]); l, r = 0, R * C - 1
    while l <= r:
        mid = (l + r) // 2; v = m[mid // C][mid % C]
        if v == t: return True
        if v < t: l = mid + 1
        else: r = mid - 1
    return False
`,'O(log(R·C)) time, O(1) space');

add('Binary Search','Hard','Find Minimum in Rotated Sorted Array II','lc,lc120','find-minimum-in-rotated-sorted-array-ii',
'Same as the version without duplicates, but when <code>a[m] == a[r]</code> you can\'t tell which side the minimum is on. In that case just drop <code>a[r]</code> with <code>r -= 1</code>; that\'s safe because a[m] has the same value. The worst case becomes O(n), for example when every value is equal.',
R`
def find_min_with_dups(a):
    l, r = 0, len(a) - 1
    while l < r:
        m = (l + r) // 2
        if a[m] > a[r]: l = m + 1
        elif a[m] < a[r]: r = m
        else: r -= 1
    return a[l]
`,'O(log n) average, O(n) worst case');

add('Stack & Queue','Medium','Evaluate Reverse Polish Notation','lc,lc120','evaluate-reverse-polish-notation',
'Push numbers onto a stack. On an operator, pop b then a, push <code>a op b</code>. The order matters for - and /. Use <code>int(a / b)</code> so division truncates toward zero. Check for operators with a set; a substring check would treat "-3" wrong.',
R`
def eval_rpn(tokens):
    st = []
    for t in tokens:
        if t in {'+', '-', '*', '/'}:
            b, a = st.pop(), st.pop()
            if t == '+': st.append(a + b)
            elif t == '-': st.append(a - b)
            elif t == '*': st.append(a * b)
            else: st.append(int(a / b))
        else:
            st.append(int(t))
    return st[0]
`,'O(n) time, O(n) space');

add('Stack & Queue','Hard','Basic Calculator','lc,lc120','basic-calculator',
'Only <code>+ - ( )</code>. Keep a running <code>res</code> and the <code>sign</code> of the next number. On <code>(</code>, push (res, sign) and start fresh. On <code>)</code>, finish the inner result and combine: <code>res = prev + prevSign * res</code>. This also handles unary minus like "-(2+3)".',
R`
def calculate_parens(s):
    res, num, sign, st = 0, 0, 1, []
    for c in s:
        if c.isdigit():
            num = num * 10 + int(c)
        elif c in '+-':
            res += sign * num; num = 0
            sign = 1 if c == '+' else -1
        elif c == '(':
            st.append((res, sign)); res, sign = 0, 1
        elif c == ')':
            res += sign * num; num = 0
            prev, psign = st.pop()
            res = prev + psign * res
    return res + sign * num
`,'O(n) time, O(n) space');

add('Stack & Queue','Hard','Basic Calculator III','lc,lc120','basic-calculator-iii',
'Supports <code>+ - * /</code> and parentheses. Use the Basic Calculator II stack approach, plus <b>recursion on <code>(</code></b>: evaluate the inner expression and treat its result as a single number. The helper returns (value, index of the closing parenthesis) so the caller can continue from there.',
R`
def calculate_full(s):
    s = s.replace(' ', '')
    def helper(i):
        st, num, op = [], 0, '+'
        while i < len(s):
            c = s[i]
            if c.isdigit():
                num = num * 10 + int(c)
            elif c == '(':
                num, i = helper(i + 1)          # i now points at the matching ')'
            if c in '+-*/)' or i == len(s) - 1:
                if op == '+': st.append(num)
                elif op == '-': st.append(-num)
                elif op == '*': st.append(st.pop() * num)
                elif op == '/': st.append(int(st.pop() / num))
                if c == ')': return sum(st), i
                op, num = c, 0
            i += 1
        return sum(st), i
    return helper(0)[0]
`,'O(n) time, O(n) space');

add('Stack & Queue','Hard','Longest Valid Parentheses','lc,lc120','longest-valid-parentheses',
'Keep a stack of indices, starting with a base of -1. On <code>(</code>, push its index. On <code>)</code>, pop. If the stack is now empty, push this index as the new base. Otherwise the current valid run is <code>i - stack[-1]</code>.',
R`
def longest_valid_parentheses(s):
    st, best = [-1], 0
    for i, c in enumerate(s):
        if c == '(':
            st.append(i)
        else:
            st.pop()
            if not st: st.append(i)
            else: best = max(best, i - st[-1])
    return best
`,'O(n) time, O(n) space');

add('Stack & Queue','Medium','Remove K Digits','lc,lc120','remove-k-digits',
'Greedy with a monotonic increasing stack. While the top digit is bigger than the incoming one and you still have removals left, pop it, since a smaller digit earlier always makes a smaller number. Remove any leftover k from the end, then strip leading zeros.',
R`
def remove_k_digits(num, k):
    st = []
    for d in num:
        while k and st and st[-1] > d:
            st.pop(); k -= 1
        st.append(d)
    if k: st = st[:-k]
    return ''.join(st).lstrip('0') or '0'
`,'O(n) time, O(n) space');

add('Trees','Medium','Path Sum II','lc,lc120','path-sum-ii',
'DFS with backtracking. Append the node to the path, subtract its value, and at a leaf with remainder 0 save a <b>copy</b> of the path. Pop the node on the way back up.',
R`
def path_sum_all(root, target):
    res, path = [], []
    def dfs(n, remain):
        if not n: return
        path.append(n.val); remain -= n.val
        if not n.left and not n.right and remain == 0:
            res.append(path[:])
        dfs(n.left, remain); dfs(n.right, remain)
        path.pop()
    dfs(root, target)
    return res
`,'O(n²) worst case (copying paths), O(h) stack');

add('Graphs','Easy','Flood Fill','lc,lc120','flood-fill',
'DFS (or BFS) from the start pixel, recoloring the 4-connected cells that have the original color. If the new color equals the old one, return right away, or the recursion never ends.',
R`
def flood_fill(img, sr, sc, color):
    old = img[sr][sc]
    if old == color: return img
    R, C = len(img), len(img[0])
    def dfs(r, c):
        if 0 <= r < R and 0 <= c < C and img[r][c] == old:
            img[r][c] = color
            dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1)
    dfs(sr, sc)
    return img
`,'O(R·C) time, O(R·C) stack');

add('Graphs','Medium','Number of Connected Components in an Undirected Graph','lc,lc120','number-of-connected-components-in-an-undirected-graph',
'Union-Find: start with n components. Each edge that joins two different roots merges two components, so subtract 1. DFS from each unvisited node works too.',
R`
def count_components(n, edges):
    parent = list(range(n))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]; x = parent[x]
        return x
    comps = n
    for u, v in edges:
        ru, rv = find(u), find(v)
        if ru != rv:
            parent[ru] = rv; comps -= 1
    return comps
`,'O(E · α(n)) time, O(n) space');

add('Graphs','Medium','Keys and Rooms','lc,lc120','keys-and-rooms',
'Rooms are nodes and keys are edges. DFS from room 0 with a visited set. You can visit every room only if every room is reachable.',
R`
def can_visit_all_rooms(rooms):
    seen, st = {0}, [0]
    while st:
        for k in rooms[st.pop()]:
            if k not in seen:
                seen.add(k); st.append(k)
    return len(seen) == len(rooms)
`,'O(rooms + keys) time, O(rooms) space');

add('Graphs','Medium','Lexicographically Smallest Equivalent String','lc,lc120','lexicographically-smallest-equivalent-string',
'Union-Find over the 26 letters. Each pair s1[i] ~ s2[i] unions the two letters. Always make the <b>smaller letter the root</b>, so find(c) returns the smallest equivalent letter. Then map every character of baseStr through find.',
R`
def smallest_equivalent_string(s1, s2, base):
    parent = list(range(26))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]; x = parent[x]
        return x
    for a, b in zip(s1, s2):
        ra, rb = find(ord(a) - 97), find(ord(b) - 97)
        if ra != rb: parent[max(ra, rb)] = min(ra, rb)
    return ''.join(chr(find(ord(c) - 97) + 97) for c in base)
`,'O((n + m) · α) time, O(1) space');

add('Trie','Hard','Concatenated Words','lc,lc120','concatenated-words',
'For each word, run Word Break against the dictionary, but don\'t let the word match itself as a single piece (j = 0 and i = len). A set lookup is enough for each piece. A trie can make it faster on huge inputs.',
R`
def find_all_concatenated_words(words):
    wset, res = set(words), []
    for w in words:
        if not w: continue
        dp = [True] + [False] * len(w)
        for i in range(1, len(w) + 1):
            for j in range(i):
                if dp[j] and w[j:i] in wset and not (j == 0 and i == len(w)):
                    dp[i] = True; break
        if dp[-1]: res.append(w)
    return res
`,'O(n · L³) time (L = word length), O(n · L) space');

add('Heap & Hash','Medium','Analyze User Website Visit Pattern','lc,lc120','analyze-user-website-visit-pattern',
'Sort the visits by timestamp and group the websites by user. For each user, build the <b>set</b> of 3-site patterns in visit order (a set, so each user counts at most once per pattern). Count the patterns across users and return the most common, breaking ties by the lexicographically smallest.',
R`
from itertools import combinations

def most_visited_pattern(username, timestamp, website):
    visits = defaultdict(list)
    for t, u, w in sorted(zip(timestamp, username, website)):
        visits[u].append(w)
    score = Counter()
    for sites in visits.values():
        score.update(set(combinations(sites, 3)))
    return list(min(score, key=lambda p: (-score[p], p)))
`,'O(U · k³) time where k = visits per user, O(patterns) space');

add('Dynamic Programming','Hard','Candy','lc,lc120','candy',
'Make two greedy passes. Left to right: if a child\'s rating is higher than the left neighbor\'s, they get one more candy than that neighbor. Right to left: if higher than the right neighbor\'s, take <code>max(current, right + 1)</code>. Sum the candies.',
R`
def candy(ratings):
    n = len(ratings); c = [1] * n
    for i in range(1, n):
        if ratings[i] > ratings[i - 1]: c[i] = c[i - 1] + 1
    for i in range(n - 2, -1, -1):
        if ratings[i] > ratings[i + 1]: c[i] = max(c[i], c[i + 1] + 1)
    return sum(c)
`,'O(n) time, O(n) space');

add('Dynamic Programming','Hard','Maximum Profit in Job Scheduling','lc,lc120','maximum-profit-in-job-scheduling',
'Weighted interval scheduling. Sort the jobs by end time. <code>dp[i]</code> is the best profit using the first i jobs: either skip job i (dp[i-1]), or take it and add the best profit from jobs that end at or before its start, found by binary search on the end times.',
R`
def job_scheduling(start, end, profit):
    jobs = sorted(zip(end, start, profit))
    ends = [e for e, _, _ in jobs]
    dp = [0] * (len(jobs) + 1)
    for i, (e, s, p) in enumerate(jobs):
        j = bisect_right(ends, s, 0, i)          # jobs ending <= s
        dp[i + 1] = max(dp[i], dp[j] + p)
    return dp[-1]
`,'O(n log n) time, O(n) space');

add('Backtracking','Medium','Valid Sudoku','lc,lc120','valid-sudoku',
'One pass with a set for each row, column and 3×3 box (box index <code>r//3*3 + c//3</code>). Seeing a digit that\'s already in one of its sets means the board is invalid. Empty cells don\'t need to be solvable.',
R`
def is_valid_sudoku(board):
    rows = [set() for _ in range(9)]; cols = [set() for _ in range(9)]
    boxes = [set() for _ in range(9)]
    for r in range(9):
        for c in range(9):
            d = board[r][c]
            if d == '.': continue
            b = r // 3 * 3 + c // 3
            if d in rows[r] or d in cols[c] or d in boxes[b]: return False
            rows[r].add(d); cols[c].add(d); boxes[b].add(d)
    return True
`,'O(81) time, O(81) space');

add('Math & Simulation','Easy','Palindrome Number','lc,lc120','palindrome-number',
'Reverse only the <b>second half</b> of the digits, so there\'s no string conversion and no overflow risk. Negative numbers, and numbers ending in 0 other than 0 itself, can\'t be palindromes. Stop once the reversed half is ≥ what\'s left.',
R`
def is_palindrome_number(x):
    if x < 0 or (x % 10 == 0 and x != 0): return False
    rev = 0
    while x > rev:
        rev = rev * 10 + x % 10
        x //= 10
    return x == rev or x == rev // 10
`,'O(log₁₀ n) time, O(1) space');

add('Math & Simulation','Medium','Integer to Roman','lc,lc120','integer-to-roman',
'Greedy over a value table that includes the subtractive pairs (900 CM, 400 CD, 90 XC, 40 XL, 9 IX, 4 IV). Repeatedly take the largest value that fits.',
R`
def int_to_roman(num):
    table = [(1000, 'M'), (900, 'CM'), (500, 'D'), (400, 'CD'), (100, 'C'), (90, 'XC'),
             (50, 'L'), (40, 'XL'), (10, 'X'), (9, 'IX'), (5, 'V'), (4, 'IV'), (1, 'I')]
    res = []
    for v, sym in table:
        q, num = divmod(num, v)
        res.append(sym * q)
    return ''.join(res)
`,'O(1) time (bounded input), O(1) space');

add('Math & Simulation','Easy','Fizz Buzz','lc,lc120','fizz-buzz',
'Check divisibility by 15 first (or build the string from "Fizz" and "Buzz" pieces so adding a new rule is easy, which is the kind of extensibility an interviewer may ask about).',
R`
def fizz_buzz(n):
    res = []
    for i in range(1, n + 1):
        s = ('Fizz' if i % 3 == 0 else '') + ('Buzz' if i % 5 == 0 else '')
        res.append(s or str(i))
    return res
`,'O(n) time, O(1) extra space');

add('Math & Simulation','Medium','Max Difference You Can Get From Changing an Integer','lc,lc120','max-difference-you-can-get-from-changing-an-integer',
'Largest number: replace every copy of the first digit that isn\'t 9 with 9. Smallest number: if the first digit isn\'t 1, replace all its copies with 1 (no leading zero allowed). Otherwise replace the first later digit that isn\'t 0 or 1 with 0. Return the difference. (The Top 120 list shows this as #1932 Hard; it\'s actually #1432 Medium.)',
R`
def max_diff(num):
    s = str(num)
    a = s
    for c in s:
        if c != '9':
            a = s.replace(c, '9'); break
    b = s
    if s[0] != '1':
        b = s.replace(s[0], '1')
    else:
        for c in s[1:]:
            if c not in '01':
                b = s.replace(c, '0'); break
    return int(a) - int(b)
`,'O(d) time for d digits, O(d) space');

add('Design','Medium','Design Tic-Tac-Toe','lc,lc120','design-tic-tac-toe',
'Don\'t scan the board on every move. Keep running sums for each row, each column, and the two diagonals, adding +1 for player 1 and -1 for player 2. A player wins when any of those sums reaches ±n. Each move is O(1).',
R`
class TicTacToe:
    def __init__(self, n):
        self.n = n
        self.rows, self.cols = [0] * n, [0] * n
        self.diag = self.anti = 0
    def move(self, row, col, player):
        d = 1 if player == 1 else -1
        self.rows[row] += d; self.cols[col] += d
        if row == col: self.diag += d
        if row + col == self.n - 1: self.anti += d
        if self.n in (abs(self.rows[row]), abs(self.cols[col]), abs(self.diag), abs(self.anti)):
            return player
        return 0
`,'O(1) per move, O(n) space');

add('Design','Hard','LFU Cache','lc,lc120','lfu-cache',
'Evict the least <i>frequently</i> used key, and among ties the least recently used. Keep three things: key → value, key → frequency, and frequency → an OrderedDict of keys in LRU order. Also track <code>min_freq</code>. Touching a key moves it from bucket f to bucket f+1. When a new key is inserted, <code>min_freq</code> resets to 1. Every operation is O(1).',
R`
class LFUCache:
    def __init__(self, capacity):
        self.cap = capacity
        self.val, self.freq = {}, {}
        self.buckets = defaultdict(OrderedDict)      # freq -> keys in LRU order
        self.min_freq = 0

    def _touch(self, key):
        f = self.freq[key]
        del self.buckets[f][key]
        if not self.buckets[f]:
            del self.buckets[f]
            if self.min_freq == f: self.min_freq += 1
        self.freq[key] = f + 1
        self.buckets[f + 1][key] = None

    def get(self, key):
        if key not in self.val: return -1
        self._touch(key)
        return self.val[key]

    def put(self, key, value):
        if self.cap == 0: return
        if key in self.val:
            self.val[key] = value; self._touch(key); return
        if len(self.val) == self.cap:
            old, _ = self.buckets[self.min_freq].popitem(last=False)
            if not self.buckets[self.min_freq]: del self.buckets[self.min_freq]
            del self.val[old], self.freq[old]
        self.val[key], self.freq[key] = value, 1
        self.buckets[1][key] = None
        self.min_freq = 1
`,'O(1) per op, O(capacity) space');

add('Design','Hard','Design Skiplist','lc,lc120','design-skiplist',
'A sorted linked list with extra "express lanes". Each node gets a random level: level k with probability 1/2ᵏ. To search, start at the top lane and move right while the next value is smaller than the target, then drop down a level. Insert and erase record the last node visited on each level (<code>update</code>) and splice the node in or out there. Expected O(log n) per operation.',
R`
class Skiplist:
    MAX = 16
    class Node:
        def __init__(self, v, lvl): self.v, self.nxt = v, [None] * lvl

    def __init__(self):
        self.head = Skiplist.Node(-1, Skiplist.MAX); self.level = 1

    def _path(self, target):
        update, cur = [None] * Skiplist.MAX, self.head
        for i in range(self.level - 1, -1, -1):
            while cur.nxt[i] and cur.nxt[i].v < target: cur = cur.nxt[i]
            update[i] = cur
        return update

    def search(self, target):
        nxt = self._path(target)[0].nxt[0]
        return nxt is not None and nxt.v == target

    def add(self, num):
        update, lvl = self._path(num), 1
        while lvl < Skiplist.MAX and random.random() < 0.5: lvl += 1
        if lvl > self.level:
            for i in range(self.level, lvl): update[i] = self.head
            self.level = lvl
        node = Skiplist.Node(num, lvl)
        for i in range(lvl):
            node.nxt[i] = update[i].nxt[i]; update[i].nxt[i] = node

    def erase(self, num):
        update = self._path(num); node = update[0].nxt[0]
        if not node or node.v != num: return False
        for i in range(len(node.nxt)):
            if update[i].nxt[i] is node: update[i].nxt[i] = node.nxt[i]
        return True
`,'Expected O(log n) per op, O(n) space');
