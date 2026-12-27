/* Syllabus revision 2: 150 NeetCode 150 DSA questions plus 20 LLD and 20 HLD design quests. */
window.SWITCHQUEST_SYLLABUS_V2 = (() => {
  const dsaRows = `
217|Contains Duplicate|Arrays & Hashing|Easy|Google + Meta|contains-duplicate
242|Valid Anagram|Arrays & Hashing|Easy|Google + Meta|valid-anagram
1|Two Sum|Arrays & Hashing|Easy|Google + Meta|two-sum
49|Group Anagrams|Arrays & Hashing|Medium|Google|group-anagrams
347|Top K Frequent Elements|Arrays & Hashing|Medium|Google + Meta|top-k-frequent-elements
238|Product of Array Except Self|Arrays & Hashing|Medium|Meta|product-of-array-except-self
36|Valid Sudoku|Arrays & Hashing|Medium|Core|valid-sudoku
271|Encode and Decode Strings|Arrays & Hashing|Medium|Meta|encode-and-decode-strings
128|Longest Consecutive Sequence|Arrays & Hashing|Medium|Meta|longest-consecutive-sequence
125|Valid Palindrome|Two Pointers|Easy|Meta|valid-palindrome
167|Two Sum II - Input Array Is Sorted|Two Pointers|Medium|Google|two-sum-ii-input-array-is-sorted
15|3Sum|Two Pointers|Medium|Google + Meta|3sum
11|Container With Most Water|Two Pointers|Medium|Google + Meta|container-with-most-water
42|Trapping Rain Water|Two Pointers|Hard|Google|trapping-rain-water
121|Best Time to Buy and Sell Stock|Sliding Window|Easy|Google + Meta|best-time-to-buy-and-sell-stock
3|Longest Substring Without Repeating Characters|Sliding Window|Medium|Google + Meta|longest-substring-without-repeating-characters
424|Longest Repeating Character Replacement|Sliding Window|Medium|Google + Meta|longest-repeating-character-replacement
567|Permutation in String|Sliding Window|Medium|Meta|permutation-in-string
76|Minimum Window Substring|Sliding Window|Hard|Meta|minimum-window-substring
239|Sliding Window Maximum|Sliding Window|Hard|Google|sliding-window-maximum
20|Valid Parentheses|Stack|Easy|Google + Meta|valid-parentheses
155|Min Stack|Stack|Medium|Core|min-stack
150|Evaluate Reverse Polish Notation|Stack|Medium|Meta|evaluate-reverse-polish-notation
22|Generate Parentheses|Stack|Medium|Meta|generate-parentheses
739|Daily Temperatures|Stack|Medium|Google|daily-temperatures
853|Car Fleet|Stack|Medium|Core|car-fleet
84|Largest Rectangle in Histogram|Stack|Hard|Google|largest-rectangle-in-histogram
704|Binary Search|Binary Search|Easy|Core|binary-search
74|Search a 2D Matrix|Binary Search|Medium|Core|search-a-2d-matrix
875|Koko Eating Bananas|Binary Search|Medium|Google|koko-eating-bananas
153|Find Minimum in Rotated Sorted Array|Binary Search|Medium|Core|find-minimum-in-rotated-sorted-array
33|Search in Rotated Sorted Array|Binary Search|Medium|Core|search-in-rotated-sorted-array
981|Time Based Key-Value Store|Binary Search|Medium|Google|time-based-key-value-store
4|Median of Two Sorted Arrays|Binary Search|Hard|Google|median-of-two-sorted-arrays
206|Reverse Linked List|Linked List|Easy|Google + Meta|reverse-linked-list
21|Merge Two Sorted Lists|Linked List|Easy|Google + Meta|merge-two-sorted-lists
143|Reorder List|Linked List|Medium|Meta|reorder-list
19|Remove Nth Node From End of List|Linked List|Medium|Google|remove-nth-node-from-end-of-list
138|Copy List with Random Pointer|Linked List|Medium|Meta|copy-list-with-random-pointer
2|Add Two Numbers|Linked List|Medium|Meta|add-two-numbers
141|Linked List Cycle|Linked List|Easy|Google + Meta|linked-list-cycle
287|Find the Duplicate Number|Linked List|Medium|Google + Meta|find-the-duplicate-number
146|LRU Cache|Linked List|Medium|Google + Meta|lru-cache
23|Merge k Sorted Lists|Linked List|Hard|Google + Meta|merge-k-sorted-lists
25|Reverse Nodes in k-Group|Linked List|Hard|Google + Meta|reverse-nodes-in-k-group
226|Invert Binary Tree|Trees|Easy|Google + Meta|invert-binary-tree
104|Maximum Depth of Binary Tree|Trees|Easy|Google + Meta|maximum-depth-of-binary-tree
543|Diameter of Binary Tree|Trees|Easy|Core|diameter-of-binary-tree
110|Balanced Binary Tree|Trees|Easy|Core|balanced-binary-tree
100|Same Tree|Trees|Easy|Google + Meta|same-tree
572|Subtree of Another Tree|Trees|Easy|Meta|subtree-of-another-tree
235|Lowest Common Ancestor of a Binary Search Tree|Trees|Medium|Google + Meta|lowest-common-ancestor-of-a-binary-search-tree
102|Binary Tree Level Order Traversal|Trees|Medium|Google + Meta|binary-tree-level-order-traversal
199|Binary Tree Right Side View|Trees|Medium|Meta|binary-tree-right-side-view
1448|Count Good Nodes in Binary Tree|Trees|Medium|Google|count-good-nodes-in-binary-tree
98|Validate Binary Search Tree|Trees|Medium|Google + Meta|validate-binary-search-tree
230|Kth Smallest Element in a BST|Trees|Medium|Google + Meta|kth-smallest-element-in-a-bst
105|Construct Binary Tree from Preorder and Inorder Traversal|Trees|Medium|Google + Meta|construct-binary-tree-from-preorder-and-inorder-traversal
124|Binary Tree Maximum Path Sum|Trees|Hard|Core|binary-tree-maximum-path-sum
297|Serialize and Deserialize Binary Tree|Trees|Hard|Core|serialize-and-deserialize-binary-tree
208|Implement Trie (Prefix Tree)|Tries|Medium|Google + Meta|implement-trie-prefix-tree
211|Design Add and Search Words Data Structure|Tries|Medium|Meta|design-add-and-search-words-data-structure
212|Word Search II|Tries|Hard|Google + Meta|word-search-ii
703|Kth Largest Element in a Stream|Heap / Priority Queue|Easy|Core|kth-largest-element-in-a-stream
1046|Last Stone Weight|Heap / Priority Queue|Easy|Core|last-stone-weight
973|K Closest Points to Origin|Heap / Priority Queue|Medium|Google + Meta|k-closest-points-to-origin
215|Kth Largest Element in an Array|Heap / Priority Queue|Medium|Google + Meta|kth-largest-element-in-an-array
621|Task Scheduler|Heap / Priority Queue|Medium|Google + Meta|task-scheduler
355|Design Twitter|Heap / Priority Queue|Medium|Core|design-twitter
295|Find Median from Data Stream|Heap / Priority Queue|Hard|Google + Meta|find-median-from-data-stream
78|Subsets|Backtracking|Medium|Google + Meta|subsets
39|Combination Sum|Backtracking|Medium|Google + Meta|combination-sum
46|Permutations|Backtracking|Medium|Google + Meta|permutations
90|Subsets II|Backtracking|Medium|Meta|subsets-ii
40|Combination Sum II|Backtracking|Medium|Google + Meta|combination-sum-ii
79|Word Search|Backtracking|Medium|Google + Meta|word-search
131|Palindrome Partitioning|Backtracking|Medium|Google|palindrome-partitioning
17|Letter Combinations of a Phone Number|Backtracking|Medium|Google + Meta|letter-combinations-of-a-phone-number
51|N-Queens|Backtracking|Hard|Google|n-queens
200|Number of Islands|Graphs|Medium|Google + Meta|number-of-islands
133|Clone Graph|Graphs|Medium|Google + Meta|clone-graph
695|Max Area of Island|Graphs|Medium|Google|max-area-of-island
417|Pacific Atlantic Water Flow|Graphs|Medium|Google|pacific-atlantic-water-flow
130|Surrounded Regions|Graphs|Medium|Google|surrounded-regions
994|Rotting Oranges|Graphs|Medium|Core|rotting-oranges
286|Walls and Gates|Graphs|Medium|Google + Meta|walls-and-gates
207|Course Schedule|Graphs|Medium|Google + Meta|course-schedule
210|Course Schedule II|Graphs|Medium|Google + Meta|course-schedule-ii
684|Redundant Connection|Graphs|Medium|Google|redundant-connection
323|Number of Connected Components in an Undirected Graph|Graphs|Medium|Google + Meta|number-of-connected-components-in-an-undirected-graph
261|Graph Valid Tree|Graphs|Medium|Google + Meta|graph-valid-tree
127|Word Ladder|Graphs|Hard|Google + Meta|word-ladder
332|Reconstruct Itinerary|Advanced Graphs|Hard|Google|reconstruct-itinerary
1584|Min Cost to Connect All Points|Advanced Graphs|Medium|Google|min-cost-to-connect-all-points
743|Network Delay Time|Advanced Graphs|Medium|Google|network-delay-time
778|Swim in Rising Water|Advanced Graphs|Hard|Google|swim-in-rising-water
269|Alien Dictionary|Advanced Graphs|Hard|Google|alien-dictionary
787|Cheapest Flights Within K Stops|Advanced Graphs|Medium|Google|cheapest-flights-within-k-stops
70|Climbing Stairs|1-D Dynamic Programming|Easy|Google + Meta|climbing-stairs
746|Min Cost Climbing Stairs|1-D Dynamic Programming|Easy|Core|min-cost-climbing-stairs
198|House Robber|1-D Dynamic Programming|Medium|Google + Meta|house-robber
213|House Robber II|1-D Dynamic Programming|Medium|Google + Meta|house-robber-ii
5|Longest Palindromic Substring|1-D Dynamic Programming|Medium|Google + Meta|longest-palindromic-substring
647|Palindromic Substrings|1-D Dynamic Programming|Medium|Google|palindromic-substrings
91|Decode Ways|1-D Dynamic Programming|Medium|Google + Meta|decode-ways
322|Coin Change|1-D Dynamic Programming|Medium|Google + Meta|coin-change
152|Maximum Product Subarray|1-D Dynamic Programming|Medium|Google + Meta|maximum-product-subarray
139|Word Break|1-D Dynamic Programming|Medium|Google + Meta|word-break
300|Longest Increasing Subsequence|1-D Dynamic Programming|Medium|Google + Meta|longest-increasing-subsequence
416|Partition Equal Subset Sum|1-D Dynamic Programming|Medium|Google|partition-equal-subset-sum
62|Unique Paths|2-D Dynamic Programming|Medium|Google + Meta|unique-paths
1143|Longest Common Subsequence|2-D Dynamic Programming|Medium|Google + Meta|longest-common-subsequence
309|Best Time to Buy and Sell Stock with Cooldown|2-D Dynamic Programming|Medium|Google|best-time-to-buy-and-sell-stock-with-cooldown
518|Coin Change II|2-D Dynamic Programming|Medium|Google|coin-change-ii
494|Target Sum|2-D Dynamic Programming|Medium|Meta|target-sum
97|Interleaving String|2-D Dynamic Programming|Medium|Google|interleaving-string
329|Longest Increasing Path in a Matrix|2-D Dynamic Programming|Hard|Google|longest-increasing-path-in-a-matrix
115|Distinct Subsequences|2-D Dynamic Programming|Hard|Google|distinct-subsequences
72|Edit Distance|2-D Dynamic Programming|Medium|Google + Meta|edit-distance
312|Burst Balloons|2-D Dynamic Programming|Hard|Google|burst-balloons
10|Regular Expression Matching|2-D Dynamic Programming|Hard|Google + Meta|regular-expression-matching
53|Maximum Subarray|Greedy|Medium|Google + Meta|maximum-subarray
55|Jump Game|Greedy|Medium|Google + Meta|jump-game
45|Jump Game II|Greedy|Medium|Google + Meta|jump-game-ii
134|Gas Station|Greedy|Medium|Google|gas-station
846|Hand of Straights|Greedy|Medium|Google|hand-of-straights
1899|Merge Triplets to Form Target Triplet|Greedy|Medium|Google|merge-triplets-to-form-target-triplet
763|Partition Labels|Greedy|Medium|Google|partition-labels
678|Valid Parenthesis String|Greedy|Medium|Google + Meta|valid-parenthesis-string
57|Insert Interval|Intervals|Medium|Google + Meta|insert-interval
56|Merge Intervals|Intervals|Medium|Google + Meta|merge-intervals
435|Non-overlapping Intervals|Intervals|Medium|Google|non-overlapping-intervals
252|Meeting Rooms|Intervals|Easy|Google + Meta|meeting-rooms
253|Meeting Rooms II|Intervals|Medium|Google + Meta|meeting-rooms-ii
352|Minimum Interval to Include Each Query|Intervals|Hard|Core|minimum-interval-to-include-each-query
48|Rotate Image|Math & Geometry|Medium|Google + Meta|rotate-image
54|Spiral Matrix|Math & Geometry|Medium|Google + Meta|spiral-matrix
73|Set Matrix Zeroes|Math & Geometry|Medium|Core|set-matrix-zeroes
202|Happy Number|Math & Geometry|Easy|Google|happy-number
66|Plus One|Math & Geometry|Easy|Google|plus-one
50|Pow(x, n)|Math & Geometry|Medium|Google + Meta|powx-n
43|Multiply Strings|Math & Geometry|Medium|Google + Meta|multiply-strings
2013|Detect Squares|Math & Geometry|Medium|Google|detect-squares
136|Single Number|Bit Manipulation|Easy|Google + Meta|single-number
191|Number of 1 Bits|Bit Manipulation|Easy|Google + Meta|number-of-1-bits
338|Counting Bits|Bit Manipulation|Easy|Google + Meta|counting-bits
190|Reverse Bits|Bit Manipulation|Easy|Core|reverse-bits
268|Missing Number|Bit Manipulation|Easy|Google + Meta|missing-number
371|Sum of Two Integers|Bit Manipulation|Medium|Core|sum-of-two-integers
7|Reverse Integer|Bit Manipulation|Medium|Google + Meta|reverse-integer`;
  const allDsa = dsaRows.trim().split('\n').map((line, index) => {
    const [id, title, topic, difficulty, company, slug] = line.split('|');
    const questId = `DSA-${String(index + 1).padStart(3, '0')}`;
    return { id, questId, title, topic, difficulty, company, pattern: `${questId} · ${topic} · ${difficulty} · ${company}`, url: `https://leetcode.com/problems/${slug}/`, proofRequired: true };
  });
  const lldRepo = 'https://github.com/ashishps1/awesome-low-level-design';
  const hldPrimer = 'https://github.com/donnemartin/system-design-primer';
  const design = (id,title,scope,url,proofRequired=true) => ({id,title,pattern:scope,url,proofRequired});
  const lld = {
    foundation: [
      design('LLD-001','Parking Lot','Floors, spots, vehicle types, gates, ticketing, pricing strategies and spot allocation.',lldRepo),
      design('LLD-002','Splitwise / Expense Sharing','Equal, exact and percentage splits, balances, groups, settlements and pluggable split strategies.',lldRepo),
      design('LLD-003','Elevator Controller','Multiple elevators, internal/external requests, direction, capacity and scheduling policies.',lldRepo),
      design('LLD-004','Library Management','Books and copies, members, search, checkout, returns, reservations, renewals and fines.',lldRepo),
      design('LLD-005','Vending Machine','Inventory, selection, payment, change, dispense, cancellation and state transitions.',lldRepo),
      design('LLD-006','Tic-Tac-Toe','N×N boards, players, turns, win/draw detection and extensible game rules.',lldRepo),
      design('LLD-007','Chess Game','Pieces, legal moves, turns, check/checkmate, castling, promotion and game state.',lldRepo)
    ],
    experienced: [
      design('LLD-008','LRU Cache','O(1) get/put with a hash map and doubly linked list; capacity and eviction behavior.',lldRepo),
      design('LLD-009','Rate Limiter','Token bucket and sliding window; keys, limits, refill, concurrency and rejection response.',lldRepo),
      design('LLD-010','Notification Service','Email/SMS/push, templates, preferences, retries, provider fallback and delivery status.',lldRepo),
      design('LLD-011','Meeting Room Booking','Room capacity/features, availability, booking, cancellation, recurrence and conflict prevention.',lldRepo),
      design('LLD-012','Food Ordering System','Restaurants, menus, carts, orders, payment, acceptance, preparation and delivery state.',lldRepo),
      design('LLD-013','Movie Ticket Booking','Theatres, screens, seats, showtimes, temporary locks, payment, confirmation and expiry.',lldRepo),
      design('LLD-014','Car Rental System','Vehicle inventory, pickup/drop-off, availability, pricing, reservation and cancellation.',lldRepo)
    ],
    expert: [
      design('LLD-015','Logging Framework','Log levels, formatters, appenders, filtering, async writes, rotation and configuration.',lldRepo),
      design('LLD-016','Task Scheduler','One-time/recurring jobs, priorities, workers, retries, cancellation and job status.',lldRepo),
      design('LLD-017','In-Memory File System','Directories, files, paths, CRUD operations, permissions and directory listing.',lldRepo),
      design('LLD-018','Inventory Management','Warehouse stock, reservations, adjustments, low-stock alerts and concurrent updates.',lldRepo),
      design('LLD-019','Payment Processing System','Intents, authorization, capture, refund, idempotency, provider adapters and failure states.',lldRepo),
      design('LLD-020','Thread-Safe Pub/Sub','Topics, publishers, subscribers, delivery/order guarantees, backpressure and concurrent changes.',lldRepo)
    ]
  };
  const hld = {
    foundation: [
      design('HLD-001','URL Shortener (Bitly)','Create/redirect APIs, unique IDs, expiry, analytics, caching, schema and abuse protection.','https://www.hellointerview.com/learn/system-design/problem-breakdowns/bitly',true),
      design('HLD-002','Pastebin','Paste creation/retrieval, expiry, access control, storage, hot reads and capacity estimates.',hldPrimer,true),
      design('HLD-003','News Feed','Feed generation, fanout, ranking, pagination, cache and celebrity hot-key handling.','https://www.hellointerview.com/learn/system-design/problem-breakdowns/facebook-news-feed',true),
      design('HLD-004','Notification Platform','Multi-channel delivery, preferences, templates, queues, retries, deduplication and tracking.',hldPrimer,true),
      design('HLD-005','File Storage / Dropbox','Upload/download, chunking, metadata, sync, versioning, deduplication and device consistency.','https://www.hellointerview.com/learn/system-design/problem-breakdowns/dropbox',true)
    ],
    experienced: [
      design('HLD-006','Chat / WhatsApp','Direct/group messaging, presence, receipts, ordering, offline sync and media.','https://www.hellointerview.com/learn/system-design/problem-breakdowns/whatsapp',true),
      design('HLD-007','Photo Sharing / Instagram','Media upload, feeds, follows, likes/comments, fanout, CDN and pagination.','https://www.hellointerview.com/learn/system-design/problem-breakdowns/instagram',true),
      design('HLD-008','Ride Hailing / Uber','Location ingestion, nearby-driver matching, trip lifecycle, dispatch, pricing and ETA.','https://www.hellointerview.com/learn/system-design/problem-breakdowns/uber',true),
      design('HLD-009','Video Streaming / YouTube','Upload/transcoding, metadata, recommendations, CDN, adaptive bitrate and view counters.','https://www.hellointerview.com/learn/system-design/problem-breakdowns/youtube',true),
      design('HLD-010','Ticket Booking / Ticketmaster','Event discovery, seat inventory, holds, checkout, payment, contention and oversell prevention.','https://www.hellointerview.com/learn/system-design/problem-breakdowns/ticketmaster',true),
      design('HLD-011','Distributed Rate Limiter','Global/per-user quotas, algorithms, distributed counters, consistency and failure behavior.','https://www.hellointerview.com/learn/system-design/problem-breakdowns/distributed-rate-limiter',true),
      design('HLD-012','Collaborative Editor / Google Docs','Realtime collaboration, concurrent edits, conflict resolution, history, presence and offline edits.','https://www.hellointerview.com/learn/system-design/problem-breakdowns/google-docs',true),
      design('HLD-013','Web Crawler','URL frontier, politeness, deduplication, robots rules, workers, retries and indexing.','https://www.hellointerview.com/learn/system-design/problem-breakdowns/web-crawler',true)
    ],
    expert: [
      design('HLD-014','Ad Click Aggregator','High-volume ingestion, deduplication, stream aggregation, late events, storage and query APIs.','https://www.hellointerview.com/learn/system-design/problem-breakdowns/ad-click-aggregator',true),
      design('HLD-015','Search Autocomplete','Prefix lookup, ranking, personalization, index updates, caching and low-latency serving.',hldPrimer,true),
      design('HLD-016','Metrics Monitoring Platform','Metric ingestion, time-series storage, downsampling, dashboards, alerts and retention.',hldPrimer,true),
      design('HLD-017','Distributed Job Scheduler','Submission, scheduling, worker leases, retries, priorities, deduplication and exactly-once limits.',hldPrimer,true),
      design('HLD-018','Global URL / API Gateway','Routing, auth, rate limits, load balancing, discovery, observability and regional failover.',hldPrimer,true),
      design('HLD-019','AI Inference Serving Platform','Model routing, queues, batching, token streaming, quotas, GPU capacity, latency/cost and fallback.',hldPrimer,true),
      design('HLD-020','Event Streaming Platform','Partitioned logs, producers/consumers, ordering, offsets, replay, retention, replication and groups.',hldPrimer,true)
    ]
  };
  return {catalogVersion:2,dsa:{foundation:allDsa.slice(0,50),experienced:allDsa.slice(50,110),expert:allDsa.slice(110)},lld,hld};
})();
