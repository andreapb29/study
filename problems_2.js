// ===== Linked List =====
add('Linked List','Easy','Reverse a Linked List','gfg,lc','reverse-linked-list',
'Iterate with three pointers: <code>prev</code>, <code>cur</code>, <code>nxt</code>. Point each node back at <code>prev</code>. Save <code>nxt</code> before you overwrite <code>cur.next</code>. Be ready to write the recursive version too.',
R`
def reverse_list(head):
    prev = None
    while head:
        nxt = head.next
        head.next = prev
        prev, head = head, nxt
    return prev
`,'O(n) time, O(1) space');

add('Linked List','Easy','Merge Two Sorted Lists','lc','merge-two-sorted-lists',
'Use a dummy head and a tail pointer. Keep attaching the smaller of the two front nodes, then attach whatever is left of the other list.',
R`
def merge_two_lists(a, b):
    dummy = tail = ListNode()
    while a and b:
        if a.val <= b.val: tail.next, a = a, a.next
        else: tail.next, b = b, b.next
        tail = tail.next
    tail.next = a or b
    return dummy.next
`,'O(m + n) time, O(1) space');

add('Linked List','Medium','Segregate Even and Odd Nodes in a Linked List','gfg','',
'Build two chains with dummy heads, one for even values and one for odd values, keeping the original order. Then connect the end of the even chain to the start of the odd chain and terminate the odd chain. (LeetCode\'s "Odd Even Linked List" does the same thing by <i>position</i>.)',
R`
def segregate_even_odd(head):
    eh = e = ListNode(); oh = o = ListNode()
    while head:
        if head.val % 2 == 0: e.next = head; e = head
        else: o.next = head; o = head
        head = head.next
    e.next = oh.next
    o.next = None
    return eh.next
`,'O(n) time, O(1) space');

add('Linked List','Easy','Detect Loop in a Linked List','gfg,lc','linked-list-cycle',
'Floyd\'s tortoise and hare: <code>slow</code> moves 1 step, <code>fast</code> moves 2. If there\'s a cycle they will eventually meet. If <code>fast</code> reaches the end, there\'s no cycle.',
R`
def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
        if slow is fast: return True
    return False
`,'O(n) time, O(1) space');

add('Linked List','Medium','Remove Loop in Linked List','gfg,lc','linked-list-cycle-ii',
'First find the meeting point with Floyd. Then move one pointer back to head and advance both one step at a time; they meet at the <b>start of the loop</b>. Stop one step before that point to find the last node in the loop, and set its <code>next</code> to None. Handle the case where the loop starts at head separately.',
R`
def remove_loop(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
        if slow is fast: break
    else:
        return head                       # no loop
    slow = head
    if slow is fast:                      # loop starts at head
        while fast.next is not head: fast = fast.next
    else:
        while slow.next is not fast.next:
            slow, fast = slow.next, fast.next
    fast.next = None
    return head
`,'O(n) time, O(1) space');

add('Linked List','Easy','Delete All Occurrences of a Given Key','gfg,lc','remove-linked-list-elements',
'Put a dummy node before head so deleting the head needs no special case. Walk with <code>prev</code> and skip every node whose value equals the key.',
R`
def remove_elements(head, key):
    dummy = prev = ListNode(0, head)
    while prev.next:
        if prev.next.val == key: prev.next = prev.next.next
        else: prev = prev.next
    return dummy.next
`,'O(n) time, O(1) space');

add('Linked List','Medium','Nth Node from the End of Linked List','gfg,lc','remove-nth-node-from-end-of-list',
'Two pointers with a gap of n: move <code>fast</code> n steps ahead, then move both until <code>fast</code> hits the end. <code>slow</code> is then the nth node from the end. The LeetCode version removes that node, so start from a dummy and stop one node early.',
R`
def remove_nth_from_end(head, n):
    dummy = ListNode(0, head)
    fast = slow = dummy
    for _ in range(n): fast = fast.next
    while fast.next:
        fast, slow = fast.next, slow.next
    slow.next = slow.next.next            # slow.next is the nth from end
    return dummy.next
`,'O(n) time, O(1) space');

add('Linked List','Hard','Merge K Sorted Linked Lists','gfg,lc','merge-k-sorted-lists',
'Put the head of each list in a min-heap. Pop the smallest node, attach it to the result, and push that node\'s next. Include the list index in the heap tuple so Python never has to compare two ListNode objects.',
R`
def merge_k_lists(lists):
    h = [(node.val, i, node) for i, node in enumerate(lists) if node]
    heapq.heapify(h)
    dummy = tail = ListNode()
    while h:
        _, i, node = heapq.heappop(h)
        tail.next = node; tail = node
        if node.next: heapq.heappush(h, (node.next.val, i, node.next))
    return dummy.next
`,'O(N log k) time for N total nodes, O(k) space');

add('Linked List','Medium','Flatten a Binary Tree into Linked List','gfg,lc','flatten-binary-tree-to-linked-list',
'Morris-style, in place. At each node that has a left child, find the rightmost node of the left subtree, hang the current right subtree off it, move the left subtree to the right, and set left to None. Then move right.',
R`
def flatten(root):
    cur = root
    while cur:
        if cur.left:
            p = cur.left
            while p.right: p = p.right
            p.right = cur.right
            cur.right, cur.left = cur.left, None
        cur = cur.right
`,'O(n) time, O(1) space');

add('Linked List','Medium','Add Two Numbers Represented by Linked Lists','gfg,lc','add-two-numbers',
'If the digits are stored least-significant first (LeetCode 2), walk both lists together carrying the overflow. If they\'re most-significant first (GfG), reverse both lists first or use stacks, add, then reverse the result.',
R`
def add_two_numbers(l1, l2):
    dummy = tail = ListNode(); carry = 0
    while l1 or l2 or carry:
        s = carry + (l1.val if l1 else 0) + (l2.val if l2 else 0)
        carry, d = divmod(s, 10)
        tail.next = ListNode(d); tail = tail.next
        l1 = l1.next if l1 else None
        l2 = l2.next if l2 else None
    return dummy.next
`,'O(max(m, n)) time, O(1) extra space');

add('Linked List','Easy','Check if a Singly Linked List is Palindrome','gfg,lc','palindrome-linked-list',
'Find the middle with slow/fast pointers, reverse the second half, then compare it node by node with the first half. If the interviewer asks, you can reverse the second half back afterwards to restore the list.',
R`
def is_palindrome_list(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    prev = None
    while slow:
        nxt = slow.next; slow.next = prev; prev, slow = slow, nxt
    while prev:
        if prev.val != head.val: return False
        prev, head = prev.next, head.next
    return True
`,'O(n) time, O(1) space');

add('Linked List','Medium','Clone a Linked List with Next and Random Pointer','gfg,lc','copy-list-with-random-pointer',
'Make two passes with a hash map from old node to new node: first create all the copies, then wire up <code>next</code> and <code>random</code> through the map. Follow-up with O(1) space: insert each copy right after its original, set <code>copy.random = orig.random.next</code>, then separate the two lists.',
R`
def copy_random_list(head):
    old2new = {None: None}
    cur = head
    while cur:
        old2new[cur] = Node(cur.val); cur = cur.next
    cur = head
    while cur:
        old2new[cur].next = old2new[cur.next]
        old2new[cur].random = old2new[cur.random]
        cur = cur.next
    return old2new[head]
`,'O(n) time, O(n) space (O(1) with interleaving)');

add('Linked List','Easy','Delete without Head Pointer','gfg,lc','delete-node-in-a-linked-list',
'You only have the node itself, so you can\'t reach its predecessor. Copy the next node\'s value into this node and bypass the next node. This doesn\'t work for the tail node, so say that out loud.',
R`
def delete_node(node):
    node.val = node.next.val
    node.next = node.next.next
`,'O(1) time, O(1) space');

add('Linked List','Easy','Sort a Linked List of 0s, 1s and 2s','gfg','',
'Count how many 0s, 1s and 2s there are in one pass, then overwrite the values in a second pass. If you\'re not allowed to change values, relink the nodes into three dummy-headed chains and join them.',
R`
def sort_012(head):
    cnt = [0, 0, 0]; cur = head
    while cur: cnt[cur.val] += 1; cur = cur.next
    cur = head
    for v in range(3):
        for _ in range(cnt[v]):
            cur.val = v; cur = cur.next
    return head
`,'O(n) time, O(1) space');

add('Linked List','Easy','Intersection of Two Linked Lists','gfg,lc','intersection-of-two-linked-lists',
'Run two pointers. When one reaches the end of its list, send it to the head of the <i>other</i> list. Both then travel a + b nodes in total, so they line up at the intersection, or both reach None together if there isn\'t one.',
R`
def get_intersection_node(a, b):
    p, q = a, b
    while p is not q:
        p = p.next if p else b
        q = q.next if q else a
    return p
`,'O(m + n) time, O(1) space');

add('Linked List','Hard','Reverse Nodes in k-Group','lc','reverse-nodes-in-k-group',
'For each group: check that k nodes are left (otherwise stop), reverse those k nodes in place, then reconnect: the previous group\'s tail points to the new head, and the old first node becomes the tail for the next group.',
R`
def reverse_k_group(head, k):
    dummy = ListNode(0, head); group_prev = dummy
    while True:
        kth = group_prev
        for _ in range(k):
            kth = kth.next
            if not kth: return dummy.next
        group_next = kth.next
        prev, cur = group_next, group_prev.next
        while cur is not group_next:
            nxt = cur.next; cur.next = prev; prev, cur = cur, nxt
        first = group_prev.next
        group_prev.next = kth
        group_prev = first
`,'O(n) time, O(1) space');

add('Linked List','Medium','Reorder List','lc','reorder-list',
'Three steps you already know: (1) find the middle, (2) reverse the second half, (3) weave the two halves together, one node from each at a time.',
R`
def reorder_list(head):
    if not head: return
    slow, fast = head, head.next
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    second, slow.next = slow.next, None
    prev = None
    while second:
        nxt = second.next; second.next = prev; prev, second = second, nxt
    first, second = head, prev
    while second:
        n1, n2 = first.next, second.next
        first.next, second.next = second, n1
        first, second = n1, n2
`,'O(n) time, O(1) space');

add('Linked List','Medium','Sort List','lc','sort-list',
'Merge sort on the linked list: split at the middle with slow/fast, sort each half recursively, then merge them. Merging lists needs no extra array.',
R`
def sort_list(head):
    if not head or not head.next: return head
    slow, fast = head, head.next
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    mid, slow.next = slow.next, None
    a, b = sort_list(head), sort_list(mid)
    dummy = tail = ListNode()
    while a and b:
        if a.val <= b.val: tail.next, a = a, a.next
        else: tail.next, b = b, b.next
        tail = tail.next
    tail.next = a or b
    return dummy.next
`,'O(n log n) time, O(log n) recursion stack');

add('Linked List','Medium','Insert into a Sorted Circular Linked List','lc,igo','insert-into-a-sorted-circular-linked-list',
'Walk around the circle looking for the gap where the value belongs. Normal case: <code>cur.val &lt;= val &lt;= next.val</code>. Wrap-around case: at the point where the max links back to the min (<code>cur.val &gt; next.val</code>), insert if val is ≥ the max or ≤ the min. If you get all the way back to head, every value is equal, so insert anywhere. Empty list: the new node points to itself.',
R`
def insert_sorted_circular(head, val):
    node = Node(val)
    if not head:
        node.next = node
        return node
    cur = head
    while True:
        nxt = cur.next
        if cur.val <= val <= nxt.val: break
        if cur.val > nxt.val and (val >= cur.val or val <= nxt.val): break
        cur = nxt
        if cur is head: break                # all values equal
    node.next, cur.next = cur.next, node
    return head
`,'O(n) time, O(1) space');

// ===== Binary Search =====
add('Binary Search','Medium','Search in a Sorted and Rotated Array','gfg,lc','search-in-rotated-sorted-array',
'At every <code>mid</code>, at least one half is sorted. Check whether the left half is sorted (<code>a[l] &lt;= a[m]</code>). If the target is inside that sorted range, search there; otherwise search the other half.',
R`
def search_rotated(a, t):
    l, r = 0, len(a) - 1
    while l <= r:
        m = (l + r) // 2
        if a[m] == t: return m
        if a[l] <= a[m]:                  # left half sorted
            if a[l] <= t < a[m]: r = m - 1
            else: l = m + 1
        else:                             # right half sorted
            if a[m] < t <= a[r]: l = m + 1
            else: r = m - 1
    return -1
`,'O(log n) time, O(1) space');

add('Binary Search','Medium','Find Minimum in Rotated Sorted Array','lc','find-minimum-in-rotated-sorted-array',
'Compare <code>a[m]</code> with <code>a[r]</code>. If <code>a[m] &gt; a[r]</code>, the minimum is to the right of m. Otherwise it is at m or to its left.',
R`
def find_min(a):
    l, r = 0, len(a) - 1
    while l < r:
        m = (l + r) // 2
        if a[m] > a[r]: l = m + 1
        else: r = m
    return a[l]
`,'O(log n) time, O(1) space');

add('Binary Search','Easy','Square Root of an Integer','gfg,lc','sqrtx',
'Binary search for the largest m where <code>m*m &lt;= x</code>. When the loop ends, <code>r</code> is that value.',
R`
def my_sqrt(x):
    l, r = 0, x
    while l <= r:
        m = (l + r) // 2
        if m * m <= x: l = m + 1
        else: r = m - 1
    return r
`,'O(log x) time, O(1) space');

add('Binary Search','Medium','First and Last Occurrences of X','gfg,lc','find-first-and-last-position-of-element-in-sorted-array',
'Run two binary searches: lower bound (the first index where the value is &gt;= x) and upper bound (the first index where it is &gt; x, minus 1). Be ready to write <code>bisect_left</code> yourself; interviewers often ask you to.',
R`
def search_range(a, x):
    def lower_bound(t):                    # first index with a[i] >= t
        l, r = 0, len(a)
        while l < r:
            m = (l + r) // 2
            if a[m] < t: l = m + 1
            else: r = m
        return l
    lo = lower_bound(x)
    if lo == len(a) or a[lo] != x: return [-1, -1]
    return [lo, lower_bound(x + 1) - 1]     # integer input
`,'O(log n) time, O(1) space');

add('Binary Search','Medium','Find a Peak Element','gfg,lc','find-peak-element',
'If <code>a[m] &lt; a[m+1]</code>, there is a peak somewhere to the right, because the values have to come down eventually (the edges count as -∞). Otherwise there\'s a peak at m or to its left. This gives O(log n) even though the array isn\'t sorted.',
R`
def find_peak_element(a):
    l, r = 0, len(a) - 1
    while l < r:
        m = (l + r) // 2
        if a[m] < a[m + 1]: l = m + 1
        else: r = m
    return l
`,'O(log n) time, O(1) space');

add('Binary Search','Hard','Smallest Positive Number Missing from an Unsorted Array','gfg,lc','first-missing-positive',
'The answer is in 1..n+1. Cyclic sort: swap each value v (with 1 ≤ v ≤ n) into index v-1. Afterwards, the first index i where <code>a[i] != i+1</code> gives the answer i+1. Use a temporary index variable for the swap so Python\'s tuple assignment doesn\'t trip you up.',
R`
def first_missing_positive(a):
    n = len(a)
    for i in range(n):
        while 1 <= a[i] <= n and a[a[i] - 1] != a[i]:
            j = a[i] - 1
            a[i], a[j] = a[j], a[i]
    for i in range(n):
        if a[i] != i + 1: return i + 1
    return n + 1
`,'O(n) time, O(1) space');

add('Binary Search','Hard','Allocate Minimum Number of Pages','gfg,lc','split-array-largest-sum',
'Binary search <b>on the answer</b>. For a cap on the pages any one student reads, a greedy pass tells you how many students are needed. Find the smallest cap that needs ≤ k students. The search range is [max(pages), sum(pages)].',
R`
def allocate_pages(pages, k):
    if k > len(pages): return -1
    def students_needed(cap):
        cnt, cur = 1, 0
        for p in pages:
            if cur + p > cap: cnt += 1; cur = 0
            cur += p
        return cnt
    l, r = max(pages), sum(pages)
    while l < r:
        m = (l + r) // 2
        if students_needed(m) <= k: r = m
        else: l = m + 1
    return l
`,'O(n log(sum)) time, O(1) space');

add('Binary Search','Medium','Capacity to Ship Packages Within D Days','lc','capacity-to-ship-packages-within-d-days',
'The same "binary search on the answer" pattern as Allocate Pages. Search capacities from max(weights) to sum(weights), using a greedy check for how many days a given capacity needs.',
R`
def ship_within_days(weights, days):
    def days_needed(cap):
        d, cur = 1, 0
        for w in weights:
            if cur + w > cap: d += 1; cur = 0
            cur += w
        return d
    l, r = max(weights), sum(weights)
    while l < r:
        m = (l + r) // 2
        if days_needed(m) <= days: r = m
        else: l = m + 1
    return l
`,'O(n log(sum)) time, O(1) space');

add('Binary Search','Medium','Koko Eating Bananas','lc','koko-eating-bananas',
'Binary search on the eating speed k from 1 to max(piles). The hours needed at speed k is <code>sum(ceil(p / k))</code>. Find the smallest k that fits within h hours.',
R`
def min_eating_speed(piles, h):
    l, r = 1, max(piles)
    while l < r:
        m = (l + r) // 2
        if sum((p + m - 1) // m for p in piles) <= h: r = m
        else: l = m + 1
    return l
`,'O(n log max) time, O(1) space');

add('Binary Search','Medium','Counting Elements in Two Arrays','gfg','',
'For each <code>a[i]</code>, count how many elements of <code>b</code> are ≤ it. Sort <code>b</code> once, then each count is a single <code>bisect_right</code>.',
R`
def count_le(a, b):
    b = sorted(b)
    return [bisect_right(b, x) for x in a]
`,'O((m + n) log n) time, O(n) space');

add('Binary Search','Hard','Median of Two Sorted Arrays','gfg,lc','median-of-two-sorted-arrays',
'Binary search over a partition of the <b>smaller</b> array. Take i elements from A and j = half - i from B, so that everything on the left side is ≤ everything on the right: <code>A[i-1] &lt;= B[j]</code> and <code>B[j-1] &lt;= A[i]</code>. The median comes from the elements at the partition boundary. Use ±∞ for out-of-range indices.',
R`
def find_median_sorted_arrays(a, b):
    if len(a) > len(b): a, b = b, a
    m, n = len(a), len(b); half = (m + n + 1) // 2
    l, r = 0, m
    while l <= r:
        i = (l + r) // 2; j = half - i
        aL = a[i - 1] if i > 0 else float('-inf')
        aR = a[i] if i < m else float('inf')
        bL = b[j - 1] if j > 0 else float('-inf')
        bR = b[j] if j < n else float('inf')
        if aL <= bR and bL <= aR:
            if (m + n) % 2: return max(aL, bL)
            return (max(aL, bL) + min(aR, bR)) / 2
        if aL > bR: r = i - 1
        else: l = i + 1
`,'O(log min(m, n)) time, O(1) space');

// ===== Sorting & Intervals =====
add('Sorting & Intervals','Medium','Kth Largest Element (k largest elements)','gfg,lc','kth-largest-element-in-an-array',
'Keep a <b>min-heap of size k</b>. Once it has more than k items, pop the smallest. At the end the heap holds the k largest and <code>h[0]</code> is the kth largest. Follow-up: Quickselect averages O(n).',
R`
def k_largest(a, k):
    h = []
    for x in a:
        heapq.heappush(h, x)
        if len(h) > k: heapq.heappop(h)
    return h[0], sorted(h, reverse=True)   # (kth largest, the k largest)
`,'O(n log k) time, O(k) space');

add('Sorting & Intervals','Medium','Sort an Array of 0s, 1s and 2s (Sort Colors)','gfg,lc','sort-colors',
'Dutch National Flag with three pointers. Everything before <code>lo</code> is 0, everything after <code>hi</code> is 2, and <code>mid</code> scans. After swapping with <code>hi</code>, don\'t advance <code>mid</code>: the value that came in hasn\'t been checked yet.',
R`
def sort_colors(a):
    lo = mid = 0; hi = len(a) - 1
    while mid <= hi:
        if a[mid] == 0:
            a[lo], a[mid] = a[mid], a[lo]; lo += 1; mid += 1
        elif a[mid] == 1:
            mid += 1
        else:
            a[mid], a[hi] = a[hi], a[mid]; hi -= 1
`,'O(n) time, O(1) space');

add('Sorting & Intervals','Hard','Count Inversions in an Array','gfg','',
'Modified merge sort. While merging, whenever an element from the right half is placed before the remaining elements of the left half, it forms an inversion with each of them, so add <code>len(L) - i</code> to the count.',
R`
def count_inversions(a):
    def sort(arr):
        if len(arr) <= 1: return arr, 0
        mid = len(arr) // 2
        L, x = sort(arr[:mid]); Rt, y = sort(arr[mid:])
        merged, inv, i, j = [], x + y, 0, 0
        while i < len(L) and j < len(Rt):
            if L[i] <= Rt[j]: merged.append(L[i]); i += 1
            else: merged.append(Rt[j]); inv += len(L) - i; j += 1
        merged += L[i:] + Rt[j:]
        return merged, inv
    return sort(a)[1]
`,'O(n log n) time, O(n) space');

add('Sorting & Intervals','Hard','Merge Without Extra Space','gfg','',
'Two sorted arrays a and b. After merging, a should hold the smallest elements and b the rest. Compare the largest of a with the smallest of b: while <code>a[i] &gt; b[j]</code>, swap them and move both pointers inward. Then sort each array. (The gap / Shell-sort method avoids the final sort.)',
R`
def merge_no_extra(a, b):
    i, j = len(a) - 1, 0
    while i >= 0 and j < len(b) and a[i] > b[j]:
        a[i], b[j] = b[j], a[i]
        i -= 1; j += 1
    a.sort(); b.sort()
`,'O((m + n) log(m + n)) time, O(1) extra space');

add('Sorting & Intervals','Medium','Minimum Platforms (Meeting Rooms II)','gfg,lc','meeting-rooms-ii',
'Sort the arrival times and departure times separately and sweep through both. If the next event is an arrival (and it\'s ≤ the next departure), you need another platform; otherwise one frees up. The answer is the maximum number in use at once. Meeting Rooms II is the same problem.',
R`
def min_platforms(arr, dep):
    arr, dep = sorted(arr), sorted(dep)
    i = j = cur = best = 0
    while i < len(arr):
        if arr[i] <= dep[j]: cur += 1; i += 1
        else: cur -= 1; j += 1
        best = max(best, cur)
    return best
`,'O(n log n) time, O(n) space');

add('Sorting & Intervals','Medium','Quick Sort','gfg,lc','sort-an-array',
'Pick a pivot and partition so that smaller elements go left and larger go right (Lomuto shown here), then recurse on both sides. Average O(n log n), worst case O(n²). A random pivot avoids the worst case. It sorts in place but isn\'t stable.',
R`
def quick_sort(a, lo=0, hi=None):
    if hi is None: hi = len(a) - 1
    if lo >= hi: return
    p = random.randint(lo, hi); a[p], a[hi] = a[hi], a[p]   # random pivot
    pivot, i = a[hi], lo
    for j in range(lo, hi):
        if a[j] < pivot:
            a[i], a[j] = a[j], a[i]; i += 1
    a[i], a[hi] = a[hi], a[i]
    quick_sort(a, lo, i - 1); quick_sort(a, i + 1, hi)
`,'O(n log n) average, O(n²) worst; O(log n) stack');

add('Sorting & Intervals','Medium','Heap Sort','gfg','',
'Build a max-heap bottom-up by sifting down from <code>n//2 - 1</code> to 0. Then repeatedly swap the root (the max) to the end, shrink the heap by one, and sift down again. In place, O(n log n) guaranteed, not stable.',
R`
def heap_sort(a):
    n = len(a)
    def sift(i, size):
        while True:
            big, l, r = i, 2 * i + 1, 2 * i + 2
            if l < size and a[l] > a[big]: big = l
            if r < size and a[r] > a[big]: big = r
            if big == i: return
            a[i], a[big] = a[big], a[i]; i = big
    for i in range(n // 2 - 1, -1, -1): sift(i, n)
    for end in range(n - 1, 0, -1):
        a[0], a[end] = a[end], a[0]
        sift(0, end)
`,'O(n log n) time, O(1) space');

add('Sorting & Intervals','Medium','Merge k Sorted Arrays','gfg','',
'Same as merging K lists: a min-heap of <code>(value, array index, element index)</code>. Pop the smallest and push the next element from that same array.',
R`
def merge_k_arrays(arrs):
    h = [(arr[0], i, 0) for i, arr in enumerate(arrs) if arr]
    heapq.heapify(h); res = []
    while h:
        v, i, j = heapq.heappop(h); res.append(v)
        if j + 1 < len(arrs[i]): heapq.heappush(h, (arrs[i][j + 1], i, j + 1))
    return res
`,'O(N log k) time, O(k) heap space');

add('Sorting & Intervals','Medium','Overlapping Intervals (Merge Intervals)','gfg,lc','merge-intervals',
'Sort by start time. If the next interval starts at or before the end of the last merged one, extend that end. Otherwise start a new interval.',
R`
def merge_intervals(intervals):
    intervals.sort()
    res = []
    for s, e in intervals:
        if res and s <= res[-1][1]: res[-1][1] = max(res[-1][1], e)
        else: res.append([s, e])
    return res
`,'O(n log n) time, O(n) space');

add('Sorting & Intervals','Medium','K Closest Points to Origin','lc','k-closest-points-to-origin',
'Use squared distance (no square root needed). Keep a heap of size k, or call <code>heapq.nsmallest</code>. Quickselect gives O(n) on average if they ask for better.',
R`
def k_closest(points, k):
    return heapq.nsmallest(k, points, key=lambda p: p[0] * p[0] + p[1] * p[1])
`,'O(n log k) time, O(k) space');

add('Sorting & Intervals','Medium','Partition Labels','lc','partition-labels',
'Record the last index of every character. Scan while extending the current part\'s <code>end</code> to the furthest last index seen. When <code>i == end</code>, the part is closed.',
R`
def partition_labels(s):
    last = {c: i for i, c in enumerate(s)}
    res, start, end = [], 0, 0
    for i, c in enumerate(s):
        end = max(end, last[c])
        if i == end:
            res.append(end - start + 1); start = i + 1
    return res
`,'O(n) time, O(alphabet) space');

add('Sorting & Intervals','Medium','Task Scheduler','lc','task-scheduler',
'The most frequent task decides the layout: <code>(maxCount - 1)</code> blocks of size <code>n + 1</code>, plus one final slot for each task that ties for the max count. If there are enough distinct tasks to fill every gap, the answer is just <code>len(tasks)</code>.',
R`
def least_interval(tasks, n):
    cnt = Counter(tasks).values()
    mx = max(cnt)
    num_mx = sum(1 for c in cnt if c == mx)
    return max(len(tasks), (mx - 1) * (n + 1) + num_mx)
`,'O(n) time, O(1) space (26 letters)');

// ===== Stack & Queue =====
add('Stack & Queue','Easy','Balanced Brackets (Valid Parentheses)','gfg,lc','valid-parentheses',
'Push opening brackets onto a stack. For each closing bracket, the top of the stack must be its matching opener. At the end the stack must be empty.',
R`
def is_valid(s):
    pairs = {')': '(', ']': '[', '}': '{'}; st = []
    for c in s:
        if c in pairs:
            if not st or st.pop() != pairs[c]: return False
        else:
            st.append(c)
    return not st
`,'O(n) time, O(n) space');

add('Stack & Queue','Medium','Sort a Stack using Recursion','gfg','',
'Pop the top element, sort the rest recursively, then insert the popped element back in sorted position. The insert is recursive too: if the top is bigger, pop it, insert below, and push it back.',
R`
def sort_stack(st):
    if not st: return
    x = st.pop()
    sort_stack(st)
    insert_sorted(st, x)

def insert_sorted(st, x):
    if not st or st[-1] <= x:
        st.append(x); return
    y = st.pop()
    insert_sorted(st, x)
    st.append(y)
`,'O(n²) time, O(n) recursion stack');

add('Stack & Queue','Medium','The Celebrity Problem','gfg,lc','find-the-celebrity',
'Elimination: if the candidate knows <code>i</code>, the candidate isn\'t a celebrity, so <code>i</code> becomes the new candidate. One pass leaves a single candidate. A second pass verifies them: they know nobody, and everybody knows them.',
R`
def celebrity(M):
    n = len(M); c = 0
    for i in range(1, n):
        if M[c][i]: c = i
    for i in range(n):
        if i != c and (M[c][i] or not M[i][c]): return -1
    return c
`,'O(n) time, O(1) space');

add('Stack & Queue','Medium','Next Greater Element','gfg,lc','next-greater-element-ii',
'Keep a monotonic <b>decreasing</b> stack of indices. When a bigger element arrives, it\'s the "next greater" for every smaller index on the stack, so pop and fill them in. For a circular array, loop over 2n indices using <code>i % n</code>.',
R`
def next_greater(a):
    res, st = [-1] * len(a), []
    for i, x in enumerate(a):
        while st and a[st[-1]] < x:
            res[st.pop()] = x
        st.append(i)
    return res

def next_greater_circular(a):          # LeetCode 503: the array wraps around
    n = len(a); res, st = [-1] * n, []
    for i in range(2 * n):
        x = a[i % n]
        while st and a[st[-1]] < x:
            res[st.pop()] = x
        if i < n: st.append(i)
    return res
`,'O(n) time, O(n) space');

add('Stack & Queue','Easy','Queue using Two Stacks','gfg,lc','implement-queue-using-stacks',
'Push onto <code>inp</code>. To pop or peek, if <code>out</code> is empty, move everything from <code>inp</code> into it, which reverses the order. Each element moves at most once, so operations are amortized O(1).',
R`
class MyQueue:
    def __init__(self): self.inp, self.out = [], []
    def push(self, x): self.inp.append(x)
    def _move(self):
        if not self.out:
            while self.inp: self.out.append(self.inp.pop())
    def pop(self): self._move(); return self.out.pop()
    def peek(self): self._move(); return self.out[-1]
    def empty(self): return not self.inp and not self.out
`,'Amortized O(1) per op, O(n) space');

add('Stack & Queue','Easy','Stack using Two Queues','gfg,lc','implement-stack-using-queues',
'On push, append the new element and then rotate all the older ones behind it, so the newest is always at the front. This can be done with one queue (shown), or with two queues by moving elements across.',
R`
class MyStack:
    def __init__(self): self.q = deque()
    def push(self, x):
        self.q.append(x)
        for _ in range(len(self.q) - 1):
            self.q.append(self.q.popleft())
    def pop(self): return self.q.popleft()
    def top(self): return self.q[0]
    def empty(self): return not self.q
`,'Push O(n), pop/top O(1)');

add('Stack & Queue','Medium','Min Stack','lc','min-stack',
'Store pairs of <code>(value, min so far)</code>. The current minimum is always on top, so every operation is O(1).',
R`
class MinStack:
    def __init__(self): self.st = []
    def push(self, x):
        self.st.append((x, min(x, self.st[-1][1]) if self.st else x))
    def pop(self): self.st.pop()
    def top(self): return self.st[-1][0]
    def getMin(self): return self.st[-1][1]
`,'O(1) per op, O(n) space');

add('Stack & Queue','Medium','Daily Temperatures','lc','daily-temperatures',
'Monotonic decreasing stack of indices. When a warmer day arrives, pop every colder day on the stack and record how many days each one waited.',
R`
def daily_temperatures(t):
    res, st = [0] * len(t), []
    for i, x in enumerate(t):
        while st and t[st[-1]] < x:
            j = st.pop(); res[j] = i - j
        st.append(i)
    return res
`,'O(n) time, O(n) space');

add('Stack & Queue','Medium','Asteroid Collision','lc','asteroid-collision',
'A collision only happens when a left-moving asteroid (negative) meets a right-moving one (positive) on top of the stack. Pop smaller positives. If the sizes are equal, both explode. If the top is bigger, the incoming one is destroyed.',
R`
def asteroid_collision(a):
    st = []
    for x in a:
        alive = True
        while alive and x < 0 and st and st[-1] > 0:
            if st[-1] < -x:
                st.pop(); continue
            if st[-1] == -x: st.pop()
            alive = False
        if alive: st.append(x)
    return st
`,'O(n) time, O(n) space');

add('Stack & Queue','Medium','Decode String','lc','decode-string',
'On <code>[</code>, push the current string and repeat count onto a stack and start fresh. On <code>]</code>, pop and set <code>cur = prev + cur * k</code>. Accumulate multi-digit numbers as you read them.',
R`
def decode_string(s):
    st, cur, num = [], '', 0
    for c in s:
        if c.isdigit(): num = num * 10 + int(c)
        elif c == '[':
            st.append((cur, num)); cur, num = '', 0
        elif c == ']':
            prev, k = st.pop(); cur = prev + cur * k
        else:
            cur += c
    return cur
`,'O(output) time, O(n) stack');

add('Stack & Queue','Medium','Basic Calculator II','lc','basic-calculator-ii',
'When you reach an operator (or the end of the string), apply the <i>previous</i> operator to the number you just read. Push +num or -num. For * and /, combine immediately with the top of the stack. The answer is the sum of the stack. Use <code>int(a / b)</code> so division truncates toward zero.',
R`
def calculate(s):
    st, num, op = [], 0, '+'
    for i, c in enumerate(s):
        if c.isdigit(): num = num * 10 + int(c)
        if (not c.isdigit() and c != ' ') or i == len(s) - 1:
            if op == '+': st.append(num)
            elif op == '-': st.append(-num)
            elif op == '*': st.append(st.pop() * num)
            else: st.append(int(st.pop() / num))
            op, num = c, 0
    return sum(st)
`,'O(n) time, O(n) space');

add('Stack & Queue','Hard','Largest Rectangle in Histogram','lc','largest-rectangle-in-histogram',
'Monotonic increasing stack of <code>(start index, height)</code>. When a shorter bar comes in, pop the taller bars; each popped bar\'s rectangle stretches from its start to the current index. The shorter bar inherits the leftmost popped start. A sentinel 0 at the end flushes the stack.',
R`
def largest_rectangle_area(h):
    st, best = [], 0
    for i, x in enumerate(h + [0]):
        start = i
        while st and st[-1][1] > x:
            j, height = st.pop()
            best = max(best, height * (i - j)); start = j
        st.append((start, x))
    return best
`,'O(n) time, O(n) space');

add('Stack & Queue','Hard','Sliding Window Maximum','lc','sliding-window-maximum',
'Keep a monotonic <b>decreasing deque</b> of indices. Pop smaller values from the back, since they can never be a max again. Pop the front once it falls outside the window. The front is always the current window\'s max.',
R`
def max_sliding_window(a, k):
    dq, res = deque(), []
    for i, x in enumerate(a):
        while dq and a[dq[-1]] <= x: dq.pop()
        dq.append(i)
        if dq[0] <= i - k: dq.popleft()
        if i >= k - 1: res.append(a[dq[0]])
    return res
`,'O(n) time, O(k) space');

add('Stack & Queue','Medium','Rotting Oranges','gfg,lc','rotting-oranges',
'<b>Multi-source BFS</b>. Start with every rotten orange in the queue at once. Each BFS level is one minute. Count the fresh oranges and decrement as they rot; if any are left at the end, return -1.',
R`
def oranges_rotting(g):
    R, C = len(g), len(g[0]); q = deque(); fresh = 0
    for r in range(R):
        for c in range(C):
            if g[r][c] == 2: q.append((r, c))
            elif g[r][c] == 1: fresh += 1
    minutes = 0
    while q and fresh:
        for _ in range(len(q)):
            r, c = q.popleft()
            for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= nr < R and 0 <= nc < C and g[nr][nc] == 1:
                    g[nr][nc] = 2; fresh -= 1; q.append((nr, nc))
        minutes += 1
    return -1 if fresh else minutes
`,'O(R·C) time, O(R·C) space');

add('Stack & Queue','Medium','First Negative Integer in Every Window of Size k','gfg','',
'Keep a deque of the indices of negative numbers. Drop the front once it falls outside the window. The front, if there is one, is the window\'s first negative; otherwise output 0.',
R`
def first_negatives(a, k):
    dq, res = deque(), []
    for i, x in enumerate(a):
        if x < 0: dq.append(i)
        if dq and dq[0] <= i - k: dq.popleft()
        if i >= k - 1: res.append(a[dq[0]] if dq else 0)
    return res
`,'O(n) time, O(k) space');

add('Stack & Queue','Easy','Reversing a Queue','gfg','',
'Move everything from the queue onto a stack, then back into the queue, which reverses the order. Recursive version: dequeue the front, reverse the rest, then enqueue the front again.',
R`
def reverse_queue(q: deque):
    st = []
    while q: st.append(q.popleft())
    while st: q.append(st.pop())
    return q
`,'O(n) time, O(n) space');
