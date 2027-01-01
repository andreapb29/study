// ===== Original practice questions for the two coding rounds =====
// Written for this site (not taken from any interview question bank).
// Each one has a visible prompt; the answer box holds the approach, rubric notes and a tested Python solution.
function addOrig(topic, diff, title, prompt, idea, code, cx){
  PROBLEMS.push({topic, diff, title, src: ['orig'], slug: '', prompt, idea, code: code.replace(/^\n/, '').replace(/\s+$/, ''), cx});
}

// ---------------- Round 2: Coding (Logical & Maintainable) ----------------
addOrig('Logical & Maintainable','Medium','Error Log Summarizer',
'Each log line looks like <code>2026-12-01T10:00:03 GET /orders 500</code> (timestamp, method, path, status). Write <code>top_errors(lines, k)</code> that returns the <b>k endpoints</b> (method + path) with the most <b>5xx</b> responses, ties broken by endpoint name. Malformed lines must not crash the program.<br><b>Follow-up (after your first version works):</b> (a) a second log source sends JSON lines <code>{"ts": ..., "method": ..., "path": ..., "status": ...}</code>; (b) only count errors inside a time window.',
'Split the work into three parts: <b>parse</b> a line into a <code>LogEntry</code>, <b>filter</b> the entries, and <b>aggregate</b> them with a Counter + top-k. The parser sits behind a small interface, so the JSON follow-up is a new class and the summarizer doesn\'t change. The time window is an optional argument with a single helper.<br><b>What the rubric rewards here:</b> a value object instead of index juggling (<code>parts[2]</code> everywhere), malformed lines skipped and counted instead of crashing, <code>k &lt;= 0</code> handled, and the follow-ups added without editing the existing parsing code.',
R`
import heapq
import json
from collections import Counter
from dataclasses import dataclass
from datetime import datetime


@dataclass(frozen=True)
class LogEntry:
    timestamp: datetime
    method: str
    path: str
    status: int

    @property
    def endpoint(self):
        return f'{self.method} {self.path}'

    def is_server_error(self):
        return 500 <= self.status <= 599


class PlainTextParser:
    def parse(self, line):
        parts = line.split()
        if len(parts) < 4:
            raise ValueError(f'malformed line: {line!r}')
        ts, method, path, status = parts[:4]
        return LogEntry(datetime.fromisoformat(ts), method, path, int(status))


class JsonParser:
    def parse(self, line):
        d = json.loads(line)
        return LogEntry(datetime.fromisoformat(d['ts']), d['method'], d['path'], int(d['status']))


class ErrorSummarizer:
    def __init__(self, parser):
        self.parser = parser
        self.skipped = 0

    def top_errors(self, lines, k, start=None, end=None):
        if k <= 0:
            return []
        counts = Counter()
        for line in lines:
            try:
                entry = self.parser.parse(line)
            except (ValueError, KeyError):
                self.skipped += 1
                continue
            if self._in_window(entry, start, end) and entry.is_server_error():
                counts[entry.endpoint] += 1
        return heapq.nsmallest(k, counts.items(), key=lambda kv: (-kv[1], kv[0]))

    @staticmethod
    def _in_window(entry, start, end):
        return (start is None or entry.timestamp >= start) and (end is None or entry.timestamp < end)
`,'O(n + m log k) time for n lines and m distinct endpoints, O(m) space');

addOrig('Logical & Maintainable','Medium','Per-User Rate Limiter',
'Build a rate limiter with <code>allow(user_id) -&gt; bool</code>: each user may make at most <b>N requests per W seconds</b>. Start with a fixed window.<br><b>Follow-up:</b> (a) some premium users get a higher limit; (b) the fixed window lets a user send 2N requests across a window boundary. Switch to a sliding window <b>without changing the callers</b>.',
'Define a <code>RateLimiter</code> interface with one method, <code>allow</code>, and make each strategy a class. <b>Inject the clock</b> so the code can be tested without <code>sleep</code>. The fixed window stores <code>(window_start, count)</code> per user. The sliding log keeps a deque of timestamps per user and drops the old ones before it checks. Per-user limits come from an <code>overrides</code> map with a default.<br><b>What the rubric rewards:</b> callers depend on the interface, not the strategy; invalid config is rejected in the constructor; the clock is injectable; and you can explain the trade-off (the fixed window uses O(1) memory per user, the sliding log uses O(N) per user but is exact).',
R`
import time
from abc import ABC, abstractmethod
from collections import defaultdict, deque


class RateLimiter(ABC):
    @abstractmethod
    def allow(self, user_id):
        ...


class FixedWindowLimiter(RateLimiter):
    def __init__(self, limit, window_seconds, clock=time.monotonic):
        if limit <= 0 or window_seconds <= 0:
            raise ValueError('limit and window must be positive')
        self.limit = limit
        self.window = window_seconds
        self.clock = clock
        self.windows = {}  # user -> (window_start, count)

    def allow(self, user_id):
        now = self.clock()
        start = now - (now % self.window)
        win_start, count = self.windows.get(user_id, (start, 0))
        if win_start != start:
            count = 0
        if count >= self.limit:
            return False
        self.windows[user_id] = (start, count + 1)
        return True


class SlidingWindowLimiter(RateLimiter):
    def __init__(self, default_limit, window_seconds, overrides=None, clock=time.monotonic):
        if default_limit <= 0 or window_seconds <= 0:
            raise ValueError('limit and window must be positive')
        self.default_limit = default_limit
        self.window = window_seconds
        self.overrides = dict(overrides or {})
        self.clock = clock
        self.log = defaultdict(deque)  # user -> timestamps of allowed requests

    def limit_for(self, user_id):
        return self.overrides.get(user_id, self.default_limit)

    def allow(self, user_id):
        now = self.clock()
        q = self.log[user_id]
        while q and q[0] <= now - self.window:
            q.popleft()
        if len(q) >= self.limit_for(user_id):
            return False
        q.append(now)
        return True
`,'allow() is amortized O(1); memory is O(users) for the fixed window and O(users × N) for the sliding log');

addOrig('Logical & Maintainable','Medium','Warehouse Inventory with Low-Stock Alerts',
'Build an inventory with <code>add(warehouse, sku, qty)</code>, <code>remove(warehouse, sku, qty)</code> and <code>total(sku)</code>. When a removal leaves the <b>total</b> stock of a SKU below a threshold, send an alert.<br><b>Follow-up:</b> (a) different alert rules (a fixed threshold, a per-SKU threshold, "zero stock"); (b) alerts should go to a callback (email, Slack...) instead of <code>print</code>.',
'Stock lives in <code>warehouse → sku → qty</code>. Alert rules are objects with <code>triggered(sku, qty)</code> and get passed in, so a new rule never changes <code>Inventory</code> (open/closed principle). The notifier is an injected callback. Validate the input once in a helper (positive int quantities, no removing more than you have).<br><b>What the rubric rewards:</b> the errors are clear (<i>"only 3 of X in GRU5"</i>), the rules are pluggable, there are no magic numbers, and you mention the next refinement: alert only when the stock <i>crosses</i> the threshold, not on every removal below it.',
R`
from abc import ABC, abstractmethod
from collections import defaultdict


class AlertRule(ABC):
    @abstractmethod
    def triggered(self, sku, qty):
        ...


class BelowThreshold(AlertRule):
    def __init__(self, threshold):
        self.threshold = threshold

    def triggered(self, sku, qty):
        return qty < self.threshold


class PerSkuThreshold(AlertRule):
    def __init__(self, thresholds, default=0):
        self.thresholds = dict(thresholds)
        self.default = default

    def triggered(self, sku, qty):
        return qty < self.thresholds.get(sku, self.default)


class Inventory:
    def __init__(self, rules=None, notify=print):
        self.stock = defaultdict(lambda: defaultdict(int))  # warehouse -> sku -> qty
        self.rules = list(rules or [])
        self.notify = notify

    def add(self, warehouse, sku, qty):
        self._check_qty(qty)
        self.stock[warehouse][sku] += qty

    def remove(self, warehouse, sku, qty):
        self._check_qty(qty)
        available = self.stock[warehouse][sku]
        if qty > available:
            raise ValueError(f'only {available} of {sku} in {warehouse}')
        self.stock[warehouse][sku] = available - qty
        total = self.total(sku)
        for rule in self.rules:
            if rule.triggered(sku, total):
                self.notify(sku, total, rule)

    def total(self, sku):
        return sum(skus.get(sku, 0) for skus in self.stock.values())

    @staticmethod
    def _check_qty(qty):
        if not isinstance(qty, int) or qty <= 0:
            raise ValueError('qty must be a positive int')
`,'add is O(1); remove and total are O(W) for W warehouses (keep a running total per SKU if W gets large)');

addOrig('Logical & Maintainable','Medium','Checkout Discount Engine',
'A cart is a list of line items (sku, unit price, qty). Write <code>total(items)</code> that applies the <b>best single promotion</b> from: "X% off the cart when the subtotal is at least M" and "buy 2 get 1 free on SKU S".<br><b>Follow-up:</b> marketing adds a new promotion type every week. How do you add one without touching <code>Checkout</code>? What changes if promotions can stack?',
'Each promotion is a class with <code>discount_cents(items)</code> (strategy pattern). <code>Checkout</code> just takes the max discount, so a new promotion is a new class. Use <b>integer cents</b>, never floats, for money. Validate line items before pricing. For stacking, apply the promotions in a defined order to a running total and decide (and say out loud) whether the percentages apply before or after the item-level deals.<br><b>What the rubric rewards:</b> money handled correctly, the subtotal in one helper (not copy-pasted), clear validation, and naming the trade-off between stacking and best-single.',
R`
from abc import ABC, abstractmethod
from dataclasses import dataclass


@dataclass(frozen=True)
class LineItem:
    sku: str
    unit_price_cents: int
    qty: int


def subtotal(items):
    return sum(it.unit_price_cents * it.qty for it in items)


class Promotion(ABC):
    @abstractmethod
    def discount_cents(self, items):
        """Return the discount this promotion gives on the cart (>= 0)."""


class PercentOffCart(Promotion):
    def __init__(self, percent, min_total_cents=0):
        if not 0 < percent <= 100:
            raise ValueError('percent must be in (0, 100]')
        self.percent = percent
        self.min_total = min_total_cents

    def discount_cents(self, items):
        total = subtotal(items)
        return total * self.percent // 100 if total >= self.min_total else 0


class BuyXGetYFree(Promotion):
    def __init__(self, sku, buy, free):
        if buy <= 0 or free <= 0:
            raise ValueError('buy and free must be positive')
        self.sku, self.buy, self.free = sku, buy, free

    def discount_cents(self, items):
        discount = 0
        for it in items:
            if it.sku == self.sku:
                groups = it.qty // (self.buy + self.free)
                discount += groups * self.free * it.unit_price_cents
        return discount


class Checkout:
    def __init__(self, promotions):
        self.promotions = list(promotions)

    def total_cents(self, items):
        for it in items:
            if it.qty <= 0 or it.unit_price_cents < 0:
                raise ValueError(f'bad line item: {it}')
        best = max((p.discount_cents(items) for p in self.promotions), default=0)
        return max(0, subtotal(items) - best)
`,'O(n × p) for n line items and p promotions');

addOrig('Logical & Maintainable','Medium','Package Locker Station',
'A locker station has lockers of sizes SMALL, MEDIUM and LARGE. <code>deposit(package_id, size)</code> puts the package in the <b>smallest free locker that fits</b> and returns the locker id and a 6-digit pickup code. <code>pickup(code)</code> frees the locker and returns the package. A used or wrong code must fail.<br><b>Follow-up:</b> packages not picked up in 3 days go back to the sender. Where does that logic live?',
'Use <code>Size</code> as an <code>IntEnum</code> so "fits" is just <code>locker.size &gt;= size</code>. Keep the lockers sorted by size and take the first free one that fits. Map <code>code → locker</code>, and <code>pop</code> it on pickup so a code works only once. Generate codes with <code>secrets</code>, not <code>random</code>, and retry on a collision.<br><b>Follow-up:</b> store the deposit time on the locker, inject a clock, and add an <code>expire(now)</code> sweep that returns the expired packages. That keeps it out of <code>deposit</code> and <code>pickup</code>.<br><b>What the rubric rewards:</b> clear classes (Locker vs Station), single-use codes, a specific error for "no locker fits", and names like <code>locker</code> instead of <code>l</code>.',
R`
import secrets
from enum import IntEnum


class Size(IntEnum):
    SMALL = 1
    MEDIUM = 2
    LARGE = 3


class Locker:
    def __init__(self, locker_id, size):
        self.id = locker_id
        self.size = size
        self.package_id = None

    @property
    def is_free(self):
        return self.package_id is None


class LockerStation:
    def __init__(self, lockers):
        self.lockers = sorted(lockers, key=lambda locker: locker.size)
        self.by_code = {}  # pickup code -> locker

    def deposit(self, package_id, package_size):
        locker = next((lk for lk in self.lockers if lk.is_free and lk.size >= package_size), None)
        if locker is None:
            raise RuntimeError(f'no free locker fits a {package_size.name} package')
        locker.package_id = package_id
        code = self._new_code()
        self.by_code[code] = locker
        return locker.id, code

    def pickup(self, code):
        locker = self.by_code.pop(code, None)
        if locker is None:
            raise KeyError('invalid or already used pickup code')
        package_id, locker.package_id = locker.package_id, None
        return package_id

    def _new_code(self):
        while True:
            code = f'{secrets.randbelow(10 ** 6):06d}'
            if code not in self.by_code:
                return code
`,'deposit is O(L) for L lockers (keep one free list per size for O(1)); pickup is O(1)');

addOrig('Logical & Maintainable','Medium','Shipment Status Tracker',
'Track shipments through CREATED → PICKED → SHIPPED → OUT_FOR_DELIVERY → DELIVERED. A shipment can be CANCELLED before it ships, and a failed delivery attempt sends it from OUT_FOR_DELIVERY back to SHIPPED. Reject any other transition. Support <code>create</code>, <code>update(id, status)</code> and <code>count_by_status()</code>.<br><b>Follow-up:</b> add a RETURNED state that comes after DELIVERED. How many lines change?',
'This is a <b>state machine</b>. Put the allowed transitions in one table (<code>dict[Status, set[Status]]</code>) instead of a chain of <code>if</code>s. Then the follow-up is a one-line change to the table plus one enum value. Use a custom <code>InvalidTransition</code> exception with a readable message, and keep a history list for auditing.<br><b>What the rubric rewards:</b> rules expressed as data, an enum instead of raw strings, specific errors for unknown or duplicate IDs, and the transition check in exactly one place.',
R`
from enum import Enum


class Status(Enum):
    CREATED = 'created'
    PICKED = 'picked'
    SHIPPED = 'shipped'
    OUT_FOR_DELIVERY = 'out_for_delivery'
    DELIVERED = 'delivered'
    CANCELLED = 'cancelled'


ALLOWED = {
    Status.CREATED: {Status.PICKED, Status.CANCELLED},
    Status.PICKED: {Status.SHIPPED, Status.CANCELLED},
    Status.SHIPPED: {Status.OUT_FOR_DELIVERY},
    Status.OUT_FOR_DELIVERY: {Status.DELIVERED, Status.SHIPPED},  # failed attempt goes back
    Status.DELIVERED: set(),
    Status.CANCELLED: set(),
}


class InvalidTransition(Exception):
    pass


class Shipment:
    def __init__(self, shipment_id):
        self.id = shipment_id
        self.status = Status.CREATED
        self.history = [Status.CREATED]

    def move_to(self, new_status):
        if new_status not in ALLOWED[self.status]:
            raise InvalidTransition(f'{self.status.name} -> {new_status.name} is not allowed')
        self.status = new_status
        self.history.append(new_status)


class Tracker:
    def __init__(self):
        self.shipments = {}

    def create(self, shipment_id):
        if shipment_id in self.shipments:
            raise ValueError(f'duplicate shipment {shipment_id}')
        self.shipments[shipment_id] = Shipment(shipment_id)
        return self.shipments[shipment_id]

    def update(self, shipment_id, new_status):
        self._get(shipment_id).move_to(new_status)

    def count_by_status(self):
        counts = {}
        for shipment in self.shipments.values():
            counts[shipment.status] = counts.get(shipment.status, 0) + 1
        return counts

    def _get(self, shipment_id):
        if shipment_id not in self.shipments:
            raise KeyError(f'unknown shipment {shipment_id}')
        return self.shipments[shipment_id]
`,'update is O(1); count_by_status is O(n)');

addOrig('Logical & Maintainable','Medium','Meeting Room Booking',
'Rooms have a name and a capacity. <code>book(start, end, attendees)</code> picks the <b>smallest free room</b> that fits and returns a booking id, or <code>None</code>. <code>cancel(booking_id)</code> frees it. Times are integers, and <code>[start, end)</code> is half-open, so 10–11 and 11–12 don\'t clash.<br><b>Follow-up:</b> book the room for a list of slots (a weekly meeting) all or nothing.',
'Split it into a <code>Room</code> that owns its sorted bookings and answers <code>is_free</code>, and a <code>BookingSystem</code> that chooses the room. Since a room\'s bookings never overlap, a binary search only has to check the neighbours on each side. Validate <code>start &lt; end</code>.<br><b>Follow-up:</b> check every slot with <code>is_free</code> first and add them only if all are free (check, then commit). That way a failure never leaves half the series booked.<br><b>What the rubric rewards:</b> each class has a clear responsibility, the half-open interval is stated up front, IDs come from one counter, and the all-or-nothing behaviour is explained.',
R`
import bisect


class Room:
    def __init__(self, name, capacity):
        self.name = name
        self.capacity = capacity
        self.bookings = []  # sorted list of (start, end, booking_id); never overlapping

    def is_free(self, start, end):
        i = bisect.bisect_left(self.bookings, (start,))
        if i < len(self.bookings) and self.bookings[i][0] < end:
            return False
        if i > 0 and self.bookings[i - 1][1] > start:
            return False
        return True

    def add(self, start, end, booking_id):
        bisect.insort(self.bookings, (start, end, booking_id))

    def remove(self, booking_id):
        self.bookings = [b for b in self.bookings if b[2] != booking_id]


class BookingSystem:
    def __init__(self, rooms):
        self.rooms = sorted(rooms, key=lambda room: room.capacity)
        self.where = {}  # booking_id -> room
        self.next_id = 1

    def book(self, start, end, attendees):
        if start >= end:
            raise ValueError('start must be before end')
        for room in self.rooms:
            if room.capacity >= attendees and room.is_free(start, end):
                booking_id = self.next_id
                self.next_id += 1
                room.add(start, end, booking_id)
                self.where[booking_id] = room
                return booking_id, room.name
        return None

    def cancel(self, booking_id):
        room = self.where.pop(booking_id, None)
        if room is None:
            raise KeyError(f'unknown booking {booking_id}')
        room.remove(booking_id)
`,'book is O(R × (log B + B)) for R rooms and B bookings per room (insort shifts the list); cancel is O(B)');

addOrig('Logical & Maintainable','Medium','Key-Value Store with Transactions',
'Build an in-memory store with <code>get</code>, <code>set</code> and <code>delete</code>, plus <code>begin</code>, <code>commit</code> and <code>rollback</code>. Transactions can be <b>nested</b>: a rollback undoes only the innermost open transaction, and a commit merges it into the one below it (or into the store if it is the last one).<br><b>Follow-up:</b> add <code>count(value)</code>, the number of keys currently holding that value.',
'Keep a <b>stack of change layers</b>. Each layer maps <code>key → new value</code> or a <code>_DELETED</code> marker, so a delete inside a transaction can be rolled back too. <code>get</code> reads from the top layer down to the base dict. <code>rollback</code> pops a layer, and <code>commit</code> merges the top layer into the one below. All writes go through one <code>_write</code> helper.<br><b>Follow-up:</b> the simple answer computes <code>count</code> by scanning the visible keys. For O(1), keep a value → count map and record the inverse of each change in the transaction layer.<br><b>What the rubric rewards:</b> a sentinel object instead of <code>None</code> (which could be a real value), errors for commit or rollback without an open transaction, and no duplicated write logic.',
R`
_DELETED = object()


class KVStore:
    def __init__(self):
        self.data = {}
        self.txns = []  # stack of layers: key -> new value or _DELETED

    def get(self, key):
        for layer in reversed(self.txns):
            if key in layer:
                value = layer[key]
                return None if value is _DELETED else value
        return self.data.get(key)

    def set(self, key, value):
        self._write(key, value)

    def delete(self, key):
        self._write(key, _DELETED)

    def begin(self):
        self.txns.append({})

    def rollback(self):
        if not self.txns:
            raise RuntimeError('no open transaction')
        self.txns.pop()

    def commit(self):
        if not self.txns:
            raise RuntimeError('no open transaction')
        top = self.txns.pop()
        for key, value in top.items():
            self._write(key, value)

    def _write(self, key, value):
        if self.txns:
            self.txns[-1][key] = value
        elif value is _DELETED:
            self.data.pop(key, None)
        else:
            self.data[key] = value
`,'get is O(depth); set/delete O(1); commit O(size of the top layer)');

// ---------------- Round 1: Coding (Data Structures & Algorithms) ----------------
addOrig('Heap & Hash','Medium','Top K Best-Selling Products',
'Given a list of product ids, one per order (for example <code>["p1","p2","p1","p3","p2","p1"]</code>) and <code>k</code>, return the k most-ordered products, ties broken alphabetically. For k=2 that is <code>["p1","p2"]</code>.',
'Count with a hash map, then select the top k with a heap. You don\'t need to sort all m products. <code>nsmallest</code> with the key <code>(-count, id)</code> gives "most first, then alphabetical" in one pass. Say the trade-off: a full sort is O(m log m), the heap is O(m log k), and bucket sort by count is O(n).',
R`
import heapq
from collections import Counter


def top_k_products(orders, k):
    counts = Counter(orders)
    return [p for p, _ in heapq.nsmallest(k, counts.items(), key=lambda kv: (-kv[1], kv[0]))]
`,'O(n + m log k) time, O(m) space');

addOrig('Graphs','Medium','Distance to the Nearest Locker',
'A grid holds <code>"L"</code> (locker), <code>"#"</code> (blocked) and <code>"."</code> (street). Return a grid of the fewest steps (up, down, left, right) from every cell to its <b>nearest</b> locker, with -1 when no locker can be reached. Blocked cells are -1.',
'<b>Multi-source BFS.</b> Put every locker in the queue at distance 0 and expand outward. The first time BFS reaches a cell is its shortest distance to <i>any</i> locker. Running one BFS per locker would be O(L × R × C).',
R`
from collections import deque


def distance_to_locker(grid):
    rows = len(grid)
    cols = len(grid[0]) if rows else 0
    dist = [[-1] * cols for _ in range(rows)]
    q = deque()
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 'L':
                dist[r][c] = 0
                q.append((r, c))
    while q:
        r, c = q.popleft()
        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] != '#' and dist[nr][nc] == -1:
                dist[nr][nc] = dist[r][c] + 1
                q.append((nr, nc))
    return dist
`,'O(R × C) time and space');

addOrig('Sorting & Intervals','Medium','Merge Delivery Windows',
'A customer gave several delivery windows, for example <code>[[9,11],[10,12],[14,15],[15,16]]</code>. Merge the windows that overlap or touch: <code>[[9,12],[14,16]]</code>.',
'Sort by start time. Walk the windows: if the next one starts at or before the current end, extend the end; otherwise start a new window. Ask the interviewer whether touching windows (11 and 11) should merge. Here they do, so the check is <code>&lt;=</code>.',
R`
def merge_windows(windows):
    merged = []
    for start, end in sorted(windows):
        if merged and start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged
`,'O(n log n) time, O(n) space for the output');

addOrig('Sorting & Intervals','Medium','Minimum Trucks for Delivery Routes',
'Each route is <code>[start, end)</code> in hours. A truck can run one route at a time and can start a new route the moment the last one ends. Return the minimum number of trucks. Example: <code>[[8,12],[9,10],[10,13],[12,14]]</code> → 2.',
'Sort the routes by start. Keep a min-heap of the times the trucks become free. If the earliest free truck is done by <code>start</code>, reuse it (<code>heapreplace</code>). Otherwise add a truck. The heap size at the end is the answer. Alternative: sweep over +1/-1 events and track the maximum overlap.',
R`
import heapq


def min_trucks(routes):
    ends = []
    for start, end in sorted(routes):
        if ends and ends[0] <= start:
            heapq.heapreplace(ends, end)
        else:
            heapq.heappush(ends, end)
    return len(ends)
`,'O(n log n) time, O(n) space');

addOrig('Arrays & Hashing','Medium','Longest In-Stock Streak with k Exceptions',
'<code>in_stock[i]</code> says whether a product was in stock on day i. Return the length of the longest run of consecutive days with <b>at most k</b> out-of-stock days. Example: <code>[T,T,F,T,F,F,T,T]</code>, k=1 → 4.',
'<b>Sliding window</b> with a counter of misses. Grow the window on the right. While it holds more than k misses, shrink it from the left. Every valid window is a candidate. Each index enters and leaves the window once, so it is O(n).',
R`
def longest_streak(in_stock, k):
    best = left = misses = 0
    for right, ok in enumerate(in_stock):
        if not ok:
            misses += 1
        while misses > k:
            if not in_stock[left]:
                misses -= 1
            left += 1
        best = max(best, right - left + 1)
    return best
`,'O(n) time, O(1) space');

addOrig('Graphs','Medium','Warehouse Task Order',
'There are n tasks, numbered 0..n-1, and pairs <code>(a, b)</code> meaning a must finish before b. Return a valid order to run them, or <code>[]</code> if the dependencies contain a cycle.',
'<b>Topological sort (Kahn).</b> Count the incoming edges of each task. Start with every task that has none. Pop a task, append it to the order, and decrement its neighbours. When a neighbour reaches 0, it is ready. If the order ends up with fewer than n tasks, there is a cycle.',
R`
from collections import deque


def task_order(n, deps):
    graph = [[] for _ in range(n)]
    indegree = [0] * n
    for before, after in deps:
        graph[before].append(after)
        indegree[after] += 1
    q = deque(i for i in range(n) if indegree[i] == 0)
    order = []
    while q:
        task = q.popleft()
        order.append(task)
        for nxt in graph[task]:
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                q.append(nxt)
    return order if len(order) == n else []
`,'O(V + E) time and space');

addOrig('Binary Search','Medium','Minimum Daily Pick Rate',
'<code>aisles[i]</code> is the number of items to pick in aisle i. Each day a picker works in a single aisle and picks at most r items. Find the <b>smallest r</b> that finishes every aisle within <code>days</code> days, or -1 if that is impossible. Example: <code>[3,6,7,11]</code>, days=8 → 4.',
'<b>Binary search on the answer.</b> At rate r, aisle x takes <code>ceil(x / r)</code> days. The total only goes down as r grows (monotonic), so search r in <code>[1, max(aisles)]</code> for the first rate that fits. With fewer days than aisles it is impossible, because each aisle needs at least one day.',
R`
def min_pick_rate(aisles, days):
    if not aisles:
        return 0
    if days < len(aisles):
        return -1
    lo, hi = 1, max(aisles)
    while lo < hi:
        mid = (lo + hi) // 2
        if sum((x + mid - 1) // mid for x in aisles) <= days:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,'O(n log M) time, where M = max(aisles); O(1) space');

addOrig('Arrays & Hashing','Easy','Duplicate Orders Within k Minutes',
'Orders come in time order as <code>(customer, product, minute)</code>. Return the indexes of the orders that repeat the same customer and product within <b>k minutes</b> of that pair\'s previous order (probable double clicks).',
'Map <code>(customer, product)</code> to the last minute seen. For each order, compare it with the stored minute, then update the map. One pass with a hash map. Ask whether "within k" is inclusive, and whether the comparison should use the last order or the first one in a burst.',
R`
def find_duplicate_orders(orders, k):
    last_seen, duplicates = {}, []
    for i, (customer, product, minute) in enumerate(orders):
        key = (customer, product)
        if key in last_seen and minute - last_seen[key] <= k:
            duplicates.append(i)
        last_seen[key] = minute
    return duplicates
`,'O(n) time, O(n) space');

addOrig('Trees','Medium','Best Category by Average Sales',
'Product categories form a tree, and every category has its own sales number. Return the name of the category whose <b>subtree</b> (the category plus all of its descendants) has the highest <b>average</b> sales per category.',
'<b>Post-order DFS</b> that returns <code>(total, count)</code> for each subtree, so each node is visited once. Update the best average on the way up. Mention that a very deep tree could hit Python\'s recursion limit, and that an iterative post-order fixes it.',
R`
class Category:
    def __init__(self, name, sales, children=None):
        self.name = name
        self.sales = sales
        self.children = children or []


def best_category(root):
    if root is None:
        return None
    best_name, best_avg = None, float('-inf')

    def walk(node):
        nonlocal best_name, best_avg
        total, count = node.sales, 1
        for child in node.children:
            child_total, child_count = walk(child)
            total += child_total
            count += child_count
        if total / count > best_avg:
            best_name, best_avg = node.name, total / count
        return total, count

    walk(root)
    return best_name
`,'O(n) time, O(h) recursion stack');

addOrig('Strings','Medium','Group Duplicate Product Titles',
'Sellers list the same product under titles that differ only in case, punctuation or word order: <code>"USB-C Cable 2m"</code>, <code>"cable usb c 2M"</code>. Return the groups of titles that are the same after normalizing (only groups with more than one title).',
'Build a <b>canonical key</b>: lowercase, split into alphanumeric words, sort the words, join them. Group the titles by that key in a hash map. It\'s the same idea as Group Anagrams, applied to words instead of letters. Discuss what the key ignores (plurals, synonyms) as a follow-up.',
R`
import re
from collections import defaultdict


def group_duplicate_titles(titles):
    groups = defaultdict(list)
    for title in titles:
        words = re.findall(r'[a-z0-9]+', title.lower())
        groups[' '.join(sorted(words))].append(title)
    return [group for group in groups.values() if len(group) > 1]
`,'O(n × w log w) time for n titles of w words; O(total length) space');
