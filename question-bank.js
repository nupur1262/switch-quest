/* Question bank curated from the user's 30-Day Interview Prep Checklist. */
window.BANK = (() => {
  const leet = (id, title, slug, pattern) => ({id:String(id),title,pattern,url:`https://leetcode.com/problems/${slug}/`,proof:true});
  const easy = [
    leet(209,'Minimum Size Subarray Sum','minimum-size-subarray-sum','Sliding window'),
    leet(3,'Longest Substring Without Repeating Characters','longest-substring-without-repeating-characters','Sliding window'),
    leet(680,'Valid Palindrome II','valid-palindrome-ii','Two pointers'),
    leet(560,'Subarray Sum Equals K','subarray-sum-equals-k','Prefix sum + HashMap'),
    leet(359,'Logger Rate Limiter','logger-rate-limiter','HashMap + time'),
    leet(380,'Insert Delete GetRandom O(1)','insert-delete-getrandom-o1','HashMap + array'),
    leet(76,'Minimum Window Substring','minimum-window-substring','Sliding window'),
    leet(424,'Longest Repeating Character Replacement','longest-repeating-character-replacement','Sliding window'),
    leet(1249,'Minimum Remove to Make Valid Parentheses','minimum-remove-to-make-valid-parentheses','Stack'),
    leet(42,'Trapping Rain Water','trapping-rain-water','Two pointers'),
    leet(33,'Search in Rotated Sorted Array','search-in-rotated-sorted-array','Binary search'),
    leet(53,'Maximum Subarray','maximum-subarray','Kadane / prefix'),
    leet(253,'Meeting Rooms II','meeting-rooms-ii','Heap + intervals'),
    leet(729,'My Calendar I','my-calendar-i','Intervals'),
    leet(146,'LRU Cache','lru-cache','HashMap + doubly linked list'),
    leet(199,'Binary Tree Right Side View','binary-tree-right-side-view','Tree BFS'),
    leet(314,'Binary Tree Vertical Order Traversal','binary-tree-vertical-order-traversal','Tree BFS + coordinates'),
    leet(236,'Lowest Common Ancestor of a Binary Tree','lowest-common-ancestor-of-a-binary-tree','Tree DFS'),
    leet(863,'All Nodes Distance K in Binary Tree','all-nodes-distance-k-in-binary-tree','Tree graph traversal'),
    leet(1650,'Lowest Common Ancestor of a Binary Tree III','lowest-common-ancestor-of-a-binary-tree-iii','Parent pointers'),
    leet(200,'Number of Islands','number-of-islands','Graph BFS / DFS'),
    leet(323,'Number of Connected Components in an Undirected Graph','number-of-connected-components-in-an-undirected-graph','Union Find / DFS'),
    leet(127,'Word Ladder','word-ladder','BFS'),
    leet(207,'Course Schedule','course-schedule','Topological sort'),
    leet(210,'Course Schedule II','course-schedule-ii','Topological sort'),
    leet(684,'Redundant Connection','redundant-connection','Union Find'),
    leet(198,'House Robber','house-robber','Dynamic programming'),
    leet(322,'Coin Change','coin-change','Dynamic programming'),
    leet(300,'Longest Increasing Subsequence','longest-increasing-subsequence','Dynamic programming + binary search'),
    leet(1143,'Longest Common Subsequence','longest-common-subsequence','2D dynamic programming'),
    leet(221,'Maximal Square','maximal-square','2D dynamic programming'),
    leet(416,'Partition Equal Subset Sum','partition-equal-subset-sum','Knapsack DP'),
    leet(215,'Kth Largest Element in an Array','kth-largest-element-in-an-array','Heap / quickselect'),
    leet(347,'Top K Frequent Elements','top-k-frequent-elements','Heap / bucket sort'),
    leet(692,'Top K Frequent Words','top-k-frequent-words','Heap + comparator'),
    leet(295,'Find Median from Data Stream','find-median-from-data-stream','Two heaps'),
    leet(739,'Daily Temperatures','daily-temperatures','Monotonic stack'),
    leet(503,'Next Greater Element II','next-greater-element-ii','Monotonic stack'),
    leet(239,'Sliding Window Maximum','sliding-window-maximum','Monotonic deque'),
    leet(1438,'Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit','longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit','Two monotonic deques'),
    leet(862,'Shortest Subarray with Sum at Least K','shortest-subarray-with-sum-at-least-k','Prefix sum + deque'),
    leet(743,'Network Delay Time','network-delay-time','Dijkstra'),
    leet(787,'Cheapest Flights Within K Stops','cheapest-flights-within-k-stops','Bellman-Ford / layered BFS'),
    leet(399,'Evaluate Division','evaluate-division','Graph traversal'),
    leet(827,'Making A Large Island','making-a-large-island','Grid + component labeling'),
    leet(139,'Word Break','word-break','Dynamic programming'),
    leet(72,'Edit Distance','edit-distance','2D dynamic programming'),
    leet(1235,'Maximum Profit in Job Scheduling','maximum-profit-in-job-scheduling','DP + binary search'),
    leet(410,'Split Array Largest Sum','split-array-largest-sum','Binary search on answer'),
    leet(875,'Koko Eating Bananas','koko-eating-bananas','Binary search on answer'),
  ];
  const lldPractice = [
    'Parking lot with pricing strategies','Splitwise expense sharing','LRU cache with eviction','Thread-safe in-memory cache','API rate limiter','Meeting room scheduler','Popularity tracker with O(1) updates','Notification dispatcher with retries','Kafka-like in-memory queue','BookMyShow seat booking','Elevator control system','File system with filters','Snake and Ladder game','Payment / BNPL workflow','Restaurant table reservation'
  ];
  const topics = ['SOLID principles','Object-oriented design','UML and class relationships','Design patterns','Dependency injection','Concurrency and thread safety','Immutability and value objects','Exceptions and error handling','API contracts and idempotency','Collections and data structures','Extensibility and modularity','Testing and test doubles','Persistence and repository pattern','Performance and complexity','Code review and refactoring'];
  const conceptPrompts = [
    'Explain {topic} in your own words, with a Java example.',
    'What design problem does {topic} help solve? Give a concrete example.',
    'When is {topic} useful in a production service? When would you avoid it?',
    'How would you apply {topic} to the parking-lot design?',
    'How would you apply {topic} to a rate limiter or cache?',
    'What is a common misuse of {topic}, and how would you spot it in review?',
    'What trade-off does {topic} introduce? Explain the alternative.',
    'How would you test code that uses {topic}? Name edge cases.',
    'How can {topic} improve changeability without overengineering?',
    'Describe a bug or failure mode related to {topic} and how to prevent it.',
    'How does {topic} affect class boundaries and responsibilities?',
    'How would you explain {topic} to a teammate using a small code sketch?',
    'Compare two reasonable approaches involving {topic}. Which would you choose and why?',
    'What follow-up question could an interviewer ask about {topic}? Answer it.',
    'Give a two-minute interview answer about {topic}, including one trade-off.'
  ];
  const practice = (id,title,kind='LLD practice') => ({id,title,pattern:kind,proof:true});
  const hld = (id,title,url,focus) => ({id,title,pattern:focus,url,proof:true});
  const hi = 'https://www.hellointerview.com/learn/system-design/in-a-hurry/problem-breakdowns';
  const hldBeginner = [
    hld('bitly','URL shortener (Bitly)','https://www.hellointerview.com/learn/system-design/problem-breakdowns/bitly','IDs, redirects, caching'),
    hld('dropbox','File storage and sync (Dropbox)',hi,'Metadata, blobs, sync'),
    hld('ticketmaster','Ticket booking (Ticketmaster)','https://www.hellointerview.com/learn/system-design/problem-breakdowns/ticketmaster','Contention, reservations'),
    hld('news-feed','News feed','https://www.hellointerview.com/learn/system-design/problem-breakdowns/fb-news-feed','Fanout, feed ranking'),
    hld('whatsapp','Chat and messaging (WhatsApp)',hi,'Realtime delivery'),
    hld('notifications','Notification system',hi,'Queues, retries, preferences'),
    hld('cache','Distributed cache','https://www.hellointerview.com/learn/system-design/problem-breakdowns/distributed-cache','Sharding, eviction, hot keys'),
    hld('rate-limiter','Distributed rate limiter','https://www.hellointerview.com/learn/system-design/problem-breakdowns/distributed-rate-limiter','Token bucket, Redis'),
    hld('uber','Ride matching (Uber)',hi,'Geospatial search, matching'),
    hld('price-tracker','Price-drop tracking and alerts',hi,'Scheduled checks, notification fanout')
  ];
  const experiencedDSA = [easy[20],easy[23],easy[24],easy[26],easy[27],easy[28],easy[32],easy[33],easy[34],easy[40],easy[41],easy[42],easy[44],easy[45],easy[46]];
  const expertDSA = [easy[9],easy[18],easy[29],easy[30],easy[31],easy[37],easy[39],easy[40],easy[41],easy[44],easy[45],easy[46],easy[47],easy[48],easy[49]];
  const advancedLLD = ['Concurrent cache with read/write locks','Token bucket under concurrent load','Extensible payment orchestration','Multi-tenant notification service','In-memory job scheduler','Distributed lock client','Resilient webhook delivery','Inventory reservation service','Search autocomplete engine','Rate limiter with pluggable policies','Auditable ledger and transfers','Feature flag evaluation engine','Thread pool and task queue','Design an extensible rules engine','Unseen LLD prompt: clarify, model, implement'];
  const expertLLD = ['Design an unfamiliar subscription billing engine','Design a concurrent bounded buffer','Design a retry scheduler with jitter','Design a pluggable authorization engine','Design an in-memory search index','Design a lease-based lock manager','Design a multi-channel notification service','Design a resilient payment workflow','Design a concurrent leaderboard','Design a versioned configuration service','Design a streaming aggregator','Design an idempotent webhook platform','Design a distributed work queue API','Design a cache with admission control','Unseen problem: 45-minute spoken design'];
  const hldExperienced = [hld('exp-price','Price-drop alert system',hi,'Polling, change detection'),hld('exp-notify','Notification delivery at scale',hi,'Fanout, retries'),hld('exp-feed','Personalized social feed','https://www.hellointerview.com/learn/system-design/problem-breakdowns/fb-news-feed','Push vs pull'),hld('exp-cache','Distributed cache','https://www.hellointerview.com/learn/system-design/problem-breakdowns/distributed-cache','Replication and hot keys'),hld('exp-tickets','Ticket booking','https://www.hellointerview.com/learn/system-design/problem-breakdowns/ticketmaster','No double booking'),hld('exp-chat','Chat service',hi,'WebSockets, ordering'),hld('exp-video','Video streaming',hi,'Encoding, CDN'),hld('exp-search','Search autocomplete',hi,'Tries, ranking'),hld('exp-jobs','Job scheduler',hi,'Leases, retries'),hld('exp-ride','Ride matching',hi,'Geo index, dispatch')];
  const hldExpert = [hld('hard-payment','Payment system',hi,'Idempotency, ledger'),hld('hard-flash','Flash sale inventory',hi,'Hot partitions, fairness'),hld('hard-uber','Ride matching deep dive',hi,'Capacity, failures'),hld('hard-docs','Collaborative document editor',hi,'Conflict resolution'),hld('hard-crawler','Web crawler',hi,'Frontier, politeness'),hld('hard-cache','Distributed cache failure modes','https://www.hellointerview.com/learn/system-design/problem-breakdowns/distributed-cache','Failover, consistency'),hld('hard-rate','Rate limiter deep dive','https://www.hellointerview.com/learn/system-design/problem-breakdowns/distributed-rate-limiter','Global limits, clock skew'),hld('hard-notify','Notification system deep dive',hi,'Backpressure, retries'),hld('hard-ai','LLM-backed support summarizer',hi,'Rate limits, evals, cost'),hld('hard-feed','News feed capacity and trade-offs','https://www.hellointerview.com/learn/system-design/problem-breakdowns/fb-news-feed','Fanout, hot users')];
  return {dsa:easy,lldPractice,topics,conceptPrompts,hldBeginner,levels:{
    experienced:{dsa:experiencedDSA,lld:advancedLLD.map((x,i)=>practice('exp-lld-'+i,x,'Experienced LLD')),hld:hldExperienced},
    expert:{dsa:expertDSA,lld:expertLLD.map((x,i)=>practice('expert-lld-'+i,x,'Expert LLD')),hld:hldExpert}
  }};
})();
