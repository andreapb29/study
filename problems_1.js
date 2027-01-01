// ===== Arrays & Hashing =====
add('Arrays & Hashing','Medium','Largest Sum Contiguous Subarray (Kadane)','gfg,lc','maximum-subarray',
'Kadane\'s algorithm. At each element, either extend the current subarray or start fresh at this element: <code>cur = max(x, cur + x)</code>. Track the best <code>cur</code> seen. If a running sum goes negative, it can only hurt what comes after it, so drop it.',
R`
def max_subarray(a):
    best = cur = a[0]
    for x in a[1:]:
        cur = max(x, cur + x)
        best = max(best, cur)
    return best
`,'O(n) time, O(1) space');

add('Arrays & Hashing','Easy','Two Sum','lc','two-sum',
'One pass with a hash map from value to index. For each <code>x</code>, check whether <code>target - x</code> has already been seen. If it has, you have the pair. If not, store <code>x</code>.',
R`
def two_sum(a, target):
    idx = {}
    for i, x in enumerate(a):
        if target - x in idx:
            return [idx[target - x], i]
        idx[x] = i
    return []
`,'O(n) time, O(n) space');

add('Arrays & Hashing','Easy','Count Pairs with Given Sum','gfg','',
'Same idea as Two Sum, but count instead of returning. While scanning, every earlier occurrence of <code>k - x</code> forms a pair with <code>x</code>. Keep a Counter of the values seen so far.',
R`
def count_pairs(a, k):
    seen, cnt = Counter(), 0
    for x in a:
        cnt += seen[k - x]
        seen[x] += 1
    return cnt
`,'O(n) time, O(n) space');

add('Arrays & Hashing','Medium','Search in a Row-wise and Column-wise Sorted Matrix','gfg,lc','search-a-2d-matrix-ii',
'Start at the <b>top-right</b> corner. If the value is bigger than the target, the whole column below it is bigger too, so move left. If it\'s smaller, the whole row to its left is smaller, so move down. Each step rules out a row or a column.',
R`
def search_matrix(m, t):
    if not m: return False
    r, c = 0, len(m[0]) - 1
    while r < len(m) and c >= 0:
        if m[r][c] == t: return True
        if m[r][c] > t: c -= 1
        else: r += 1
    return False
`,'O(m + n) time, O(1) space');

add('Arrays & Hashing','Medium','Spiral Matrix','gfg,lc','spiral-matrix',
'Keep four boundaries: top, bottom, left, right. Walk the top row, then the right column, then the bottom row (reversed), then the left column (upward), shrinking the matching boundary after each one. Re-check <code>top &lt;= bottom</code> and <code>left &lt;= right</code> before the last two walks so a single remaining row or column isn\'t added twice.',
R`
def spiral(m):
    res = []
    top, bot, left, right = 0, len(m) - 1, 0, len(m[0]) - 1
    while top <= bot and left <= right:
        for j in range(left, right + 1): res.append(m[top][j])
        top += 1
        for i in range(top, bot + 1): res.append(m[i][right])
        right -= 1
        if top <= bot:
            for j in range(right, left - 1, -1): res.append(m[bot][j])
            bot -= 1
        if left <= right:
            for i in range(bot, top - 1, -1): res.append(m[i][left])
            left += 1
    return res
`,'O(m·n) time, O(1) extra space');

add('Arrays & Hashing','Medium','Array Rotation','gfg,lc','rotate-array',
'Reversal trick, rotating right by k: reverse the whole array, then reverse the first k elements, then reverse the rest. Use <code>k %= n</code> first. To rotate <i>left</i> by d, reverse the first d, then the rest, then the whole array.',
R`
def rotate(a, k):          # rotate right by k, in place
    n = len(a); k %= n
    def rev(i, j):
        while i < j:
            a[i], a[j] = a[j], a[i]
            i += 1; j -= 1
    rev(0, n - 1); rev(0, k - 1); rev(k, n - 1)
`,'O(n) time, O(1) space');

add('Arrays & Hashing','Hard','Trapping Rain Water','gfg,lc','trapping-rain-water',
'Water above bar i = <code>min(maxLeft, maxRight) - h[i]</code>. Two pointers: always move the side with the <b>smaller</b> height. That side\'s water level is limited by its own running max, because the other side is known to be at least as tall.',
R`
def trap(h):
    l, r = 0, len(h) - 1
    lmax = rmax = water = 0
    while l < r:
        if h[l] < h[r]:
            lmax = max(lmax, h[l]); water += lmax - h[l]; l += 1
        else:
            rmax = max(rmax, h[r]); water += rmax - h[r]; r -= 1
    return water
`,'O(n) time, O(1) space');

add('Arrays & Hashing','Easy','Subarray with Least Average (size k)','gfg','',
'A fixed-size window of length k has the least average exactly when it has the least sum. Slide the window: add the incoming element, subtract the outgoing one, and keep the start index of the smallest sum.',
R`
def least_average_start(a, k):
    cur = sum(a[:k]); best, start = cur, 0
    for i in range(k, len(a)):
        cur += a[i] - a[i - k]
        if cur < best:
            best, start = cur, i - k + 1
    return start            # the subarray is a[start:start + k]
`,'O(n) time, O(1) space');

add('Arrays & Hashing','Easy','Convert Array into Zig-Zag Fashion','gfg','',
'Goal: <code>a[0] &lt; a[1] &gt; a[2] &lt; a[3] …</code>. One pass with a flag that alternates the expected relation. If a pair breaks it, swap them. Swapping can\'t break the previous pair: swapping in a smaller value after a ">" step, or a bigger one after a "&lt;" step, still satisfies it.',
R`
def zigzag(a):
    less = True                       # expect a[i] < a[i+1]
    for i in range(len(a) - 1):
        if (less and a[i] > a[i + 1]) or (not less and a[i] < a[i + 1]):
            a[i], a[i + 1] = a[i + 1], a[i]
        less = not less
    return a
`,'O(n) time, O(1) space');

add('Arrays & Hashing','Medium','Find Duplicates in an Array','gfg,lc','find-all-duplicates-in-an-array',
'Values are in 1..n, so each value can point at an index. When you see <code>x</code>, flip the sign of <code>a[|x|-1]</code>. If that slot is already negative, you\'ve seen <code>x</code> before. (The GfG version uses 0..n-1: use index <code>x</code> instead, or just use a Counter if O(n) space is allowed.)',
R`
def find_duplicates(a):          # values in 1..n
    res = []
    for x in a:
        i = abs(x) - 1
        if a[i] < 0: res.append(abs(x))
        else: a[i] = -a[i]
    return res
`,'O(n) time, O(1) extra space');

add('Arrays & Hashing','Medium','Find a Triplet that Sums to a Given Value','gfg','',
'Sort, then fix the first element <code>a[i]</code> and run two pointers over the rest. Sum too small: move <code>l</code> right. Too big: move <code>r</code> left.',
R`
def has_triplet(a, target):
    a.sort()
    for i in range(len(a) - 2):
        l, r = i + 1, len(a) - 1
        while l < r:
            s = a[i] + a[l] + a[r]
            if s == target: return True
            if s < target: l += 1
            else: r -= 1
    return False
`,'O(n²) time, O(1) extra space');

add('Arrays & Hashing','Medium','3Sum','lc','3sum',
'Same as the triplet problem, but return <b>all unique</b> triplets that sum to 0. Skip duplicate values for <code>i</code>. After a match, move <code>l</code> past any duplicates.',
R`
def three_sum(a):
    a.sort(); res = []
    for i in range(len(a) - 2):
        if i and a[i] == a[i - 1]: continue
        l, r = i + 1, len(a) - 1
        while l < r:
            s = a[i] + a[l] + a[r]
            if s < 0: l += 1
            elif s > 0: r -= 1
            else:
                res.append([a[i], a[l], a[r]])
                l += 1
                while l < r and a[l] == a[l - 1]: l += 1
    return res
`,'O(n²) time, O(1) extra space (excluding output)');

add('Arrays & Hashing','Medium','Product of Array Except Self','lc','product-of-array-except-self',
'Without using division: answer[i] = (product of everything to the left) × (product of everything to the right). Fill prefix products in one pass, then multiply in suffix products on a second pass going backwards.',
R`
def product_except_self(a):
    n = len(a); res = [1] * n
    pre = 1
    for i in range(n):
        res[i] = pre; pre *= a[i]
    suf = 1
    for i in range(n - 1, -1, -1):
        res[i] *= suf; suf *= a[i]
    return res
`,'O(n) time, O(1) extra space (output excluded)');

add('Arrays & Hashing','Medium','Group Anagrams','lc','group-anagrams',
'Anagrams share a canonical key. Use the sorted string, or a 26-length count tuple to get O(k) per word. Group the words in a dict by that key.',
R`
def group_anagrams(words):
    groups = defaultdict(list)
    for w in words:
        groups[''.join(sorted(w))].append(w)
    return list(groups.values())
`,'O(n·k log k) time (O(n·k) with count keys), O(n·k) space');

add('Arrays & Hashing','Medium','Longest Consecutive Sequence','lc','longest-consecutive-sequence',
'Put everything in a set. Only start counting from numbers that begin a run (<code>x-1</code> is not in the set). Each number is visited at most twice, so the whole thing is O(n) without sorting.',
R`
def longest_consecutive(a):
    s, best = set(a), 0
    for x in s:
        if x - 1 not in s:
            y = x
            while y + 1 in s: y += 1
            best = max(best, y - x + 1)
    return best
`,'O(n) time, O(n) space');

add('Arrays & Hashing','Medium','Subarray Sum Equals K','lc','subarray-sum-equals-k',
'Prefix sums: the sum of subarray (j, i] = <code>pre[i] - pre[j]</code>. Count how many earlier prefixes equal <code>pre - k</code>. Seed the map with {0: 1} for subarrays that start at index 0. Sliding window does not work here because values can be negative.',
R`
def subarray_sum(a, k):
    cnt = Counter({0: 1}); pre = res = 0
    for x in a:
        pre += x
        res += cnt[pre - k]
        cnt[pre] += 1
    return res
`,'O(n) time, O(n) space');

add('Arrays & Hashing','Medium','Container With Most Water','lc','container-with-most-water',
'Two pointers at both ends. Area = width × the shorter height. Move the <b>shorter</b> pointer inward. Moving the taller one can never give more area, because width shrinks and height is still capped by the shorter line.',
R`
def max_area(h):
    l, r, best = 0, len(h) - 1, 0
    while l < r:
        best = max(best, (r - l) * min(h[l], h[r]))
        if h[l] < h[r]: l += 1
        else: r -= 1
    return best
`,'O(n) time, O(1) space');

add('Arrays & Hashing','Easy','Majority Element','lc','majority-element',
'Boyer-Moore voting: keep a candidate and a counter. Same value: +1. Different value: -1. When the counter hits 0, switch candidate. The majority element (more than n/2 occurrences) is always left standing.',
R`
def majority_element(a):
    cand, cnt = None, 0
    for x in a:
        if cnt == 0: cand = x
        cnt += 1 if x == cand else -1
    return cand
`,'O(n) time, O(1) space');

add('Arrays & Hashing','Medium','Rotate Image','lc','rotate-image',
'A 90° clockwise rotation equals a <b>transpose</b> (swap m[i][j] and m[j][i]) followed by <b>reversing each row</b>. Both steps are in place.',
R`
def rotate_image(m):
    n = len(m)
    for i in range(n):
        for j in range(i + 1, n):
            m[i][j], m[j][i] = m[j][i], m[i][j]
    for row in m:
        row.reverse()
`,'O(n²) time, O(1) space');

add('Arrays & Hashing','Medium','Set Matrix Zeroes','lc','set-matrix-zeroes',
'First record which rows and columns contain a zero, then zero them out in a second pass. Follow-up (O(1) space): use the first row and first column as the markers, plus one flag for whether row 0 itself had a zero.',
R`
def set_zeroes(m):
    rows, cols = set(), set()
    for i, row in enumerate(m):
        for j, v in enumerate(row):
            if v == 0: rows.add(i); cols.add(j)
    for i in range(len(m)):
        for j in range(len(m[0])):
            if i in rows or j in cols: m[i][j] = 0
`,'O(m·n) time, O(m + n) space (O(1) with the marker trick)');

add('Arrays & Hashing','Medium','Next Permutation','lc','next-permutation',
'From the right, find the first <code>i</code> with <code>a[i] &lt; a[i+1]</code> (the pivot). From the right again, find the first <code>a[j] &gt; a[i]</code> and swap them. Then reverse the suffix after <code>i</code> so it becomes the smallest ordering. If there\'s no pivot, reverse the whole array.',
R`
def next_permutation(a):
    i = len(a) - 2
    while i >= 0 and a[i] >= a[i + 1]: i -= 1
    if i >= 0:
        j = len(a) - 1
        while a[j] <= a[i]: j -= 1
        a[i], a[j] = a[j], a[i]
    a[i + 1:] = reversed(a[i + 1:])
`,'O(n) time, O(1) space');

add('Arrays & Hashing','Easy','Merge Sorted Array','lc','merge-sorted-array',
'Fill <code>nums1</code> from the <b>back</b>, so nothing gets overwritten: compare the largest remaining element of each array and write the bigger one at the end.',
R`
def merge(nums1, m, nums2, n):
    i, j, k = m - 1, n - 1, m + n - 1
    while j >= 0:
        if i >= 0 and nums1[i] > nums2[j]:
            nums1[k] = nums1[i]; i -= 1
        else:
            nums1[k] = nums2[j]; j -= 1
        k -= 1
`,'O(m + n) time, O(1) space');

add('Arrays & Hashing','Medium','Find the Duplicate Number','lc','find-the-duplicate-number',
'Treat <code>i → a[i]</code> as a linked list. The duplicate value is where the cycle starts, so use Floyd\'s cycle detection (tortoise and hare), just like Linked List Cycle II. This doesn\'t modify the array and uses O(1) space.',
R`
def find_duplicate(a):
    slow = fast = a[0]
    while True:
        slow, fast = a[slow], a[a[fast]]
        if slow == fast: break
    slow = a[0]
    while slow != fast:
        slow, fast = a[slow], a[fast]
    return slow
`,'O(n) time, O(1) space');

add('Arrays & Hashing','Medium','Maximum Product Subarray','lc','maximum-product-subarray',
'Track both the max <b>and</b> the min product ending at each index, since a negative number turns the smallest product into the largest. Swap them when <code>x &lt; 0</code>.',
R`
def max_product(a):
    best = hi = lo = a[0]
    for x in a[1:]:
        if x < 0: hi, lo = lo, hi
        hi = max(x, hi * x)
        lo = min(x, lo * x)
        best = max(best, hi)
    return best
`,'O(n) time, O(1) space');

add('Arrays & Hashing','Medium','Gas Station','lc','gas-station',
'If total gas is less than total cost, it\'s impossible. Otherwise, scan once with a running tank. Whenever it goes negative, none of the stations from the current start up to here can work, so restart from <code>i+1</code>.',
R`
def can_complete_circuit(gas, cost):
    if sum(gas) < sum(cost): return -1
    tank = start = 0
    for i in range(len(gas)):
        tank += gas[i] - cost[i]
        if tank < 0:
            start, tank = i + 1, 0
    return start
`,'O(n) time, O(1) space');

// ===== Strings =====
add('Strings','Medium','Validate an IP Address','gfg,lc','validate-ip-address',
'Split on <code>.</code> for IPv4: exactly 4 parts, each all digits, no leading zeros (<code>str(int(p)) == p</code>), value 0–255. For IPv6, split on <code>:</code>: exactly 8 parts, each 1–4 hex characters. The GfG version only checks IPv4.',
R`
def valid_ip(q):
    def v4(p):
        return p.isdigit() and str(int(p)) == p and 0 <= int(p) <= 255
    def v6(p):
        return 1 <= len(p) <= 4 and all(c in '0123456789abcdefABCDEF' for c in p)
    if q.count('.') == 3 and all(v4(p) for p in q.split('.')): return 'IPv4'
    if q.count(':') == 7 and all(v6(p) for p in q.split(':')): return 'IPv6'
    return 'Neither'
`,'O(n) time, O(n) space');

add('Strings','Medium','Multiply Strings','gfg,lc','multiply-strings',
'Grade-school multiplication into an array of length <code>len(a)+len(b)</code>. Digit i × digit j lands at position <code>i+j+1</code> and its carry goes to <code>i+j</code>. Strip leading zeros at the end.',
R`
def multiply(a, b):
    if a == '0' or b == '0': return '0'
    res = [0] * (len(a) + len(b))
    for i in range(len(a) - 1, -1, -1):
        for j in range(len(b) - 1, -1, -1):
            p = int(a[i]) * int(b[j]) + res[i + j + 1]
            res[i + j + 1] = p % 10
            res[i + j] += p // 10
    return ''.join(map(str, res)).lstrip('0')
`,'O(m·n) time, O(m + n) space');

add('Strings','Medium','Implement Atoi (String to Integer)','gfg,lc','string-to-integer-atoi',
'Mostly about handling edge cases cleanly: skip leading spaces, read an optional sign, read digits until the first non-digit, then clamp to the 32-bit range. Ask the interviewer what to return for invalid input.',
R`
def my_atoi(s):
    s = s.lstrip(' '); i, sign, n = 0, 1, 0
    if i < len(s) and s[i] in '+-':
        sign = -1 if s[i] == '-' else 1
        i += 1
    while i < len(s) and s[i].isdigit():
        n = n * 10 + int(s[i]); i += 1
    return max(-2**31, min(2**31 - 1, sign * n))
`,'O(n) time, O(1) space');

add('Strings','Easy','Check if a String is Rotated by Two Places','gfg','',
'Build the only two candidates directly: rotate left by 2 (<code>a[2:] + a[:2]</code>) or right by 2 (<code>a[-2:] + a[:-2]</code>), and compare each with <code>b</code>.',
R`
def rotated_by_two(a, b):
    if len(a) != len(b): return False
    if len(a) <= 2: return a == b
    return b == a[2:] + a[:2] or b == a[-2:] + a[:-2]
`,'O(n) time, O(n) space');

add('Strings','Medium','Longest Repeating Subsequence','gfg','',
'This is LCS of the string with itself, with one extra rule: the matched characters must come from <b>different indices</b> (<code>i != j</code>).',
R`
def longest_repeating_subsequence(s):
    n = len(s); dp = [[0] * (n + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        for j in range(1, n + 1):
            if s[i - 1] == s[j - 1] and i != j:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[n][n]
`,'O(n²) time, O(n²) space');

add('Strings','Easy','Roman Number to Integer','gfg,lc','roman-to-integer',
'Add each symbol\'s value, but if a symbol is smaller than the one after it (IV, IX, XL…), subtract it instead.',
R`
def roman_to_int(s):
    v = {'I': 1, 'V': 5, 'X': 10, 'L': 50, 'C': 100, 'D': 500, 'M': 1000}
    total = 0
    for i, c in enumerate(s):
        if i + 1 < len(s) and v[c] < v[s[i + 1]]: total -= v[c]
        else: total += v[c]
    return total
`,'O(n) time, O(1) space');

add('Strings','Medium','Longest Substring Without Repeating Characters','gfg,lc','longest-substring-without-repeating-characters',
'Sliding window plus a map of each character\'s last index. When you see a repeat that\'s inside the current window, jump the window\'s start to just past its previous position. (The GfG sheet lists this twice, as "Length of the longest substring" and this one.)',
R`
def length_of_longest_substring(s):
    last, start, best = {}, 0, 0
    for i, c in enumerate(s):
        if c in last and last[c] >= start:
            start = last[c] + 1
        last[c] = i
        best = max(best, i - start + 1)
    return best
`,'O(n) time, O(min(n, alphabet)) space');

add('Strings','Easy','String Formation from Substring (Repeated Substring Pattern)','gfg,lc','repeated-substring-pattern',
'Check whether <code>s</code> is some substring repeated. Trick: if it is, <code>s</code> shows up inside <code>(s + s)</code> with the first and last characters removed. Alternative: try every divisor length d of n and check <code>s[:d] * (n // d) == s</code>.',
R`
def repeated_substring_pattern(s):
    return s in (s + s)[1:-1]
`,'O(n) average time with Python\'s substring search, O(n) space');

add('Strings','Easy','Check if Two Strings are Anagrams','gfg,lc','valid-anagram',
'Compare character counts. Use a Counter, or a 26-length array for lowercase letters. Different lengths mean they can\'t be anagrams.',
R`
def is_anagram(a, b):
    return len(a) == len(b) and Counter(a) == Counter(b)
`,'O(n) time, O(alphabet) space');

add('Strings','Medium','Look-and-Say Sequence (Count and Say)','gfg,lc','count-and-say',
'Build each term from the previous one by reading off groups of equal digits: "1211" becomes one 1, one 2, two 1s → "111221".',
R`
def count_and_say(n):
    s = '1'
    for _ in range(n - 1):
        out, i = [], 0
        while i < len(s):
            j = i
            while j < len(s) and s[j] == s[i]: j += 1
            out.append(str(j - i) + s[i])
            i = j
        s = ''.join(out)
    return s
`,'O(n · L) where L is the length of the terms');

add('Strings','Easy','Remove Minimum Characters so Two Strings Become Anagrams','gfg','',
'Count each string\'s characters. Any surplus on either side has to be deleted, so the answer is the sum of <code>|countA[c] - countB[c]|</code> over all characters.',
R`
def min_removals(a, b):
    ca, cb = Counter(a), Counter(b)
    return sum(abs(ca[c] - cb[c]) for c in set(a) | set(b))
`,'O(n + m) time, O(alphabet) space');

add('Strings','Hard','Smallest Window Containing All Characters of Another String','gfg,lc','minimum-window-substring',
'Variable sliding window. <code>need</code> holds the counts still required and <code>missing</code> is how many characters are still owed. Expand right until <code>missing == 0</code>, then shrink from the left as far as possible while the window stays valid, recording the best window.',
R`
def min_window(s, t):
    need, missing = Counter(t), len(t)
    l = start = 0; best = float('inf')
    for r, c in enumerate(s):
        if need[c] > 0: missing -= 1
        need[c] -= 1
        while missing == 0:
            if r - l + 1 < best: best, start = r - l + 1, l
            need[s[l]] += 1
            if need[s[l]] > 0: missing += 1
            l += 1
    return '' if best == float('inf') else s[start:start + best]
`,'O(|s| + |t|) time, O(alphabet) space');

add('Strings','Medium','Longest Palindromic Substring','lc','longest-palindromic-substring',
'Expand around each center. There are 2n-1 centers: each character (odd lengths) and each gap between characters (even lengths). Expand while both ends match and keep the longest.',
R`
def longest_palindrome(s):
    best = ''
    for i in range(len(s)):
        for l, r in ((i, i), (i, i + 1)):
            while l >= 0 and r < len(s) and s[l] == s[r]:
                l -= 1; r += 1
            if r - l - 1 > len(best): best = s[l + 1:r]
    return best
`,'O(n²) time, O(1) space');

add('Strings','Easy','Valid Palindrome','lc','valid-palindrome',
'Two pointers moving inward. Skip anything that isn\'t a letter or digit and compare case-insensitively.',
R`
def is_palindrome(s):
    l, r = 0, len(s) - 1
    while l < r:
        if not s[l].isalnum(): l += 1
        elif not s[r].isalnum(): r -= 1
        elif s[l].lower() != s[r].lower(): return False
        else: l += 1; r -= 1
    return True
`,'O(n) time, O(1) space');

add('Strings','Medium','Longest Repeating Character Replacement','lc','longest-repeating-character-replacement',
'A window is valid if <code>length - maxFreq &lt;= k</code>, meaning you can replace every character except the most common one. Expand right; shrink left when the window becomes invalid. <code>maxFreq</code> never needs to go down, because only a larger max can produce a longer answer.',
R`
def character_replacement(s, k):
    cnt = Counter(); l = maxf = best = 0
    for r, c in enumerate(s):
        cnt[c] += 1; maxf = max(maxf, cnt[c])
        while (r - l + 1) - maxf > k:
            cnt[s[l]] -= 1; l += 1
        best = max(best, r - l + 1)
    return best
`,'O(n) time, O(alphabet) space');

add('Strings','Medium','Find All Anagrams in a String','lc','find-all-anagrams-in-a-string',
'Fixed-size window of length <code>len(p)</code>. Keep a Counter of the window and compare it with <code>p</code>\'s counts at each position. Comparing is O(26), so the total is linear.',
R`
def find_anagrams(s, p):
    need, win, res = Counter(p), Counter(), []
    for i, c in enumerate(s):
        win[c] += 1
        if i >= len(p):
            out = s[i - len(p)]
            win[out] -= 1
            if win[out] == 0: del win[out]
        if win == need: res.append(i - len(p) + 1)
    return res
`,'O(n · alphabet) time, O(alphabet) space');

add('Strings','Easy','Most Common Word','lc','most-common-word',
'Normalize: lowercase it and pull out the words with a regex so punctuation is dropped. Count the words that aren\'t banned and return the most frequent. This one is an Amazon OA classic.',
R`
def most_common_word(paragraph, banned):
    words = re.findall(r'[a-z]+', paragraph.lower())
    ban = set(banned)
    return Counter(w for w in words if w not in ban).most_common(1)[0][0]
`,'O(n) time, O(n) space');

add('Strings','Medium','Reorder Data in Log Files','lc','reorder-data-in-log-files',
'A custom sort key. Letter-logs get <code>(0, content, identifier)</code>. Digit-logs get <code>(1,)</code>, so they go after the letter-logs, and because Python\'s sort is <b>stable</b> they keep their original order. Another Amazon OA classic.',
R`
def reorder_log_files(logs):
    def key(log):
        ident, rest = log.split(' ', 1)
        return (0, rest, ident) if rest[0].isalpha() else (1,)
    return sorted(logs, key=key)
`,'O(n log n · L) time, O(n · L) space');

add('Strings','Hard','Integer to English Words','lc','integer-to-english-words',
'Split the number into 3-digit chunks (units, thousand, million, billion). Each chunk under 1000 is converted the same way: hundreds, then tens, then ones, with a special case for 1–19. Watch out for zeros and extra spaces.',
R`
def number_to_words(num):
    if num == 0: return 'Zero'
    below20 = ('One Two Three Four Five Six Seven Eight Nine Ten Eleven Twelve Thirteen '
               'Fourteen Fifteen Sixteen Seventeen Eighteen Nineteen').split()
    tens = 'Twenty Thirty Forty Fifty Sixty Seventy Eighty Ninety'.split()
    def helper(n):                      # n < 1000 -> list of words
        if n == 0: return []
        if n < 20: return [below20[n - 1]]
        if n < 100: return [tens[n // 10 - 2]] + helper(n % 10)
        return [below20[n // 100 - 1], 'Hundred'] + helper(n % 100)
    units, res, i = ['', 'Thousand', 'Million', 'Billion'], [], 0
    while num:
        chunk = num % 1000
        if chunk:
            res = helper(chunk) + ([units[i]] if units[i] else []) + res
        num //= 1000; i += 1
    return ' '.join(res)
`,'O(log₁₀ n) time, O(1) space');
