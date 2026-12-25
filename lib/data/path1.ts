// GENERATED from the 180-day plan. Edit freely.
import type { Week } from "@/lib/types";

import type { P1Day } from "@/lib/types";

export const P1_WEEKS: Week[] = [
 {
  "n": 1,
  "title": "Toolchain, shell, Git",
  "goal": "You live in the terminal. Every file you write is in Git.",
  "start": 1,
  "end": 7
 },
 {
  "n": 2,
  "title": "Python I (CS50P)",
  "goal": "Write correct small programs from a blank file without help.",
  "start": 8,
  "end": 14
 },
 {
  "n": 3,
  "title": "Python II: tests, files, OOP, a real CLI",
  "goal": "Ship a tested command-line tool someone else can run.",
  "start": 15,
  "end": 21
 },
 {
  "n": 4,
  "title": "C basics",
  "goal": "Write, compile and debug C programs with warnings on.",
  "start": 22,
  "end": 28
 },
 {
  "n": 5,
  "title": "Data structures in C",
  "goal": "Build each core structure yourself and know its cost.",
  "start": 29,
  "end": 35
 },
 {
  "n": 6,
  "title": "Algorithms I",
  "goal": "Analyse cost before coding; solve problems with patterns.",
  "start": 36,
  "end": 42
 },
 {
  "n": 7,
  "title": "Algorithms II",
  "goal": "Graphs, trees and dynamic programming without looking up solutions.",
  "start": 43,
  "end": 49
 },
 {
  "n": 8,
  "title": "Discrete maths and proofs",
  "goal": "Prove things. Stop trusting intuition alone.",
  "start": 50,
  "end": 56
 },
 {
  "n": 9,
  "title": "Computer architecture: Nand2Tetris Part I",
  "goal": "You build a computer from NAND gates upward.",
  "start": 57,
  "end": 63
 },
 {
  "n": 10,
  "title": "Systems programming: bits, assembly, caches",
  "goal": "See what the compiler and CPU actually do.",
  "start": 64,
  "end": 70
 },
 {
  "n": 11,
  "title": "Operating systems I: virtualisation",
  "goal": "Processes, scheduling and memory, then a shell you built.",
  "start": 71,
  "end": 77
 },
 {
  "n": 12,
  "title": "Operating systems II: concurrency and files",
  "goal": "Threads, locks and file systems made concrete.",
  "start": 78,
  "end": 84
 },
 {
  "n": 13,
  "title": "Networking",
  "goal": "Move bytes over a network and read them on the wire.",
  "start": 85,
  "end": 91
 },
 {
  "n": 14,
  "title": "Databases",
  "goal": "Model data well, then build a storage engine.",
  "start": 92,
  "end": 98
 },
 {
  "n": 15,
  "title": "Interpreter I: Crafting Interpreters",
  "goal": "Build a language front-end and tree-walk interpreter.",
  "start": 99,
  "end": 105
 },
 {
  "n": 16,
  "title": "Interpreter II: functions, classes, VM",
  "goal": "Finish the language and meet a bytecode VM.",
  "start": 106,
  "end": 112
 },
 {
  "n": 17,
  "title": "Web fundamentals",
  "goal": "Understand the browser-server loop by building it.",
  "start": 113,
  "end": 119
 },
 {
  "n": 18,
  "title": "Software engineering",
  "goal": "Debug, test, review, package, deploy.",
  "start": 120,
  "end": 126
 },
 {
  "n": 19,
  "title": "Security",
  "goal": "Think like an attacker, then fix like an engineer.",
  "start": 127,
  "end": 133
 },
 {
  "n": 20,
  "title": "Mathematics for machine learning",
  "goal": "Linear algebra, calculus, probability in code.",
  "start": 134,
  "end": 140
 },
 {
  "n": 21,
  "title": "Machine learning fundamentals",
  "goal": "Train, evaluate, and understand classic models.",
  "start": 141,
  "end": 147
 },
 {
  "n": 22,
  "title": "Deep learning and transformers",
  "goal": "Build a small GPT by hand.",
  "start": 148,
  "end": 154
 },
 {
  "n": 23,
  "title": "LLM engineering",
  "goal": "Fine-tune, run locally, retrieve, evaluate.",
  "start": 155,
  "end": 161
 },
 {
  "n": 24,
  "title": "Distributed systems and system design",
  "goal": "Know how real services scale and fail.",
  "start": 162,
  "end": 168
 },
 {
  "n": 25,
  "title": "Capstone build",
  "goal": "One deep project with tests and benchmarks.",
  "start": 169,
  "end": 175
 },
 {
  "n": 26,
  "title": "Proof of work and next plan",
  "goal": "Make it visible and plan the next 180 days.",
  "start": 176,
  "end": 180
 }
];

export const P1_DAYS: P1Day[] = [
 {
  "day": 1,
  "week": 1,
  "title": "Set up the machine",
  "resource": "Missing Semester 2026 L1 (Shell)",
  "tasks": [
   "Install WSL2 or Linux, VS Code, Git, Python 3.12+, gcc, make",
   "Create GitHub repo cs-180 with journal.md",
   "Run every command shown in L1 yourself"
  ],
  "output": "setup.md listing tool versions"
 },
 {
  "day": 2,
  "week": 1,
  "title": "Shell fluency",
  "resource": "Missing Semester L1 exercises",
  "tasks": [
   "Do all L1 exercises",
   "Write ftypes.sh counting files by extension in a folder",
   "Chmod +x and run it"
  ],
  "output": "ftypes.sh committed"
 },
 {
  "day": 3,
  "week": 1,
  "title": "Command-line environment",
  "resource": "Missing Semester L2",
  "tasks": [
   "Write aliases and a prompt in .bashrc",
   "Learn tmux (split, detach, reattach)",
   "Create dotfiles repo",
   "Add SSH key to GitHub"
  ],
  "output": "dotfiles repo pushed"
 },
 {
  "day": 4,
  "week": 1,
  "title": "Editor mastery",
  "resource": "Missing Semester L3",
  "tasks": [
   "Finish vimtutor twice",
   "Edit a 200-line file with keyboard only",
   "Configure VS Code: formatter, linter, terminal"
  ],
  "output": "Written list of 15 shortcuts you now use"
 },
 {
  "day": 5,
  "week": 1,
  "title": "Git properly",
  "resource": "Missing Semester L5 (Version Control)",
  "tasks": [
   "Practice init/add/commit/branch/merge/rebase -i/stash/bisect",
   "Create and resolve a deliberate merge conflict",
   "Find a planted bug with git bisect"
  ],
  "output": "git-lab repo with conflict log"
 },
 {
  "day": 6,
  "week": 1,
  "title": "Computational thinking",
  "resource": "CS50x Lecture 0",
  "tasks": [
   "Watch Lecture 0",
   "Write 5 algorithms in pseudocode (phone book search, tea-making, FizzBuzz, palindrome, max of list)",
   "Implement 2 of them in Python"
  ],
  "output": "pseudocode.md + 2 scripts"
 },
 {
  "day": 7,
  "week": 1,
  "title": "Week 1 review",
  "resource": "Journal only",
  "tasks": [
   "Teach aloud 10 min: shell, pipe, commit, branch, algorithm",
   "Redo ftypes.sh from blank file",
   "List 3 weak spots and fix one"
  ],
  "output": "Checkpoint note in journal"
 },
 {
  "day": 8,
  "week": 2,
  "title": "Functions and variables",
  "resource": "CS50P Lecture 0",
  "tasks": [
   "Watch Lecture 0",
   "Pset 0: indoor voice, playback, making faces, einstein, tip calculator",
   "Commit each solution"
  ],
  "output": "pset0 folder (5 programs)"
 },
 {
  "day": 9,
  "week": 2,
  "title": "Conditionals",
  "resource": "CS50P Lecture 1",
  "tasks": [
   "Watch Lecture 1",
   "Pset 1: deep thought, home federal, file extensions, math interpreter, meal time",
   "Check every solution with check50 style cases you write"
  ],
  "output": "pset1 folder"
 },
 {
  "day": 10,
  "week": 2,
  "title": "Loops",
  "resource": "CS50P Lecture 2",
  "tasks": [
   "Watch Lecture 2",
   "Pset 2: camelCase, coke machine, just setting up my twttr, vanity plates, nutrition facts",
   "Trace one loop by hand on paper"
  ],
  "output": "pset2 folder"
 },
 {
  "day": 11,
  "week": 2,
  "title": "Exceptions",
  "resource": "CS50P Lecture 3",
  "tasks": [
   "Watch Lecture 3",
   "Pset 3: fuel gauge, felipe's taqueria, grocery list, outdated",
   "Make each program survive bad input"
  ],
  "output": "pset3 folder"
 },
 {
  "day": 12,
  "week": 2,
  "title": "Libraries",
  "resource": "CS50P Lecture 4",
  "tasks": [
   "Watch Lecture 4",
   "Pset 4: emojize, figlet, adieu, guess game, little professor, bitcoin index (use a public API)",
   "Read one library's docs page fully"
  ],
  "output": "pset4 folder"
 },
 {
  "day": 13,
  "week": 2,
  "title": "Data structures",
  "resource": "Python Tutorial sections 3-5",
  "tasks": [
   "Read sections 3-5",
   "Implement stack and queue using list and collections.deque",
   "Solve 8 Exercism Python exercises"
  ],
  "output": "Exercism streak + stack_queue.py"
 },
 {
  "day": 14,
  "week": 2,
  "title": "Week 2 review",
  "resource": "Journal only",
  "tasks": [
   "Rebuild the coke machine and vanity plates from blank file",
   "Explain list vs tuple vs dict vs set aloud",
   "Fix weakest pset"
  ],
  "output": "Checkpoint note"
 },
 {
  "day": 15,
  "week": 3,
  "title": "Unit tests",
  "resource": "CS50P Lecture 5",
  "tasks": [
   "Watch Lecture 5",
   "Pset 5: test_twttr, test_bank, test_plates, test_fuel",
   "Install pytest",
   "Break your code on purpose and watch tests fail"
  ],
  "output": "pset5 + pytest passing"
 },
 {
  "day": 16,
  "week": 3,
  "title": "File I/O",
  "resource": "CS50P Lecture 6",
  "tasks": [
   "Watch Lecture 6",
   "Pset 6: lines counter, pizza.py (CSV to table), scourgify",
   "Handle missing and empty files"
  ],
  "output": "pset6 folder"
 },
 {
  "day": 17,
  "week": 3,
  "title": "Regular expressions",
  "resource": "CS50P Lecture 7",
  "tasks": [
   "Watch Lecture 7",
   "Pset 7: numb3rs, watch on YouTube, working 9 to 5, response (email validation)",
   "Write down why regex cannot parse HTML"
  ],
  "output": "pset7 folder"
 },
 {
  "day": 18,
  "week": 3,
  "title": "Object-oriented Python",
  "resource": "CS50P Lecture 8",
  "tasks": [
   "Watch Lecture 8",
   "Pset 8: seasons of love, cookie jar, CS50 shirtificate",
   "Write a class with __init__, __str__, a property and a classmethod"
  ],
  "output": "pset8 folder"
 },
 {
  "day": 19,
  "week": 3,
  "title": "Et cetera",
  "resource": "CS50P Lecture 9",
  "tasks": [
   "Watch Lecture 9",
   "Practice type hints, argparse, generators, decorators, set and dict comprehension",
   "Run mypy once on your code"
  ],
  "output": "pset9 notes + mypy output"
 },
 {
  "day": 20,
  "week": 3,
  "title": "Build a CLI",
  "resource": "Python Tutorial sections 6-9",
  "tasks": [
   "Read modules and classes sections",
   "Build notesearch CLI: argparse, pathlib, search folder, print matching lines",
   "Add 8 pytest tests"
  ],
  "output": "notesearch repo"
 },
 {
  "day": 21,
  "week": 3,
  "title": "Ship v0.1",
  "resource": "Journal only",
  "tasks": [
   "Write README with install/run/examples",
   "Run from fresh clone",
   "Make a non-programmer use it and note where they stall",
   "Tag v0.1.0"
  ],
  "output": "Tagged release + feedback note"
 },
 {
  "day": 22,
  "week": 4,
  "title": "Hello, C",
  "resource": "CS50x Lecture 1",
  "tasks": [
   "Watch Lecture 1",
   "Compile with gcc -Wall -Wextra -Wpedantic",
   "Solve hello, mario, cash from Pset 1",
   "Read every compiler warning aloud"
  ],
  "output": "pset1c folder"
 },
 {
  "day": 23,
  "week": 4,
  "title": "Luhn and gdb",
  "resource": "Beej's C ch. 1-5",
  "tasks": [
   "Solve credit (Luhn) in C",
   "Debug it with gdb: break, step, print, watch",
   "Explain int sizes with sizeof printout"
  ],
  "output": "credit.c + gdb session log"
 },
 {
  "day": 24,
  "week": 4,
  "title": "Arrays and strings",
  "resource": "CS50x Lecture 2",
  "tasks": [
   "Watch Lecture 2",
   "Pset 2: scrabble, readability",
   "Learn null terminator by printing bytes of a string"
  ],
  "output": "pset2c folder"
 },
 {
  "day": 25,
  "week": 4,
  "title": "Cipher programs",
  "resource": "Beej's C strings chapter",
  "tasks": [
   "Pset 2: caesar and substitution",
   "Handle argv validation",
   "Test empty and very long input"
  ],
  "output": "caesar.c, substitution.c"
 },
 {
  "day": 26,
  "week": 4,
  "title": "Pointers visualised",
  "resource": "Beej's C pointers chapter",
  "tasks": [
   "Draw box-and-arrow memory diagrams for 5 snippets",
   "Write swap(int*,int*)",
   "Explain & and * in 3 sentences"
  ],
  "output": "pointers.md diagrams"
 },
 {
  "day": 27,
  "week": 4,
  "title": "Memory and files",
  "resource": "CS50x Lecture 4",
  "tasks": [
   "Watch Lecture 4",
   "Malloc, free, valgrind",
   "Pset 4: volume",
   "Fix every valgrind error"
  ],
  "output": "volume.c valgrind-clean"
 },
 {
  "day": 28,
  "week": 4,
  "title": "C review",
  "resource": "Journal only",
  "tasks": [
   "From a blank file write my_strlen, my_strcpy, my_strcmp, my_strtok with tests",
   "Run under valgrind and ASan",
   "List what C makes explicit that Python hides"
  ],
  "output": "libstr repo"
 },
 {
  "day": 29,
  "week": 5,
  "title": "Linked list",
  "resource": "CS50x Lecture 5",
  "tasks": [
   "Watch Lecture 5",
   "Implement singly linked list: push, insert sorted, find, delete",
   "Test delete head, tail, missing"
  ],
  "output": "list.c valgrind-clean"
 },
 {
  "day": 30,
  "week": 5,
  "title": "Dynamic array",
  "resource": "Beej's C malloc/realloc",
  "tasks": [
   "Implement vector with doubling growth",
   "Explain amortised O(1) append with a table of copies",
   "Test 1,000,000 pushes"
  ],
  "output": "vector.c + analysis"
 },
 {
  "day": 31,
  "week": 5,
  "title": "Hash table",
  "resource": "CS50x Lecture 5",
  "tasks": [
   "Implement hash table with chaining",
   "Write two hash functions and count collisions on 50,000 words",
   "Resize at load factor"
  ],
  "output": "hashtable.c + collision stats"
 },
 {
  "day": 32,
  "week": 5,
  "title": "Speller",
  "resource": "CS50x Pset 5",
  "tasks": [
   "Build speller using your hash table or trie",
   "Benchmark against staff-style baseline",
   "Record time and memory"
  ],
  "output": "speller + benchmark.md"
 },
 {
  "day": 33,
  "week": 5,
  "title": "Stack, queue, tree",
  "resource": "VisuAlgo.net",
  "tasks": [
   "Watch stack, queue, BST on VisuAlgo",
   "Implement stack, circular queue, BST insert/search/in-order in C"
  ],
  "output": "ds.c with tests"
 },
 {
  "day": 34,
  "week": 5,
  "title": "Trie and debugging zoo",
  "resource": "Beej's C + valgrind docs",
  "tasks": [
   "Implement trie insert/search",
   "Fix 3 deliberately buggy programs (leak, overflow, use-after-free) using valgrind and ASan"
  ],
  "output": "bug_zoo.md root causes"
 },
 {
  "day": 35,
  "week": 5,
  "title": "Week 5 review",
  "resource": "Journal only",
  "tasks": [
   "Write a 10-question exam on pointers, heap, hashing, amortised cost",
   "Take it a day later without notes",
   "Fix gaps"
  ],
  "output": "exam + score"
 },
 {
  "day": 36,
  "week": 6,
  "title": "Asymptotics",
  "resource": "MIT 6.006 Lectures 1-2",
  "tasks": [
   "Watch L1-2",
   "Prove 3 Big-O claims formally",
   "Time a function at n, 2n, 4n, 8n and plot"
  ],
  "output": "bigo.md + plot"
 },
 {
  "day": 37,
  "week": 6,
  "title": "Recursion and backtracking",
  "resource": "Erickson Algorithms ch. 1",
  "tasks": [
   "Read ch. 1",
   "Solve subsets, permutations, N-Queens (n=8) recursively",
   "Draw the recursion tree for one"
  ],
  "output": "3 solutions + tree drawing"
 },
 {
  "day": 38,
  "week": 6,
  "title": "Sorting",
  "resource": "MIT 6.006 sorting lectures",
  "tasks": [
   "Implement merge sort and quicksort in Python and C",
   "Benchmark vs built-in on 10^6 items",
   "Explain stability"
  ],
  "output": "sorts repo + benchmark table"
 },
 {
  "day": 39,
  "week": 6,
  "title": "Binary search patterns",
  "resource": "NeetCode.io roadmap: Binary Search",
  "tasks": [
   "Implement binary search 3 ways (iterative, recursive, lower-bound)",
   "Solve 5 NeetCode binary-search problems",
   "State loop invariant"
  ],
  "output": "5 solutions + invariant"
 },
 {
  "day": 40,
  "week": 6,
  "title": "Two pointers and windows",
  "resource": "NeetCode.io: Two Pointers, Sliding Window",
  "tasks": [
   "Solve 6 problems",
   "For each write brute-force first, then optimised",
   "Note complexity"
  ],
  "output": "6 solutions"
 },
 {
  "day": 41,
  "week": 6,
  "title": "Heaps",
  "resource": "MIT 6.006 heaps lecture",
  "tasks": [
   "Implement binary heap (push, pop, heapify)",
   "Solve top-k and merge-k-lists",
   "Explain why heapify is O(n)"
  ],
  "output": "heap.py + 2 problems"
 },
 {
  "day": 42,
  "week": 6,
  "title": "Week 6 review",
  "resource": "Journal only",
  "tasks": [
   "Timed 90-min set: 3 unseen problems",
   "Write complexity and proof sketch for each",
   "Review misses"
  ],
  "output": "Scored mock log"
 },
 {
  "day": 43,
  "week": 7,
  "title": "Balanced trees",
  "resource": "MIT 6.006 AVL lecture",
  "tasks": [
   "Watch AVL lecture",
   "Implement BST + AVL rotations",
   "Test with sorted insert 100k items vs plain BST"
  ],
  "output": "avl.py + height stats"
 },
 {
  "day": 44,
  "week": 7,
  "title": "Graph traversal",
  "resource": "Erickson Algorithms ch. 5",
  "tasks": [
   "Read ch. 5",
   "Implement BFS and DFS (iterative and recursive)",
   "Solve number of islands, clone graph, course schedule"
  ],
  "output": "graph.py + 3 problems"
 },
 {
  "day": 45,
  "week": 7,
  "title": "Shortest paths",
  "resource": "MIT 6.006 shortest path lectures",
  "tasks": [
   "Implement Dijkstra with heap and Bellman-Ford",
   "Find a graph where Dijkstra fails (negative edge)",
   "Run on a grid maze"
  ],
  "output": "paths.py + failure case"
 },
 {
  "day": 46,
  "week": 7,
  "title": "Union-find and MST",
  "resource": "Erickson Algorithms MST chapter",
  "tasks": [
   "Implement union-find with path compression and union by rank",
   "Kruskal MST",
   "Topological sort"
  ],
  "output": "dsu.py, mst.py, toposort.py"
 },
 {
  "day": 47,
  "week": 7,
  "title": "Dynamic programming I",
  "resource": "Erickson Algorithms ch. 3",
  "tasks": [
   "Read ch. 3",
   "Solve Fibonacci, climbing stairs, 0/1 knapsack, LCS: top-down then bottom-up",
   "Write the recurrence in words first"
  ],
  "output": "dp1.py + recurrences"
 },
 {
  "day": 48,
  "week": 7,
  "title": "DP II and greedy",
  "resource": "NeetCode.io: 1-D and 2-D DP",
  "tasks": [
   "Solve LIS, edit distance, coin change, interval scheduling",
   "State why greedy works or fails in each"
  ],
  "output": "dp2.py + proofs sketch"
 },
 {
  "day": 49,
  "week": 7,
  "title": "Week 7 review",
  "resource": "Journal only",
  "tasks": [
   "Build terminal or matplotlib visualiser for 3 algorithms",
   "Do a 2-hour virtual contest on Codeforces or LeetCode"
  ],
  "output": "Visualiser repo + contest log"
 },
 {
  "day": 50,
  "week": 8,
  "title": "Logic and proofs",
  "resource": "Mathematics for Computer Science (MIT book) ch. 1-3",
  "tasks": [
   "Read ch. 1-3",
   "Write 3 direct proofs and 2 proofs by contradiction by hand",
   "Prove sqrt(2) is irrational"
  ],
  "output": "proofs.pdf (photo ok)"
 },
 {
  "day": 51,
  "week": 8,
  "title": "Induction",
  "resource": "MCS ch. 5",
  "tasks": [
   "Read ch. 5",
   "Prove sum of first n integers and 2^n > n by induction",
   "Prove binary search correct using a loop invariant"
  ],
  "output": "induction.md"
 },
 {
  "day": 52,
  "week": 8,
  "title": "Sets and functions",
  "resource": "MCS ch. 4 and 8",
  "tasks": [
   "Prove properties of injective/surjective maps",
   "Implement set operations from scratch in Python"
  ],
  "output": "sets.py + proofs"
 },
 {
  "day": 53,
  "week": 8,
  "title": "Number theory",
  "resource": "MCS ch. 9",
  "tasks": [
   "Implement gcd, extended Euclid, modular exponentiation",
   "Build toy RSA with small primes and break it by factoring"
  ],
  "output": "rsa_toy.py"
 },
 {
  "day": 54,
  "week": 8,
  "title": "Counting",
  "resource": "MCS ch. 15",
  "tasks": [
   "Solve 15 counting problems",
   "Verify 5 by brute-force enumeration in Python"
  ],
  "output": "counting.py"
 },
 {
  "day": 55,
  "week": 8,
  "title": "Probability",
  "resource": "Harvard Stat 110 Lectures 1-3",
  "tasks": [
   "Watch L1-3",
   "Simulate birthday paradox and Monty Hall in Python with 10^6 trials",
   "Compare to exact answers"
  ],
  "output": "prob_sims.py"
 },
 {
  "day": 56,
  "week": 8,
  "title": "Week 8 review",
  "resource": "Journal only",
  "tasks": [
   "Prove correctness of merge sort and Dijkstra on paper",
   "Write one-page formula sheet with a misconception per topic"
  ],
  "output": "sheet.pdf"
 },
 {
  "day": 57,
  "week": 9,
  "title": "Boolean logic",
  "resource": "Nand2Tetris Unit 1 lectures",
  "tasks": [
   "Download the course software",
   "Watch unit 1",
   "Write truth tables for AND, OR, XOR, MUX",
   "Prove all gates can be built from NAND"
  ],
  "output": "logic.md"
 },
 {
  "day": 58,
  "week": 9,
  "title": "Project 1: gates",
  "resource": "Nand2Tetris Project 1",
  "tasks": [
   "Build Not, And, Or, Xor, Mux, DMux, then 16-bit and 8-way versions in HDL",
   "Pass all test scripts"
  ],
  "output": "project1 passing"
 },
 {
  "day": 59,
  "week": 9,
  "title": "Project 2: ALU",
  "resource": "Nand2Tetris Unit 2 + Project 2",
  "tasks": [
   "Build HalfAdder, FullAdder, Add16, Inc16, ALU",
   "Explain two's complement",
   "Pass tests"
  ],
  "output": "project2 passing"
 },
 {
  "day": 60,
  "week": 9,
  "title": "Project 3: memory",
  "resource": "Nand2Tetris Unit 3 + Project 3",
  "tasks": [
   "Build Bit, Register, RAM8 up to RAM16K, PC",
   "Explain clock and flip-flop in your own words"
  ],
  "output": "project3 passing"
 },
 {
  "day": 61,
  "week": 9,
  "title": "Project 4: machine language",
  "resource": "Nand2Tetris Unit 4 + Project 4",
  "tasks": [
   "Write Mult.asm and Fill.asm in Hack assembly",
   "Trace registers by hand for Mult"
  ],
  "output": "project4 passing"
 },
 {
  "day": 62,
  "week": 9,
  "title": "Project 5: the computer",
  "resource": "Nand2Tetris Unit 5 + Project 5",
  "tasks": [
   "Build Memory, CPU, Computer",
   "Run Add and Max programs on your chip",
   "Draw the fetch-decode-execute diagram"
  ],
  "output": "project5 passing"
 },
 {
  "day": 63,
  "week": 9,
  "title": "Project 6: assembler",
  "resource": "Nand2Tetris Unit 6 + Project 6",
  "tasks": [
   "Write the Hack assembler in Python or C",
   "Assemble Pong",
   "Run Pong on the CPU emulator"
  ],
  "output": "assembler repo"
 },
 {
  "day": 64,
  "week": 10,
  "title": "Bits and integers",
  "resource": "CMU 15-213 lectures on bits and integers",
  "tasks": [
   "Data Lab puzzles 1-6 (self-study labs)",
   "Explain overflow with 3 examples"
  ],
  "output": "datalab notes"
 },
 {
  "day": 65,
  "week": 10,
  "title": "Floats",
  "resource": "CMU 15-213 floating point lecture",
  "tasks": [
   "Data Lab remaining puzzles",
   "Print float bit patterns in C",
   "Show why 0.1+0.2 != 0.3"
  ],
  "output": "float.c + explanation"
 },
 {
  "day": 66,
  "week": 10,
  "title": "x86-64 assembly",
  "resource": "CS:APP ch. 3 or 15-213 machine-level lectures",
  "tasks": [
   "Compile C with gcc -S -O0 and -O2",
   "Read the output on godbolt.org",
   "Annotate a loop, an if and a function call"
  ],
  "output": "asm_notes.md"
 },
 {
  "day": 67,
  "week": 10,
  "title": "Bomb Lab I",
  "resource": "CS:APP Bomb Lab (self-study)",
  "tasks": [
   "Use gdb and objdump",
   "Defuse phases 1-3",
   "Write how you found each answer"
  ],
  "output": "bomb_log.md"
 },
 {
  "day": 68,
  "week": 10,
  "title": "Bomb Lab II",
  "resource": "CS:APP Bomb Lab",
  "tasks": [
   "Defuse phases 4-6 (or Attack Lab phase 1)",
   "Draw the stack frame you attacked"
  ],
  "output": "bomb_log.md complete"
 },
 {
  "day": 69,
  "week": 10,
  "title": "Caches and locality",
  "resource": "15-213 memory hierarchy lectures",
  "tasks": [
   "Write matrix multiply with 6 loop orders",
   "Time them",
   "Explain results with cache lines"
  ],
  "output": "cache_bench.c + table"
 },
 {
  "day": 70,
  "week": 10,
  "title": "Linking and loading",
  "resource": "CS:APP ch. 7",
  "tasks": [
   "Use objdump, nm, readelf on a small program",
   "Explain static vs dynamic linking",
   "Write end-to-end explanation of what happens when you run ./a.out"
  ],
  "output": "run_a_program.md"
 },
 {
  "day": 71,
  "week": 11,
  "title": "Processes",
  "resource": "OSTEP ch. 1, 4-6",
  "tasks": [
   "Write C programs using fork, exec, wait",
   "Print PIDs and show parent-child relation"
  ],
  "output": "fork_lab.c"
 },
 {
  "day": 72,
  "week": 11,
  "title": "Scheduling",
  "resource": "OSTEP ch. 7-9",
  "tasks": [
   "Simulate FIFO, SJF, RR, MLFQ in Python",
   "Compare turnaround and response time on same workload"
  ],
  "output": "sched_sim.py + table"
 },
 {
  "day": 73,
  "week": 11,
  "title": "Address spaces and malloc",
  "resource": "OSTEP ch. 13-17",
  "tasks": [
   "Write your own malloc/free with a free list in C",
   "Test with 1000 random alloc/free ops"
  ],
  "output": "mymalloc.c"
 },
 {
  "day": 74,
  "week": 11,
  "title": "Paging",
  "resource": "OSTEP ch. 18-20",
  "tasks": [
   "Run the paging homework simulator",
   "Compute translations by hand for 10 addresses",
   "Explain TLB"
  ],
  "output": "paging.md"
 },
 {
  "day": 75,
  "week": 11,
  "title": "Swapping",
  "resource": "OSTEP ch. 21-23",
  "tasks": [
   "Implement LRU, FIFO, random page replacement in Python",
   "Plot hit rate vs cache size"
  ],
  "output": "replace.py + plot"
 },
 {
  "day": 76,
  "week": 11,
  "title": "Mini shell I",
  "resource": "OSTEP ch. 5 + man pages",
  "tasks": [
   "Write a shell: read line, parse, fork/exec, builtins cd and exit",
   "Handle empty line and unknown command"
  ],
  "output": "shell.c v1"
 },
 {
  "day": 77,
  "week": 11,
  "title": "Mini shell II",
  "resource": "man 2 pipe, dup2, sigaction",
  "tasks": [
   "Add pipes, redirection, background jobs, Ctrl-C handling",
   "Write 15 scripted tests",
   "README"
  ],
  "output": "shell repo tagged"
 },
 {
  "day": 78,
  "week": 12,
  "title": "Threads and locks",
  "resource": "OSTEP ch. 25-28",
  "tasks": [
   "Write pthread counter with a race",
   "Observe wrong result",
   "Fix with mutex",
   "Time both"
  ],
  "output": "race.c"
 },
 {
  "day": 79,
  "week": 12,
  "title": "Condition variables",
  "resource": "OSTEP ch. 30-31",
  "tasks": [
   "Implement bounded buffer producer-consumer with cv and with semaphores"
  ],
  "output": "boundedbuf.c"
 },
 {
  "day": 80,
  "week": 12,
  "title": "Concurrency bugs",
  "resource": "OSTEP ch. 32",
  "tasks": [
   "Create a deadlock",
   "Detect with ThreadSanitizer",
   "Fix with lock ordering"
  ],
  "output": "deadlock.c + fix"
 },
 {
  "day": 81,
  "week": 12,
  "title": "Thread pool",
  "resource": "OSTEP concurrency chapters",
  "tasks": [
   "Build a thread pool with a task queue in C",
   "Benchmark 1 vs 4 vs 8 workers",
   "Explain results"
  ],
  "output": "threadpool repo"
 },
 {
  "day": 82,
  "week": 12,
  "title": "File systems",
  "resource": "OSTEP ch. 36-41",
  "tasks": [
   "Use stat and debugfs to inspect inodes",
   "Draw inode/block layout for a 3-block file"
  ],
  "output": "fs_notes.md"
 },
 {
  "day": 83,
  "week": 12,
  "title": "xv6",
  "resource": "MIT 6.S081 (now 6.1810) lectures 1-2 + xv6 book ch. 1-2",
  "tasks": [
   "Clone xv6-riscv",
   "Boot in QEMU",
   "Add a hello user program and a trivial new system call"
  ],
  "output": "xv6 fork with commit"
 },
 {
  "day": 84,
  "week": 12,
  "title": "File system simulator",
  "resource": "OSTEP file system implementation",
  "tasks": [
   "Build inode+bitmap+block file system simulator in Python: create, write, read, delete",
   "Test with fsck-style checker"
  ],
  "output": "fs_sim repo"
 },
 {
  "day": 85,
  "week": 13,
  "title": "Internet overview",
  "resource": "Kurose and Ross video lectures ch. 1",
  "tasks": [
   "Capture DNS and HTTP packets in Wireshark",
   "Label each layer of one packet"
  ],
  "output": "capture.pcap + labels"
 },
 {
  "day": 86,
  "week": 13,
  "title": "HTTP by hand",
  "resource": "MDN HTTP overview + Beej's Network Guide",
  "tasks": [
   "Write raw HTTP/1.1 GET with Python sockets",
   "Parse headers",
   "Handle redirects"
  ],
  "output": "http_client.py"
 },
 {
  "day": 87,
  "week": 13,
  "title": "TCP echo server",
  "resource": "Beej's Network Guide ch. 5-7",
  "tasks": [
   "Write TCP echo server in C",
   "Serve multiple clients with poll()",
   "Test with 50 parallel clients"
  ],
  "output": "echo.c"
 },
 {
  "day": 88,
  "week": 13,
  "title": "Reliable transfer",
  "resource": "Kurose and Ross transport layer",
  "tasks": [
   "Implement stop-and-wait over UDP with loss simulation",
   "Add sequence numbers and timeouts"
  ],
  "output": "rdt.py"
 },
 {
  "day": 89,
  "week": 13,
  "title": "HTTP server",
  "resource": "MDN HTTP + RFC 9112 skim",
  "tasks": [
   "Build HTTP/1.1 static-file server from sockets",
   "Content types, 404, keep-alive",
   "Benchmark with wrk or ab"
  ],
  "output": "httpd repo"
 },
 {
  "day": 90,
  "week": 13,
  "title": "IP and subnets",
  "resource": "Kurose and Ross network layer",
  "tasks": [
   "Solve 20 subnetting problems",
   "Run traceroute and explain each hop",
   "Explain NAT"
  ],
  "output": "net_notes.md"
 },
 {
  "day": 91,
  "week": 13,
  "title": "TLS and chat server",
  "resource": "MDN TLS overview",
  "tasks": [
   "Capture a TLS handshake",
   "Label each message",
   "Build multi-room chat server"
  ],
  "output": "chat repo"
 },
 {
  "day": 92,
  "week": 14,
  "title": "SQL basics",
  "resource": "SQLBolt all lessons",
  "tasks": [
   "Finish every SQLBolt lesson",
   "Re-run each in SQLite locally",
   "Write 10 queries on your own dataset"
  ],
  "output": "sqlbolt_notes.sql"
 },
 {
  "day": 93,
  "week": 14,
  "title": "Schema design",
  "resource": "CS50 SQL Lectures 1-2",
  "tasks": [
   "Design library schema",
   "Normalise to 3NF",
   "Add keys and constraints",
   "Insert 100 rows"
  ],
  "output": "schema.sql + ER diagram"
 },
 {
  "day": 94,
  "week": 14,
  "title": "Advanced SQL",
  "resource": "CS50 SQL Lectures 3-5",
  "tasks": [
   "Use window functions, CTEs, indexes",
   "Compare EXPLAIN QUERY PLAN with and without index"
  ],
  "output": "advanced.sql + plan diff"
 },
 {
  "day": 95,
  "week": 14,
  "title": "Storage",
  "resource": "CMU 15-445 lectures 1-4",
  "tasks": [
   "Implement slotted-page heap file in Python",
   "Insert, scan, delete records"
  ],
  "output": "heapfile.py"
 },
 {
  "day": 96,
  "week": 14,
  "title": "B+ tree",
  "resource": "CMU 15-445 tree indexes lecture",
  "tasks": [
   "Implement B+ tree insert and search in Python",
   "Visualise splits"
  ],
  "output": "bptree.py"
 },
 {
  "day": 97,
  "week": 14,
  "title": "Transactions",
  "resource": "CMU 15-445 transactions + MVCC lectures",
  "tasks": [
   "Reproduce dirty read and lost update in SQLite or Postgres",
   "Explain isolation levels"
  ],
  "output": "isolation_demo.md"
 },
 {
  "day": 98,
  "week": 14,
  "title": "Mini key-value store",
  "resource": "CMU 15-445 storage + logging lectures",
  "tasks": [
   "Build KV store with write-ahead log and sorted SSTable files",
   "Add crash-recovery test",
   "Benchmark vs dict"
  ],
  "output": "kvstore repo"
 },
 {
  "day": 99,
  "week": 15,
  "title": "Plan the language",
  "resource": "Crafting Interpreters ch. 1-3",
  "tasks": [
   "Read ch. 1-3",
   "Write grammar for your language on paper",
   "Create repo with test folder"
  ],
  "output": "grammar.md"
 },
 {
  "day": 100,
  "week": 15,
  "title": "Scanner",
  "resource": "Crafting Interpreters ch. 4",
  "tasks": [
   "Implement scanner with line numbers and errors",
   "20 token tests"
  ],
  "output": "scanner + tests"
 },
 {
  "day": 101,
  "week": 15,
  "title": "Syntax tree",
  "resource": "Crafting Interpreters ch. 5",
  "tasks": [
   "Define AST nodes",
   "Implement AST printer"
  ],
  "output": "ast + printer"
 },
 {
  "day": 102,
  "week": 15,
  "title": "Parser",
  "resource": "Crafting Interpreters ch. 6",
  "tasks": [
   "Implement recursive-descent expression parser with precedence",
   "Error recovery"
  ],
  "output": "parser + tests"
 },
 {
  "day": 103,
  "week": 15,
  "title": "Evaluate expressions",
  "resource": "Crafting Interpreters ch. 7",
  "tasks": [
   "Implement interpreter for expressions",
   "Runtime errors with line numbers"
  ],
  "output": "expr eval + tests"
 },
 {
  "day": 104,
  "week": 15,
  "title": "Statements and state",
  "resource": "Crafting Interpreters ch. 8",
  "tasks": [
   "Add print, var, assignment, block scope"
  ],
  "output": "stmt eval + tests"
 },
 {
  "day": 105,
  "week": 15,
  "title": "Control flow",
  "resource": "Crafting Interpreters ch. 9",
  "tasks": [
   "Add if, while, for",
   "Build REPL",
   "Write 10 sample programs"
  ],
  "output": "REPL + samples"
 },
 {
  "day": 106,
  "week": 16,
  "title": "Functions",
  "resource": "Crafting Interpreters ch. 10",
  "tasks": [
   "Add functions, calls, return",
   "Native clock() function"
  ],
  "output": "functions working"
 },
 {
  "day": 107,
  "week": 16,
  "title": "Resolving",
  "resource": "Crafting Interpreters ch. 11",
  "tasks": [
   "Add resolver pass",
   "Fix closure scoping bug",
   "Write 5 closure tests"
  ],
  "output": "resolver + tests"
 },
 {
  "day": 108,
  "week": 16,
  "title": "Classes",
  "resource": "Crafting Interpreters ch. 12",
  "tasks": [
   "Add classes, methods, this, init"
  ],
  "output": "classes working"
 },
 {
  "day": 109,
  "week": 16,
  "title": "Inheritance",
  "resource": "Crafting Interpreters ch. 13",
  "tasks": [
   "Add inheritance and super",
   "Run 5 sample programs end to end"
  ],
  "output": "full language v1"
 },
 {
  "day": 110,
  "week": 16,
  "title": "Bytecode VM start",
  "resource": "Crafting Interpreters ch. 14-15",
  "tasks": [
   "In C implement chunk, opcodes, disassembler, and stack VM"
  ],
  "output": "vm skeleton"
 },
 {
  "day": 111,
  "week": 16,
  "title": "Compile expressions",
  "resource": "Crafting Interpreters ch. 16-17",
  "tasks": [
   "Implement on-demand scanner and Pratt parser emitting bytecode",
   "Run arithmetic"
  ],
  "output": "vm arithmetic"
 },
 {
  "day": 112,
  "week": 16,
  "title": "Language review",
  "resource": "Journal only",
  "tasks": [
   "Write language spec (syntax, semantics, examples)",
   "Benchmark fib(30) tree-walker vs VM",
   "Draft blog post"
  ],
  "output": "spec + benchmark"
 },
 {
  "day": 113,
  "week": 17,
  "title": "HTML",
  "resource": "MDN Learn Web Development: HTML",
  "tasks": [
   "Build a semantic multi-page site without frameworks",
   "Validate with W3C validator",
   "Keyboard-test it"
  ],
  "output": "site v1"
 },
 {
  "day": 114,
  "week": 17,
  "title": "CSS layout",
  "resource": "MDN: CSS layout, flexbox, grid",
  "tasks": [
   "Rebuild site responsive with flexbox and grid",
   "Test at 360px and 1440px"
  ],
  "output": "site v2"
 },
 {
  "day": 115,
  "week": 17,
  "title": "JavaScript and DOM",
  "resource": "MDN: JavaScript first steps + DOM",
  "tasks": [
   "Build todo app: add, complete, delete, filter",
   "No libraries",
   "Use devtools debugger once"
  ],
  "output": "todo app"
 },
 {
  "day": 116,
  "week": 17,
  "title": "HTTP deep dive",
  "resource": "MDN: HTTP caching, cookies, CORS",
  "tasks": [
   "Inspect network tab of 3 sites",
   "Explain cache headers and a CORS failure you trigger on purpose"
  ],
  "output": "http_notes.md"
 },
 {
  "day": 117,
  "week": 17,
  "title": "Backend API",
  "resource": "FastAPI or Flask official tutorial",
  "tasks": [
   "Build REST API with SQLite: create, list, update, delete",
   "Validation and error codes"
  ],
  "output": "api repo"
 },
 {
  "day": 118,
  "week": 17,
  "title": "Auth basics",
  "resource": "OWASP Authentication and Password Storage cheat sheets",
  "tasks": [
   "Add login with hashed passwords (argon2 or bcrypt library), sessions, CSRF protection",
   "Never roll your own crypto"
  ],
  "output": "auth added + threat notes"
 },
 {
  "day": 119,
  "week": 17,
  "title": "Ship full stack",
  "resource": "Render, Cloudflare Pages or GitHub Pages docs",
  "tasks": [
   "Connect frontend to API",
   "Write 10 tests",
   "Deploy on free tier",
   "README with live link"
  ],
  "output": "live URL"
 },
 {
  "day": 120,
  "week": 18,
  "title": "Debugging and profiling",
  "resource": "Missing Semester L4",
  "tasks": [
   "Use pdb, gdb, strace",
   "Profile a slow program with cProfile or perf",
   "Fix top bottleneck"
  ],
  "output": "profile report"
 },
 {
  "day": 121,
  "week": 18,
  "title": "Testing depth",
  "resource": "pytest docs + Hypothesis docs",
  "tasks": [
   "Add fixtures, mocks, parametrised and property-based tests to a past project",
   "Reach 80% branch coverage with meaningful asserts"
  ],
  "output": "tests PR"
 },
 {
  "day": 122,
  "week": 18,
  "title": "Code review",
  "resource": "Google Engineering Practices: code review",
  "tasks": [
   "Read reviewer guide",
   "Review one real open-source PR",
   "Review your own old PR line by line",
   "Write 5 comments"
  ],
  "output": "review notes"
 },
 {
  "day": 123,
  "week": 18,
  "title": "Packaging",
  "resource": "Missing Semester L6 (Packaging and Shipping Code)",
  "tasks": [
   "Package a Python tool",
   "Publish to TestPyPI",
   "Use semantic versioning"
  ],
  "output": "published package"
 },
 {
  "day": 124,
  "week": 18,
  "title": "CI",
  "resource": "GitHub Actions docs: quickstart",
  "tasks": [
   "Add workflow: lint, test, build on every push",
   "Add status badge",
   "Make it fail on purpose"
  ],
  "output": "CI green + badge"
 },
 {
  "day": 125,
  "week": 18,
  "title": "Docker",
  "resource": "Docker Get Started",
  "tasks": [
   "Containerise your full-stack app",
   "Compose app + Postgres",
   "Run on clean machine"
  ],
  "output": "Dockerfile + compose"
 },
 {
  "day": 126,
  "week": 18,
  "title": "Code quality",
  "resource": "Missing Semester L8-9 + Refactoring Guru",
  "tasks": [
   "Refactor a messy repo with tests protecting behaviour",
   "Apply 3 patterns only where they simplify"
  ],
  "output": "refactor PR"
 },
 {
  "day": 127,
  "week": 19,
  "title": "Threat modelling",
  "resource": "OWASP Top 10 + Threat Modeling Manifesto",
  "tasks": [
   "Read Top 10",
   "STRIDE your web app on one page",
   "Draw data-flow diagram"
  ],
  "output": "threat_model.md"
 },
 {
  "day": 128,
  "week": 19,
  "title": "SQL injection",
  "resource": "PortSwigger Web Security Academy: SQL injection",
  "tasks": [
   "Complete 3 labs",
   "Fix the same bug in your app with parameterised queries"
  ],
  "output": "3 labs solved"
 },
 {
  "day": 129,
  "week": 19,
  "title": "XSS",
  "resource": "PortSwigger: Cross-site scripting",
  "tasks": [
   "Complete 3 labs",
   "Add output escaping and a CSP header to your app"
  ],
  "output": "3 labs solved"
 },
 {
  "day": 130,
  "week": 19,
  "title": "Access control",
  "resource": "PortSwigger: Access control + Authentication",
  "tasks": [
   "Complete 3 labs",
   "Add authorisation checks to every route in your app",
   "Test as another user"
  ],
  "output": "3 labs solved"
 },
 {
  "day": 131,
  "week": 19,
  "title": "Linux wargames",
  "resource": "OverTheWire Bandit",
  "tasks": [
   "Complete levels 0-15",
   "Write what each level taught"
  ],
  "output": "bandit_notes.md"
 },
 {
  "day": 132,
  "week": 19,
  "title": "Cryptography",
  "resource": "Cryptopals Set 1",
  "tasks": [
   "Solve challenges 1-4 in Python",
   "Explain XOR cipher breaking"
  ],
  "output": "cryptopals repo"
 },
 {
  "day": 133,
  "week": 19,
  "title": "Security audit",
  "resource": "OWASP ASVS skim",
  "tasks": [
   "Audit your own app",
   "Fix 5 findings",
   "Write audit report with severity"
  ],
  "output": "audit.md"
 },
 {
  "day": 134,
  "week": 20,
  "title": "Vectors and matrices",
  "resource": "3Blue1Brown Essence of Linear Algebra ep. 1-5",
  "tasks": [
   "Implement dot product, matrix multiply, transpose in numpy and by hand",
   "Visualise a transformation"
  ],
  "output": "la1.ipynb"
 },
 {
  "day": 135,
  "week": 20,
  "title": "Linear systems",
  "resource": "3Blue1Brown LA ep. 6-10 + MIT 18.06 L1-3",
  "tasks": [
   "Solve Ax=b by Gaussian elimination from scratch",
   "Compare to numpy"
  ],
  "output": "la2.ipynb"
 },
 {
  "day": 136,
  "week": 20,
  "title": "Eigen and PCA",
  "resource": "3Blue1Brown LA ep. 13-14",
  "tasks": [
   "Compute eigenvectors",
   "Implement PCA from scratch on a small dataset",
   "Plot"
  ],
  "output": "pca.ipynb"
 },
 {
  "day": 137,
  "week": 20,
  "title": "Calculus",
  "resource": "3Blue1Brown Essence of Calculus",
  "tasks": [
   "Watch ep. 1-6",
   "Implement numerical derivative and gradient checker",
   "Apply chain rule by hand to a 2-layer function"
  ],
  "output": "calc.ipynb"
 },
 {
  "day": 138,
  "week": 20,
  "title": "Gradients",
  "resource": "Mathematics for Machine Learning (mml-book) ch. 5",
  "tasks": [
   "Read ch. 5",
   "Run gradient descent on a 2-D function",
   "Animate the path",
   "Vary learning rate"
  ],
  "output": "gd.ipynb"
 },
 {
  "day": 139,
  "week": 20,
  "title": "Probability for ML",
  "resource": "Harvard Stat 110 L. 4-8",
  "tasks": [
   "Implement Naive Bayes spam filter from scratch",
   "Report precision and recall"
  ],
  "output": "naive_bayes.py"
 },
 {
  "day": 140,
  "week": 20,
  "title": "Math review",
  "resource": "Journal only",
  "tasks": [
   "Derive cross-entropy loss from maximum likelihood",
   "Explain SVD in plain English",
   "One-page sheet"
  ],
  "output": "ml_math_sheet.pdf"
 },
 {
  "day": 141,
  "week": 21,
  "title": "Linear regression",
  "resource": "Stanford CS229 notes or Andrew Ng ML Specialization (audit)",
  "tasks": [
   "Implement linear regression with gradient descent in numpy",
   "Compare to closed form",
   "Plot loss"
  ],
  "output": "linreg.ipynb"
 },
 {
  "day": 142,
  "week": 21,
  "title": "Logistic regression",
  "resource": "CS229 notes on logistic regression",
  "tasks": [
   "Implement from scratch",
   "Plot decision boundary",
   "Add L2 regularisation"
  ],
  "output": "logreg.ipynb"
 },
 {
  "day": 143,
  "week": 21,
  "title": "scikit-learn",
  "resource": "Kaggle Learn: Intro and Intermediate ML",
  "tasks": [
   "Run pipeline with train/test split and cross-validation",
   "Choose metrics",
   "Titanic baseline"
  ],
  "output": "titanic.ipynb"
 },
 {
  "day": 144,
  "week": 21,
  "title": "Autograd",
  "resource": "Karpathy: building micrograd (Zero to Hero ep. 1)",
  "tasks": [
   "Watch and code along",
   "Extend with tanh, exp, pow",
   "Explain backprop in 5 sentences"
  ],
  "output": "micrograd repo"
 },
 {
  "day": 145,
  "week": 21,
  "title": "Neural net from scratch",
  "resource": "Karpathy micrograd + 3Blue1Brown neural networks",
  "tasks": [
   "Train MLP on MNIST with numpy or your engine",
   "Report accuracy",
   "Visualise 10 mistakes"
  ],
  "output": "mnist_scratch.ipynb"
 },
 {
  "day": 146,
  "week": 21,
  "title": "Generalisation",
  "resource": "Google ML Crash Course: overfitting, regularisation",
  "tasks": [
   "Overfit on purpose",
   "Fix with regularisation and more data",
   "Show learning curves",
   "Find a data-leakage example"
  ],
  "output": "overfit.ipynb"
 },
 {
  "day": 147,
  "week": 21,
  "title": "ML project",
  "resource": "Kaggle Playground competition",
  "tasks": [
   "Enter a Playground competition",
   "Baseline, feature work, validation",
   "Submit",
   "Write post-mortem"
  ],
  "output": "submission + postmortem"
 },
 {
  "day": 148,
  "week": 22,
  "title": "PyTorch basics",
  "resource": "PyTorch tutorials: Learn the Basics",
  "tasks": [
   "Do all 8 tutorial pages",
   "Recreate your MNIST MLP in PyTorch",
   "Use GPU on Colab or Kaggle"
  ],
  "output": "pytorch_mnist.ipynb"
 },
 {
  "day": 149,
  "week": 22,
  "title": "Bigram and MLP language model",
  "resource": "Karpathy makemore ep. 2-3",
  "tasks": [
   "Watch and code along",
   "Train name generator",
   "Plot loss",
   "Sample 20 names"
  ],
  "output": "makemore1.ipynb"
 },
 {
  "day": 150,
  "week": 22,
  "title": "Training dynamics",
  "resource": "Karpathy makemore ep. 4-5 (batchnorm, backprop)",
  "tasks": [
   "Implement batchnorm",
   "Manually backprop one layer",
   "Check against autograd"
  ],
  "output": "makemore2.ipynb"
 },
 {
  "day": 151,
  "week": 22,
  "title": "Attention",
  "resource": "Karpathy: Let's build GPT (first half)",
  "tasks": [
   "Watch and code along through self-attention",
   "Write attention shapes on paper"
  ],
  "output": "gpt_part1.ipynb"
 },
 {
  "day": 152,
  "week": 22,
  "title": "Train a GPT",
  "resource": "Karpathy: Let's build GPT (second half)",
  "tasks": [
   "Finish transformer block",
   "Train on a text you choose",
   "Sample output",
   "Record loss curve"
  ],
  "output": "tiny-gpt repo"
 },
 {
  "day": 153,
  "week": 22,
  "title": "Tokenizer",
  "resource": "Karpathy: Let's build the GPT Tokenizer",
  "tasks": [
   "Implement BPE from scratch",
   "Train on a corpus",
   "Explain tokenisation quirks"
  ],
  "output": "bpe.py"
 },
 {
  "day": 154,
  "week": 22,
  "title": "Paper day",
  "resource": "Attention Is All You Need + d2l.ai transformer chapter",
  "tasks": [
   "Annotate each equation",
   "Write 1-page explainer in plain language"
  ],
  "output": "explainer.md"
 },
 {
  "day": 155,
  "week": 23,
  "title": "Stanford CS336 I",
  "resource": "CS336 Lectures 1-2",
  "tasks": [
   "Implement BPE training from Assignment 1 spirit or finish yours",
   "Resource-accounting: count params and FLOPs of tiny GPT"
  ],
  "output": "cs336_notes.md"
 },
 {
  "day": 156,
  "week": 23,
  "title": "Architecture details",
  "resource": "CS336 architecture lecture",
  "tasks": [
   "Implement RMSNorm, RoPE, SwiGLU in PyTorch",
   "Unit-test shapes"
  ],
  "output": "modern_blocks.py"
 },
 {
  "day": 157,
  "week": 23,
  "title": "Fine-tuning basics",
  "resource": "Hugging Face LLM Course ch. 1-3",
  "tasks": [
   "Do chapters",
   "Fine-tune small model on a classification dataset with Trainer"
  ],
  "output": "hf_finetune.ipynb"
 },
 {
  "day": 158,
  "week": 23,
  "title": "LoRA",
  "resource": "Hugging Face PEFT docs",
  "tasks": [
   "LoRA fine-tune a small open model on free GPU",
   "Compare outputs before/after on 10 prompts"
  ],
  "output": "lora.ipynb"
 },
 {
  "day": 159,
  "week": 23,
  "title": "Local inference",
  "resource": "Ollama + llama.cpp docs",
  "tasks": [
   "Run 3 local models",
   "Measure tokens/sec",
   "Explain quantisation trade-off with measurements"
  ],
  "output": "local_llm_bench.md"
 },
 {
  "day": 160,
  "week": 23,
  "title": "RAG from scratch",
  "resource": "Hugging Face LLM Course: embeddings, semantic search",
  "tasks": [
   "Build RAG without a framework: chunk, embed, store, retrieve, answer with citations"
  ],
  "output": "rag repo"
 },
 {
  "day": 161,
  "week": 23,
  "title": "Evaluations",
  "resource": "Hugging Face + your own data",
  "tasks": [
   "Create 30-question eval with answers and sources",
   "Measure retrieval hit rate and answer faithfulness",
   "Fix biggest failure"
  ],
  "output": "eval report"
 },
 {
  "day": 162,
  "week": 24,
  "title": "MapReduce",
  "resource": "MIT 6.5840 Lecture 1 + MapReduce paper",
  "tasks": [
   "Install Go",
   "Write word-count in Go"
  ],
  "output": "wc.go"
 },
 {
  "day": 163,
  "week": 24,
  "title": "Go concurrency",
  "resource": "Go Tour concurrency + 6.5840 Lab 1 starter",
  "tasks": [
   "Finish Go Tour",
   "Study Lab 1 skeleton",
   "Draft coordinator design on paper"
  ],
  "output": "lab1_design.md"
 },
 {
  "day": 164,
  "week": 24,
  "title": "Lab 1: MapReduce",
  "resource": "MIT 6.5840 Lab 1",
  "tasks": [
   "Implement coordinator and workers",
   "Pass the provided tests"
  ],
  "output": "Lab 1 passing"
 },
 {
  "day": 165,
  "week": 24,
  "title": "Lab 1 finish",
  "resource": "MIT 6.5840 Lab 1",
  "tasks": [
   "Handle worker crashes and timeouts",
   "Run tests 20 times for flakiness",
   "Write what failed"
  ],
  "output": "Lab 1 stable"
 },
 {
  "day": 166,
  "week": 24,
  "title": "Consensus",
  "resource": "Raft paper + MIT 6.5840 Raft lectures",
  "tasks": [
   "Read the paper",
   "Use the Raft visualisation to trace election and log replication",
   "Explain terms/leaders"
  ],
  "output": "raft_notes.md"
 },
 {
  "day": 167,
  "week": 24,
  "title": "System design primer",
  "resource": "System Design Primer (GitHub)",
  "tasks": [
   "Read scaling, caching, sharding, load balancing",
   "Design URL shortener on paper with numbers"
  ],
  "output": "design1.md"
 },
 {
  "day": 168,
  "week": 24,
  "title": "Building blocks",
  "resource": "System Design Primer",
  "tasks": [
   "Design rate limiter and chat system on paper",
   "Implement token-bucket and consistent hashing in Python with tests"
  ],
  "output": "ratelimit.py + hashring.py"
 },
 {
  "day": 169,
  "week": 25,
  "title": "Pick and spec",
  "resource": "Teach Yourself CS",
  "tasks": [
   "Pick ONE: mini database, xv6 feature, language + VM, GPT from scratch with evals, or Raft KV store",
   "Write scope, milestones, test plan, benchmark plan"
  ],
  "output": "capstone_spec.md"
 },
 {
  "day": 170,
  "week": 25,
  "title": "Skeleton and tests",
  "resource": "Your capstone spec",
  "tasks": [
   "Create repo, CI, test harness, empty modules",
   "Write first 10 failing tests"
  ],
  "output": "skeleton + CI"
 },
 {
  "day": 171,
  "week": 25,
  "title": "Core I",
  "resource": "Your references",
  "tasks": [
   "Build first major component",
   "Pass its tests",
   "Commit small"
  ],
  "output": "component 1"
 },
 {
  "day": 172,
  "week": 25,
  "title": "Core II",
  "resource": "Your references",
  "tasks": [
   "Build second major component",
   "Integration test between them"
  ],
  "output": "component 2"
 },
 {
  "day": 173,
  "week": 25,
  "title": "Core III",
  "resource": "Your references",
  "tasks": [
   "Build third component",
   "Fix top 3 bugs",
   "Record each root cause"
  ],
  "output": "component 3"
 },
 {
  "day": 174,
  "week": 25,
  "title": "Benchmark",
  "resource": "Your spec",
  "tasks": [
   "Benchmark against a baseline with reproducible method",
   "Record environment",
   "Plot"
  ],
  "output": "benchmark.md"
 },
 {
  "day": 175,
  "week": 25,
  "title": "Design doc",
  "resource": "Google design doc guidance",
  "tasks": [
   "Write design doc: problem, design, alternatives, trade-offs, limits",
   "Ask someone to review"
  ],
  "output": "design.md reviewed"
 },
 {
  "day": 176,
  "week": 26,
  "title": "Polish",
  "resource": "Your capstone",
  "tasks": [
   "Fix top defects",
   "Clean README",
   "Add install/run/test steps",
   "Tag v1.0"
  ],
  "output": "v1.0 release"
 },
 {
  "day": 177,
  "week": 26,
  "title": "Write-up",
  "resource": "Your capstone",
  "tasks": [
   "Write technical blog post: architecture, what broke, benchmarks, lessons",
   "Publish on dev.to, Medium or personal site"
  ],
  "output": "published post"
 },
 {
  "day": 178,
  "week": 26,
  "title": "Open-source PR",
  "resource": "goodfirstissue.dev",
  "tasks": [
   "Find a good-first-issue in a real repo",
   "Reproduce, fix, test, open PR"
  ],
  "output": "PR link"
 },
 {
  "day": 179,
  "week": 26,
  "title": "Mock interviews",
  "resource": "Pramp (now part of Exponent) or a friend",
  "tasks": [
   "Do 2 timed algorithm problems and 1 system design aloud",
   "Get written feedback"
  ],
  "output": "interview feedback"
 },
 {
  "day": 180,
  "week": 26,
  "title": "Retrospective",
  "resource": "Journal only",
  "tasks": [
   "Compare with Day 1 baseline",
   "List 10 skills gained and 5 gaps",
   "Choose next 180 days: one deep course, one deep project"
  ],
  "output": "next_plan.md"
 }
];

export const P1_MILESTONES: Record<number, string> = {
 "30": "MONTH 1 EXAM: From a blank file, build a linked list and a hash table in C in 40 minutes. Valgrind clean. Then explain pointers, stack and heap aloud for 5 minutes.",
 "60": "MONTH 2 EXAM: Solve 3 unseen medium problems in 90 minutes, no hints. Write complexity and a correctness argument for each.",
 "90": "MONTH 3 EXAM: Draw and explain from memory what happens from typing ./a.out to pixels on screen: shell, fork, exec, loader, virtual memory, CPU, syscalls.",
 "120": "MONTH 4 EXAM: Explain on paper: TCP handshake, a B+ tree split, a page fault, a closure in your interpreter. Record yourself. Re-watch and fix gaps.",
 "150": "MONTH 5 EXAM: From a blank file, write a tiny neural net with backprop in 60 minutes and train it on a toy dataset. Explain every gradient."
};
