'use client';

import React, { useState } from 'react';
import {
  BookOpen, Terminal, Variable, Binary, Calculator, Shuffle, Monitor, 
  GitFork, Repeat, CornerDownLeft, Code2, Cpu, Layers, List, 
  Scissors, Filter, Workflow, Box, Lock, GitMerge, MoreHorizontal, 
  FileJson, Network, MousePointerClick, Zap, ShieldAlert, HardDrive, 
  Cookie, Clock, Infinity as InfinityIcon, CheckSquare, Activity, 
  CloudDownload, Server, Blocks, Link2, Package, AlertTriangle, Search, Calendar, CheckCircle2
} from 'lucide-react';

// Structured React Native Data
const nextJsTopics = [
  { 
    id: "01", 
    title: "Introduction to JavaScript", 
    icon: BookOpen,
    overview: "Understand the core nature of JS, its history, and how JavaScript engines compile code.",
    learnings: [
      { title: "What is JavaScript", desc: "High-level, dynamic, and multi-paradigm language core." },
      { title: "History of JavaScript", desc: "Evolution from Netscape to the modern web standard." },
      { title: "ECMAScript", desc: "Understanding the TC39 committee and standard specifications." },
      { title: "JavaScript Engines", desc: "How Google V8, SpiderMonkey, and JavaScriptCore interpret code." },
      { title: "Interpreted vs Compiled", desc: "Just-In-Time (JIT) compilation processes under the hood." },
      { title: "Single-threaded nature", desc: "Analyzing execution environments with a single call stack." }
    ]
  },
  { 
    id: "02", 
    title: "Variables & Memory Allocation", 
    icon: Variable,
    overview: "Master data declarations, modern keywords, scoping, and parsing behaviors.",
    learnings: [
      { title: "var keyword", desc: "Functional scope variables and global object attachments." },
      { title: "let & const", desc: "Block-scoped variables and structural mutations rules." },
      { title: "Scope", desc: "Differentiating between Global, Local, and Block spaces." },
      { title: "Hoisting", desc: "How the compiler hoists declarations and the Temporal Dead Zone (TDZ)." }
    ]
  },
  { 
    id: "03", 
    title: "Data Types Foundations", 
    icon: Binary,
    overview: "Deep dive into primitive and non-primitive value categories inside JS.",
    learnings: [
      { title: "String & Number", desc: "Handling text sequences and standard double-precision floats." },
      { title: "BigInt & Boolean", desc: "Working with massive integers and binary true/false logic flags." },
      { title: "Undefined & Null", desc: "Differentiating uninitialized states from intentional empty values." },
      { title: "Symbol & Object", desc: "Creating unique immutable identifiers and complex structural keys." }
    ]
  },
  { 
    id: "04", 
    title: "Operators & Expressions", 
    icon: Calculator,
    overview: "Utilize mathematics, logic gates, and modern short-circuit operators.",
    learnings: [
      { title: "Arithmetic & Assignment", desc: "Standard math operations and variable value updates." },
      { title: "Comparison & Logical", desc: "Strict equality evaluations and logical short-circuit gates." },
      { title: "Ternary & Nullish Coalescing", desc: "Writing compact inline conditions and utilizing the ?? operator." },
      { title: "Optional Chaining & Bitwise", desc: "Safe nested property reads via ?. and binary low-level operations." }
    ]
  },
  { 
    id: "05", 
    title: "Type Conversion & Coercion", 
    icon: Shuffle,
    overview: "Understand implicit engine adjustments and forced explicit type casting.",
    learnings: [
      { title: "Implicit coercion", desc: "How JS automatically converts mismatched types behind the scenes." },
      { title: "Explicit conversion", desc: "Manual casting using Number(), String(), and Boolean() wrappers." },
      { title: "Truthy/Falsy values", desc: "Identifying items that evaluate to true or false in conditions." }
    ]
  },
  { 
    id: "06", 
    title: "Input & Output Primitives", 
    icon: Monitor,
    overview: "Manage standard runtime logs and native browser pop-up interactions.",
    learnings: [
      { title: "console.log", desc: "Printing telemetry and debugging details out to terminal consoles." },
      { title: "alert", desc: "Blocking execution threads to show simple notifications banners." },
      { title: "prompt", desc: "Capturing simple direct string values from user inputs." },
      { title: "confirm", desc: "Receiving boolean responses through OK/Cancel choices." }
    ]
  },
  { 
    id: "07", 
    title: "Conditions & Logical Paths", 
    icon: GitFork,
    overview: "Direct execution logic using structural evaluation paths.",
    learnings: [
      { title: "if / else / else if", desc: "Branching code flows based on conditional evaluations." },
      { title: "Nested conditions", desc: "Evaluating deep dependent layers of internal logic checks." },
      { title: "switch statement", desc: "Mapping explicit value matching across cleaner target cases." }
    ]
  },
  { 
    id: "08", 
    title: "Loops & Iterations", 
    icon: Repeat,
    overview: "Automate repetitive tasks using standard and specialized loop structures.",
    learnings: [
      { title: "for & while loops", desc: "Standard index increments and condition-driven loop blocks." },
      { title: "do while", desc: "Guaranteeing at least one execution pass before testing criteria." },
      { title: "for...in & for...of", desc: "Looping through object keys vs tracking array values." },
      { title: "Nested loops", desc: "Running complex multidimensional coordinate grid calculations." }
    ]
  },
  { 
    id: "9", 
    title: "Control Keywords", 
    icon: CornerDownLeft,
    overview: "Manipulate loops and functional return targets instantly.",
    learnings: [
      { title: "break keyword", desc: "Terminating loops immediately and breaking past scope barriers." },
      { title: "continue keyword", desc: "Skipping the remaining lines of the current iteration loop." },
      { title: "return keyword", desc: "Halting function execution and passing outputs back to callers." }
    ]
  },
  { 
    id: "10", 
    title: "Functions Foundations", 
    icon: Code2,
    overview: "Master baseline declarations, syntax setups, and functional patterns.",
    learnings: [
      { title: "Function declaration", desc: "Hoisted statements mapped with names and parameters blocks." },
      { title: "Function expression", desc: "Storing anonymous or named functions inside variables." },
      { title: "Arrow functions", desc: "Compact syntax pipelines maintaining lexical 'this' bounds." },
      { title: "Anonymous & Callback", desc: "Inline functions injected directly as references for other tasks." }
    ]
  },
  { 
    id: "11", 
    title: "Advanced Functions Design", 
    icon: Cpu,
    overview: "Transition into professional-grade declarative patterns and closures.",
    learnings: [
      { title: "Higher-order functions", desc: "Accepting functions as arguments or returning them as tools." },
      { title: "Pure functions & IIFE", desc: "Writing side-effect-free code and running self-invoking blocks." },
      { title: "Recursion", desc: "Solving complex tasks through stacked self-referencing operations." },
      { title: "Closures & Lexical scope", desc: "Retaining access to outer parent scopes from inner runtime spaces." }
    ]
  },
  { 
    id: "12", 
    title: "Execution Context Mechanics", 
    icon: Layers,
    overview: "Study how compiler stacks read and process active JavaScript tasks.",
    learnings: [
      { title: "Call stack", desc: "Tracking current operational coordinates using Last-In-First-Out chains." },
      { title: "Memory creation phase", desc: "Allocating storage spaces for keys and values ahead of execution." },
      { title: "Execution phase", desc: "Running active logic line-by-line using active state data." },
      { title: "Scope chain", desc: "Resolving nested lookups down structural environment variables." }
    ]
  },
  { 
    id: "13", 
    title: "Arrays Basics", 
    icon: List,
    overview: "Create, index, and modify sequential memory collections efficiently.",
    learnings: [
      { title: "Create arrays", desc: "Initializing collections via literal brackets or Array constructors." },
      { title: "Access elements", desc: "Retrieving specific indexes based on zero-indexed offsets." },
      { title: "Modify elements", desc: "Updating indexed array data while tracking target item values." }
    ]
  },
  { 
    id: "14", 
    title: "Array Mutators & Slicing API", 
    icon: Scissors,
    overview: "Master standard boundary expansions, contractions, and segment splitting.",
    learnings: [
      { title: "push & pop", desc: "Appending and extracting elements directly at the tail of array stacks." },
      { title: "shift & unshift", desc: "Adding and deleting items from the start indices of array models." },
      { title: "slice & splice", desc: "Extracting sections immutably vs applying mid-array mutations." },
      { title: "concat", desc: "Merging distinct array boundaries together into unified outputs." }
    ]
  },
  { 
    id: "15", 
    title: "Advanced Array Processors", 
    icon: Filter,
    overview: "Orchestrate high-performance functional queries and array transformations.",
    learnings: [
      { title: "map, filter & reduce", desc: "Transforming datasets, discarding unwanted lines, and computing aggregates." },
      { title: "find & findIndex", desc: "Locating matching contents or indices based on conditional callbacks." },
      { title: "some & every", desc: "Checking whether partial components or full items match evaluation criteria." },
      { title: "sort, flat & flatMap", desc: "Reordering data trees and collapsing complex multi-level array nesting." }
    ]
  },
  { 
    id: "16", 
    title: "Iterators & Generators", 
    icon: Workflow,
    overview: "Design custom data traversals and manage lazy-evaluated streams.",
    learnings: [
      { title: "Iterators", desc: "Implementing custom next() protocols across data schemas." },
      { title: "Generators", desc: "Pausing and resuming execution sequences dynamically via yield parameters." }
    ]
  },
  { 
    id: "17", 
    title: "Objects Basics", 
    icon: Box,
    overview: "Construct, modify, and query data records structured as Key-Value schemas.",
    learnings: [
      { title: "Object literals", desc: "Instantiating structural collections with explicit key mappings." },
      { title: "Properties & Methods", desc: "Defining static tracking values and operational functional attributes." },
      { title: "Dynamic keys", desc: "Evaluating object target locations dynamically using square bracket formats." }
    ]
  },
  { 
    id: "18", 
    title: "Object Transformation & Security", 
    icon: Lock,
    overview: "Extract data structures and freeze object mutability settings.",
    learnings: [
      { title: "Object.keys & values", desc: "Extracting complete lists of identifiers or values from active targets." },
      { title: "Object.entries & assign", desc: "Transforming records into tuple arrays and cloning configuration maps." },
      { title: "freeze & seal APIs", desc: "Locking property definitions completely vs restricting key creation schemas." }
    ]
  },
  { 
    id: "19", 
    title: "Destructuring Syntaxes", 
    icon: GitMerge,
    overview: "Unpack variables smoothly from complex structural collections.",
    learnings: [
      { title: "Array destructuring", desc: "Assigning individual positional index points straight to specific keys." },
      { title: "Object destructuring", desc: "Extracting key variables directly matching named properties." }
    ]
  },
  { 
    id: "20", 
    title: "Spread & Rest Operators", 
    icon: MoreHorizontal,
    overview: "Unpack elements and capture multi-argument parameters cleanly.",
    learnings: [
      { title: "Spread syntax", desc: "Shallow cloning objects and expanding array tokens out inline." },
      { title: "Rest parameters", desc: "Condensing indefinite numbers of dynamic inputs down into single arrays." }
    ]
  },
  { 
    id: "21", 
    title: "JSON Operations", 
    icon: FileJson,
    overview: "Serialize internal objects and parse external network string data.",
    learnings: [
      { title: "JSON.parse", desc: "Converting external incoming JSON strings back into live native records." },
      { title: "JSON.stringify", desc: "Compacting system tracking states into transportable string structures." }
    ]
  },
  { 
    id: "22", 
    title: "DOM Tree Architecture", 
    icon: Network,
    overview: "Explore how the browser interprets document nodes and interfaces.",
    learnings: [
      { title: "What is DOM", desc: "Analyzing the Document Object Model programming interface structure." },
      { title: "DOM Tree Model", desc: "Tracking relational hierarchies across Parent, Child, and Sibling structures." },
      { title: "Window vs Document", desc: "Differentiating the global browser tab canvas from active page content frames." }
    ]
  },
  { 
    id: "23", 
    title: "DOM Query & Manipulation", 
    icon: MousePointerClick,
    overview: "Locate elements and update document structures at runtime.",
    learnings: [
      { title: "Selecting Nodes", desc: "Querying targets using modern querySelector and querySelectorAll API methods." },
      { title: "Modifying Content", desc: "Updating UI views using textContent, innerText, and innerHTML properties." },
      { title: "Attributes & Style updates", desc: "Mutating element classes via classList and applying direct inline CSS adjustments." }
    ]
  },
  { 
    id: "24", 
    title: "Browser Event Mechanics", 
    icon: Zap,
    overview: "Bind interactors to capture precise desktop and mouse events.",
    learnings: [
      { title: "Event Listeners", desc: "Attaching structural action observers via modern addEventListener hooks." },
      { title: "Bubbling vs Capturing", desc: "Tracking propagation routes down capture nodes vs up to global frames." },
      { title: "Event Object", desc: "Extracting real-time telemetry like mouse coordinates and key triggers." }
    ]
  },
  { 
    id: "25", 
    title: "Advanced Event Delegation", 
    icon: ShieldAlert,
    overview: "Optimize application memory footprints by decoupling interaction handlers.",
    learnings: [
      { title: "Event Delegation", desc: "Attaching a single parent handler to govern hundreds of dynamic children inputs." },
      { title: "preventDefault", desc: "Canceling native browser defaults like form posts and link navs." },
      { title: "stopPropagation", desc: "Halting active event propagation runs across parent bubble nodes." }
    ]
  },
  { 
    id: "26", 
    title: "Web Storage Mechanisms", 
    icon: HardDrive,
    overview: "Persist operational state variables locally within client environments.",
    learnings: [
      { title: "LocalStorage API", desc: "Storing persistent string records containing zero expiration configurations." },
      { title: "SessionStorage API", desc: "Managing distinct operational states tied strictly to isolated tab lifetimes." }
    ]
  },
  { 
    id: "27", 
    title: "Cookies & Client Storage Security", 
    icon: Cookie,
    overview: "Manage persistent server cookies and protect application endpoints.",
    learnings: [
      { title: "Cookie Management", desc: "Parsing document.cookie values and passing small state markers." },
      { title: "HttpOnly & Secure Flags", desc: "Securing keys from scripts access to neutralize cross-site scripting risks." }
    ]
  },
  { 
    id: "28", 
    title: "Timers & Execution Schedulers", 
    icon: Clock,
    overview: "Manage asynchronous delay timelines and task schedules inside loops.",
    learnings: [
      { title: "setTimeout", desc: "Scheduling non-blocking code executions once specified intervals elapse." },
      { title: "setInterval", desc: "Running infinite tracking operations repeatedly on locked time periods." },
      { title: "Clearing Timers", desc: "Canceling active intervals and timers using clearTimeout and clearInterval tools." }
    ]
  },
  { 
    id: "29", 
    title: "Async Concepts & The Event Loop", 
    icon: InfinityIcon,
    overview: "Deconstruct how single-threaded runtimes execute asynchronous tasks.",
    learnings: [
      { title: "Synchronous vs Asynchronous", desc: "Contrasting line-by-line blocked flows with unblocked background processing." },
      { title: "Callback Queue", desc: "Tracking execution entries for standard asynchronous macro-tasks." },
      { title: "Event Loop Runtime", desc: "Monitoring call stack states and fetching task references continuously." }
    ]
  },
  { 
    id: "30", 
    title: "Promises Ecosystem", 
    icon: CheckSquare,
    overview: "Govern clean async operations using object state resolutions.",
    learnings: [
      { title: "Promise States", desc: "Tracking active flows across Pending, Fulfilled, and Rejected conditions." },
      { title: ".then & .catch", desc: "Chaining functional resolution data and catching structural errors." },
      { title: ".finally", desc: "Executing absolute cleanup routines regardless of total execution paths." }
    ]
  },
  { 
    id: "31", 
    title: "Async / Await Paradigms", 
    icon: Activity,
    overview: "Write asynchronous execution lines mimicking standard clean procedural formats.",
    learnings: [
      { title: "Async functions", desc: "Declaring clean wrappers that consistently deliver Promise outputs." },
      { title: "Await keyword", desc: "Pausing inline functional runs until target promises fully settle." },
      { title: "Error handling", desc: "Wrapping asynchronous runs inside robust structural try/catch enclosures." }
    ]
  },
  { 
    id: "32", 
    title: "Fetch API & Content Handlers", 
    icon: CloudDownload,
    overview: "Connect client runtimes out to external network endpoints seamlessly.",
    learnings: [
      { title: "GET requests", desc: "Fetching external data blocks and resolving parsing states." },
      { title: "POST requests", desc: "Submitting payload structures containing custom parameters or headers." },
      { title: "Headers & JSON Handling", desc: "Injecting authorization variables and running inline .json() operations." }
    ]
  },
  { 
    id: "33", 
    title: "APIs & HTTP Architecture", 
    icon: Server,
    overview: "Understand standard global API contracts and web response definitions.",
    learnings: [
      { title: "REST APIs", desc: "Consuming structural stateless endpoints designed around resource targets." },
      { title: "HTTP Methods", desc: "Mapping explicit REST goals via standard GET, POST, PUT, and DELETE actions." },
      { title: "Status Codes", desc: "Decoding status codes across success (2xx), redirects (3xx), client bugs (4xx), and server crashes (5xx)." }
    ]
  },
  { 
    id: "34", 
    title: "OOP in JavaScript", 
    icon: Blocks,
    overview: "Architect scalable code systems using classes and design methodologies.",
    learnings: [
      { title: "Classes & Constructors", desc: "Creating standard reusable object factories containing initialized properties." },
      { title: "The 'this' Keyword", desc: "Evaluating binding targets dynamically based on execution points." },
      { title: "Encapsulation & Inheritance", desc: "Restricting internal states via private modifiers and extending class layers via super()." },
      { title: "Polymorphism", desc: "Overriding inherited methods to process distinct custom computations." }
    ]
  },
  { 
    id: "35", 
    title: "Prototype System", 
    icon: Link2,
    overview: "Deconstruct Javascript's native system of object link chains.",
    learnings: [
      { title: "Prototype Chain", desc: "Tracking properties up through chained structural fallbacks." },
      { title: "__proto__ vs prototype", desc: "Differentiating functional blueprint definitions from individual active pointers." },
      { title: "Prototypal Inheritance", desc: "Sharing shared parent methods across children arrays without duplicate storage allocations." }
    ]
  },
  { 
    id: "36", 
    title: "Modules Integration", 
    icon: Package,
    overview: "Partition workspace scripts using professional import and export definitions.",
    learnings: [
      { title: "ES Modules (ESM)", desc: "Utilizing modern static import and export commands across applications." },
      { title: "CommonJS (CJS)", desc: "Managing classic runtime module actions through require() and module.exports." }
    ]
  },
  { 
    id: "37", 
    title: "Error Handling & Diagnostics", 
    icon: AlertTriangle,
    overview: "Protect production workloads against unexpected application failures.",
    learnings: [
      { title: "try / catch blocks", desc: "Isolating experimental logic inside safe, monitored runtime zones." },
      { title: "Custom Errors", desc: "Extending basic Error classes to dispatch application-specific debugging logs." }
    ]
  },
  { 
    id: "38", 
    title: "Regular Expressions", 
    icon: Search,
    overview: "Parse and validate text patterns using powerful token matching expressions.",
    learnings: [
      { title: "RegEx Patterns", desc: "Constructing validation structures to check formats like emails and phone numbers." },
      { title: "Flags", desc: "Modifying global searches via global (g), case-insensitive (i), and multiline (m) parameters." }
    ]
  },
  { 
    id: "39", 
    title: "Dates & Time Operations", 
    icon: Calendar,
    overview: "Instantiate, convert, and format real-world timestamps.",
    learnings: [
      { title: "Date Object", desc: "Tracking system ticks since Unix epochs and extracting component structures." },
      { title: "Time formatting", desc: "Parsing international time zones and building clean, user-facing output templates." }
    ]
  }
];

export default function LearningPathSection() {
  // State to manage which topic is currently selected
  const [activeTopicId, setActiveTopicId] = useState(nextJsTopics[0].id);

  // Find the full details of the active topic
  const activeTopic = nextJsTopics.find(topic => topic.id === activeTopicId);

  return (
    <section id='roadmap' aria-labelledby="roadmap-heading" className="w-full bg-[#060608] py-20 px-4 sm:px-6 lg:px-8 flex justify-center">
      {/* Main Container */}
      <div className="w-full max-w-6xl bg-[#121214] border border-white/[0.04] rounded-3xl p-6 sm:p-10 lg:p-14 flex flex-col lg:flex-row gap-12 lg:gap-16 backdrop-blur-md">
        
        {/* Left Column: Learning Path Info & Scrollable List */}
        <div className="flex-1 flex flex-col h-full lg:max-h-[600px]">
          <div>
            <span className="text-xs font-bold tracking-widest text-zinc-500 uppercase block mb-3">
              Learning Path
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4 tracking-tight">
              Master <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
                JavaScript
              </span>
            </h2>
            <p className="text-zinc-400 text-base sm:text-lg mb-8 max-w-md leading-relaxed">
              Build high-performance full-stack web apps using pure JavaScript.
            </p>
          </div>

          {/* Scrollable Steps List */}
          <nav aria-label="Learning path steps" className="flex-1 overflow-hidden relative mb-8">
            {/* Added custom scrollbar styling via tailwind arbitrary values */}
            <ul className="space-y-2.5 h-full overflow-y-auto pr-2 pb-4 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-zinc-800 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent">
              {nextJsTopics.map((step) => {
                const Icon = step.icon;
                const isActive = step.id === activeTopicId;
                
                return (
                  <li 
                    key={step.id}
                    onClick={() => setActiveTopicId(step.id)}
                    className={`flex items-center gap-4 px-4 py-3.5 rounded-xl font-medium text-sm sm:text-base transition-all duration-200 cursor-pointer ${
                      isActive 
                        ? "bg-yellow-500/10 border border-yellow-500/20 text-orange-300" 
                        : "text-zinc-400 hover:bg-white/[0.03] hover:text-zinc-200 border border-transparent"
                    }`}
                  >
                    <div className={`p-2 rounded-lg ${isActive ? 'bg-orange-500/20' : 'bg-white/[0.03]'}`}>
                      <Icon size={18} className={isActive ? "text-orange-400" : "text-zinc-500"} />
                    </div>
                    <span>{step.id}. {step.title}</span>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Right Column: Dynamic Overview Section */}
        <div className="flex-1 w-full flex flex-col justify-start lg:max-h-[600px]">
          
          {/* Active Topic Header Info */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-orange-400 font-black text-2xl">
                {activeTopic.id}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                {activeTopic.title}
              </h3>
            </div>
            <p className="text-zinc-400 leading-relaxed text-sm sm:text-base">
              {activeTopic.overview}
            </p>
          </div>

          <div className="text-xs font-bold tracking-widest text-zinc-500 uppercase block mb-4">
            What you will learn
          </div>
          
          {/* Detailed Subtopics (Reusing your card design) */}
          <div className="space-y-3 overflow-y-auto pr-2 pb-4 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-zinc-800 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent">
            {activeTopic.learnings.map((learning, idx) => (
              <div 
                key={idx}
                className="flex items-start gap-4 border border-white/[0.03] bg-[#18181b]/60 hover:bg-[#18181b]/90 hover:border-white/[0.08] shadow-sm rounded-2xl p-5 transition-all duration-300"
              >
                <div className="mt-0.5">
                  <CheckCircle2 size={20} className="text-yellow-500" />
                </div>
                
                <div className="flex-1">
                  <h4 className="font-bold text-base text-white mb-1">
                    {learning.title}
                  </h4>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {learning.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
        
      </div>
    </section>
  );
}