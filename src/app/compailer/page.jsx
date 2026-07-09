'use client';

import { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { EditorView } from '@codemirror/view';
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language';
import { tags } from '@lezer/highlight';

const DEFAULT_CODE = `// JavaScript Playground 🚀
const name = await prompt("Enter Your Name: ");
console.log("Welcome,", name + "!");

const age = await prompt("Enter Your age: ");
console.log("You are", age, "year old.");

// Array methods
const nums = [1, 2, 3, 4, 5];
const doubled = nums.map(n => n * 2);
console.log("Doubled:", doubled);

// Async
const wait = (ms) => new Promise(r => setTimeout(r, ms));
await wait(200);
console.log("After 200ms delay!");`;

/* ──────── VS Code Dark+ Syntax Highlighting ──────── */
const vsDarkHighlight = HighlightStyle.define([
  { tag: tags.keyword,             color: '#C586C0' },
  { tag: tags.controlKeyword,      color: '#C586C0' },
  { tag: tags.moduleKeyword,       color: '#C586C0' },
  { tag: tags.definitionKeyword,   color: '#C586C0' },
  { tag: tags.string,                        color: '#CE9178' },
  { tag: tags.special(tags.string),          color: '#D7BA7D' },
  { tag: tags.regexp,                        color: '#D16969' },
  { tag: tags.number,              color: '#B5CEA8' },
  { tag: tags.comment,             color: '#6A9955', fontStyle: 'italic' },
  { tag: tags.variableName,                        color: '#9CDCFE' },
  { tag: tags.function(tags.variableName),         color: '#DCDCAA' },
  { tag: tags.definition(tags.variableName),       color: '#9CDCFE' },
  { tag: tags.typeName,            color: '#4EC9B0' },
  { tag: tags.className,           color: '#4EC9B0' },
  { tag: tags.operator,            color: '#D4D4D4' },
  { tag: tags.punctuation,         color: '#D4D4D4' },
  { tag: tags.bool,                color: '#569CD6' },
  { tag: tags.null,                color: '#569CD6' },
  { tag: tags.propertyName,        color: '#9CDCFE' },
  { tag: tags.labelName,           color: '#C8C8C8' },
  { tag: tags.constant(tags.variableName), color: '#4FC1FF' },
  { tag: tags.tagName,             color: '#569CD6' },
  { tag: tags.attributeName,       color: '#9CDCFE' },
  { tag: tags.literal,             color: '#569CD6' },
  { tag: tags.special(tags.variableName), color: '#BD63C5' },
  { tag: tags.standard(tags.variableName), color: '#9CDCFE' },
]);

/* ──────── Pure Black Editor Theme ──────── */
const editorTheme = EditorView.theme(
  {
    '&': { backgroundColor: '#000000', height: '100%', fontSize: '14px' },
    '.cm-content': {
      fontFamily: '"JetBrains Mono","Fira Code","Cascadia Code","Consolas",monospace',
      caretColor: '#FFA500', padding: '16px 0', color: '#D4D4D4',
    },
    '.cm-gutters': { backgroundColor: '#000000', color: '#2A2A2A', border: 'none' },
    '.cm-activeLine': { backgroundColor: '#0A0A0A' },
    '.cm-activeLineGutter': { backgroundColor: '#0A0A0A', color: '#444444' },
    '.cm-line': { padding: '0 8px' },
    '&.cm-focused .cm-cursor': { borderLeftColor: '#FFA500', borderLeftWidth: '2px' },
    '&.cm-focused .cm-selectionBackground,.cm-selectionBackground,::selection': {
      backgroundColor: '#264F78 !important',
    },
    '.cm-matchingBracket': { backgroundColor: '#265C5C', color: '#FFFFFF', outline: '1px solid #3A7A7A' },
    '.cm-nonmatchingBracket': { color: '#555555' },
    '.cm-foldPlaceholder': { backgroundColor: '#0A0A0A', color: '#555555', border: '1px solid #1A1A1A' },
    '.cm-tooltip': {
      backgroundColor: '#1E1E1E', border: '1px solid #333333', color: '#D4D4D4',
      borderRadius: '6px', boxShadow: '0 8px 32px rgba(0,0,0,0.8)',
    },
    '.cm-tooltip-autocomplete > ul > li': { padding: '4px 10px' },
    '.cm-tooltip-autocomplete > ul > li[aria-selected]': { backgroundColor: '#094771', color: '#FFFFFF' },
    '.cm-panels': { backgroundColor: '#0D0D0D', borderColor: '#1A1A1A' },
    '.cm-panels input,.cm-panels button,.cm-panels label': {
      backgroundColor: '#141414', color: '#CCCCCC', border: '1px solid #333333', borderRadius: '3px',
    },
    '.cm-searchMatch': { backgroundColor: '#515C6A', outline: '1px solid #515C6A' },
    '.cm-searchMatch-selected': { backgroundColor: '#613214' },
    '.cm-scroller': { overflow: 'auto' },
  },
  { dark: true }
);

/* ══════════════════════════════════════════════════════════════════
   SECURE WEB WORKER — Interactive prompt() via message passing
   ══════════════════════════════════════════════════════════════════ */
function createExecutionWorker(code) {
  const workerSrc = `
(function() {
  /* ── Private postMessage (user can't access) ── */
  var _pm = self.postMessage.bind(self);
  self.postMessage = function() { throw new Error("Security: postMessage is blocked."); };
  self.close = function() { throw new Error("Security: close() is blocked."); };

  /* ── Block dangerous APIs ── */
  var _bl = ['fetch','XMLHttpRequest','importScripts','Worker','SharedWorker',
    'WebSocket','EventSource','BroadcastChannel','MessageChannel',
    'Headers','Request','Response','indexedDB','caches',
    'Notification','ServiceWorker','ServiceWorkerRegistration',
    'PaymentRequest','CredentialsContainer','PublicKeyCredential'];
  _bl.forEach(function(n) {
    try { self[n] = function() { throw new Error('Security: ' + n + ' is blocked.'); }; } catch(e) {}
  });
  self.eval = function() { throw new Error("Security: eval() is blocked."); };
  self.Function = function() { throw new Error("Security: Function() constructor is blocked."); };

  /* ── Interactive input bridge ── */
  var _resolveInput = null;
  self.addEventListener('message', function(e) {
    if (e.data && e.data.type === 'input-response' && _resolveInput) {
      var r = _resolveInput;
      _resolveInput = null;
      r(e.data.value);
    }
  });

  /* ── Console override ── */
  var _fmt = function(a) {
    if (a === null) return 'null';
    if (a === undefined) return 'undefined';
    if (typeof a === 'string') return a;
    if (typeof a === 'number' || typeof a === 'boolean' || typeof a === 'bigint') return String(a);
    if (typeof a === 'symbol') return a.toString();
    if (typeof a === 'function') return a.toString();
    if (a instanceof Error) return a.stack || a.message || String(a);
    if (typeof a === 'object') {
      try {
        var seen = new WeakSet();
        return JSON.stringify(a, function(k, v) {
          if (typeof v === 'object' && v !== null) {
            if (seen.has(v)) return '[Circular]';
            seen.add(v);
          }
          return v;
        }, 2);
      } catch(e) { return String(a); }
    }
    return String(a);
  };

  self.console = {
    log:    function() { var a = Array.prototype.slice.call(arguments); _pm({ type:'stdout', data: (a.length === 0 ? '\\n' : a.map(_fmt).join(' ') + '\\n') }); },
    error:  function() { var a = Array.prototype.slice.call(arguments); _pm({ type:'stderr', data: a.map(_fmt).join(' ') + '\\n' }); },
    warn:   function() { var a = Array.prototype.slice.call(arguments); _pm({ type:'stderr', data: '\\u26A0 ' + a.map(_fmt).join(' ') + '\\n' }); },
    info:   function() { var a = Array.prototype.slice.call(arguments); _pm({ type:'stdout', data: '\\u2139 ' + a.map(_fmt).join(' ') + '\\n' }); },
    debug:  function() { var a = Array.prototype.slice.call(arguments); _pm({ type:'stdout', data: a.map(_fmt).join(' ') + '\\n' }); },
    table:  function(d) { try { _pm({ type:'stdout', data: JSON.stringify(d, null, 2) + '\\n' }); } catch(e) { _pm({ type:'stdout', data: String(d) + '\\n' }); } },
    clear:  function()  { _pm({ type:'clear' }); },
    dir:    function(o) { try { _pm({ type:'stdout', data: JSON.stringify(o, null, 2) + '\\n' }); } catch(e) { _pm({ type:'stdout', data: String(o) + '\\n' }); } },
    time:   function()  {},
    timeEnd:function()  {},
    group:  function()  {},
    groupEnd: function(){},
    groupCollapsed: function(){},
    count:  function()  {},
    countReset: function(){},
    assert: function(c) { if (!c) { var a = Array.prototype.slice.call(arguments, 1); _pm({ type:'stderr', data: 'Assertion failed: ' + a.map(_fmt).join(' ') + '\\n' }); } },
  };

  /* ── prompt() → async, waits for main thread ── */
  self.prompt = function(msg) {
    return new Promise(function(resolve) {
      if (msg !== undefined && msg !== null && msg !== '') {
        _pm({ type: 'stdout', data: String(msg) });
      }
      _resolveInput = resolve;
      _pm({ type: 'input-request' });
    });
  };

  self.alert = function(msg) {
    _pm({ type: 'stdout', data: 'Alert: ' + String(msg) + '\\n' });
  };

  /* ── Execute user code inside async IIFE ── */
  try {
    var result = (async function() { ${code} })();
    if (result && typeof result.then === 'function') {
      result.then(function(r) {
        if (r !== undefined) _pm({ type: 'stdout', data: '\\u2192 ' + _fmt(r) + '\\n' });
        _pm({ type: 'done' });
      }).catch(function(e) {
        _pm({ type: 'stderr', data: (e && e.stack ? e.stack : (e && e.message ? e.message : String(e))) + '\\n' });
        _pm({ type: 'done' });
      });
    } else {
      if (result !== undefined) _pm({ type: 'stdout', data: '\\u2192 ' + _fmt(result) + '\\n' });
      _pm({ type: 'done' });
    }
  } catch(e) {
    _pm({ type: 'stderr', data: (e && e.stack ? e.stack : (e && e.message ? e.message : String(e))) + '\\n' });
    _pm({ type: 'done' });
  }
})();
`;
  const blob = new Blob([workerSrc], { type: 'application/javascript' });
  const url = URL.createObjectURL(blob);
  const worker = new Worker(url);
  URL.revokeObjectURL(url);
  return worker;
}

/* ══════════════════════════════════════════════════════════════════
   COMPONENT
   ══════════════════════════════════════════════════════════════════ */
export default function CompilerPage() {
  const [code, setCode] = useState(DEFAULT_CODE);
  const [stdout, setStdout] = useState('');
  const [stderr, setStderr] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [activeTab, setActiveTab] = useState('code');
  const [hasRun, setHasRun] = useState(false);
  const [execTime, setExecTime] = useState(null);

  /* interactive input */
  const [isWaitingForInput, setIsWaitingForInput] = useState(false);
  const [inputValue, setInputValue] = useState('');

  const outputEndRef = useRef(null);
  const inputRef = useRef(null);
  const runCodeRef = useRef(null);
  const stdoutRef = useRef('');
  const stderrRef = useRef('');
  const workerRef = useRef(null);
  const timeoutRef = useRef(null);
  const rafRef = useRef(null);

  /* ── batched output flush ── */
  const scheduleFlush = useCallback(() => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      setStdout(stdoutRef.current);
      setStderr(stderrRef.current);
      rafRef.current = null;
    });
  }, []);

  useEffect(() => () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (workerRef.current) workerRef.current.terminate();
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  }, []);

  useEffect(() => { outputEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [stdout, stderr, isWaitingForInput]);

  useEffect(() => {
    if (isWaitingForInput && inputRef.current) {
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [isWaitingForInput]);

  useEffect(() => {
    const h = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        if (!isRunning) runCodeRef.current?.();
      }
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [isRunning]);

  /* ── terminate worker cleanly ── */
  const terminateWorker = useCallback(() => {
    if (workerRef.current) { workerRef.current.terminate(); workerRef.current = null; }
    if (timeoutRef.current) { clearTimeout(timeoutRef.current); timeoutRef.current = null; }
    setIsWaitingForInput(false);
    setInputValue('');
  }, []);

  /* ── final flush after execution ends ── */
  const finalFlush = useCallback((t0) => {
    if (rafRef.current) { cancelAnimationFrame(rafRef.current); rafRef.current = null; }
    setStdout(stdoutRef.current);
    setStderr(stderrRef.current);
    setExecTime(((performance.now() - t0) / 1000).toFixed(3));
    setIsRunning(false);
    setIsWaitingForInput(false);
  }, []);

  /* ── submit interactive input ── */
  const submitInput = useCallback(() => {
    const val = inputValue;
    if (workerRef.current && isWaitingForInput) {
      setIsWaitingForInput(false);
      setInputValue('');
      stdoutRef.current += val + '\n';
      scheduleFlush();
      workerRef.current.postMessage({ type: 'input-response', value: val });
    }
  }, [inputValue, isWaitingForInput, scheduleFlush]);

  /* ── RUN CODE ── */
  const runCode = useCallback(() => {
    if (isRunning) return;
    terminateWorker();
    setIsRunning(true);
    setHasRun(true);
    setExecTime(null);
    setIsWaitingForInput(false);
    setInputValue('');
    stdoutRef.current = '';
    stderrRef.current = '';
    setStdout('');
    setStderr('');

    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      setActiveTab('output');
    }

    const t0 = performance.now();
    const worker = createExecutionWorker(code);
    workerRef.current = worker;

    worker.onmessage = (e) => {
      const { type, data } = e.data;
      if (type === 'stdout') { stdoutRef.current += data; scheduleFlush(); }
      else if (type === 'stderr') { stderrRef.current += data; scheduleFlush(); }
      else if (type === 'clear') { stdoutRef.current = ''; stderrRef.current = ''; scheduleFlush(); }
      else if (type === 'input-request') {
        setIsWaitingForInput(true);
        if (typeof window !== 'undefined' && window.innerWidth < 768) {
          setActiveTab('output');
        }
      }
      else if (type === 'done') { terminateWorker(); finalFlush(t0); }
    };

    worker.onerror = (e) => {
      stderrRef.current += (e.message || 'Unknown worker error') + '\n';
      terminateWorker();
      finalFlush(t0);
    };

    timeoutRef.current = setTimeout(() => {
      stderrRef.current += '\u23F1 Timeout: 10 Failed, Try Again (infinite loop?).\n';
      terminateWorker();
      finalFlush(t0);
    }, 10000);
  }, [isRunning, code, scheduleFlush, terminateWorker, finalFlush]);

  runCodeRef.current = runCode;

  /* ── clear / reset ── */
  const handleClear = () => {
    if (rafRef.current) { cancelAnimationFrame(rafRef.current); rafRef.current = null; }
    stdoutRef.current = '';
    stderrRef.current = '';
    setStdout('');
    setStderr('');
    setExecTime(null);
  };

  const handleReset = () => {
    terminateWorker();
    if (rafRef.current) { cancelAnimationFrame(rafRef.current); rafRef.current = null; }
    stdoutRef.current = '';
    stderrRef.current = '';
    setCode(DEFAULT_CODE);
    setStdout('');
    setStderr('');
    setHasRun(false);
    setExecTime(null);
    setIsRunning(false);
    setIsWaitingForInput(false);
    setInputValue('');
  };

  const lineCount = code.split('\n').length;

  const editorExtensions = useMemo(
    () => [javascript({ jsx: true, typescript: false }), syntaxHighlighting(vsDarkHighlight)],
    []
  );
  const editorBasicSetup = useMemo(
    () => ({
      lineNumbers: true, foldGutter: true, highlightActiveLine: true,
      autocompletion: true, bracketMatching: true, closeBrackets: true, indentOnInput: true,
    }),
    []
  );

  return (
    <div className="flex flex-col h-screen h-[100dvh] bg-black text-white overflow-hidden select-none">
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shimmer{0%{transform:translateX(-100%)}100%{transform:translateX(200%)}}
        @keyframes pulse-dot{0%,100%{opacity:.25}50%{opacity:1}}
        @keyframes spin-slow{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes fade-in{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}
        @keyframes blink-caret{0%,100%{border-right-color:transparent}50%{border-right-color:#FFA500}}
        @keyframes border-glow{0%,100%{border-color:rgba(255,140,0,0.15)}50%{border-color:rgba(255,140,0,0.4)}}
        .run-btn:hover{box-shadow:0 0 24px rgba(255,140,0,0.35),0 0 48px rgba(255,140,0,0.12)}
        .output-running{animation:border-glow 2s ease-in-out infinite}
      `}} />

      {/* ═══════ HEADER ═══════ */}
      <header className="flex items-center justify-between h-12 md:h-11 px-3 md:px-4 bg-[#080808] border-b border-white/[0.05] shrink-0">
        <div className="flex items-center gap-2 md:gap-3">
          <div className="flex items-center gap-2">
            <div className="relative w-2.5 h-2.5">
              <div className="absolute inset-0 rounded-full bg-[#FFA500]/40 blur-[4px]" />
              <div className="relative w-2.5 h-2.5 rounded-full bg-[#FFA500]" />
            </div>
            <span className="text-[12px] md:text-[13px] font-bold tracking-[0.18em] uppercase text-white/90">
              PyXode
            </span>
          </div>
          <div className="hidden sm:block w-px h-3.5 bg-white/[0.07]" />
          <span className="hidden sm:block text-[11px] text-white/30 font-light tracking-wide">
            JavaScript Playground
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button onClick={handleClear}
            className="px-2 md:px-3 py-1 cursor-pointer rounded-[5px] text-[11px] font-medium border border-white/[0.05] text-white/25 hover:text-white/50 hover:border-white/[0.12] transition-all duration-200">
            Clear
          </button>
          <button onClick={handleReset}
            className="px-2 md:px-3 py-1 cursor-pointer rounded-[5px] text-[11px] font-medium border border-white/[0.05] text-white/25 hover:text-white/50 hover:border-white/[0.12] transition-all duration-200">
            Reset
          </button>
          <div className="w-px h-4 bg-white/[0.07] mx-0.5 md:mx-1" />
          <button onClick={runCode} disabled={isRunning}
            className={`run-btn relative px-4 md:px-5 py-1.5 md:py-1 rounded-[5px] text-[11px] font-bold tracking-[0.12em] uppercase transition-all duration-300 overflow-hidden ${
              isRunning
                ? 'bg-[#FFA500]/[0.06] text-[#FFA500]/25 cursor-wait'
                : 'bg-[#FFA500] text-black cursor-pointer hover:bg-[#e69200] active:scale-[0.96]'
            }`}>
            {isRunning && (
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FFD700]/15 to-transparent"
                style={{ animation: 'shimmer 1.5s infinite' }} />
            )}
            <span className="relative flex items-center gap-1.5">
              {isRunning ? (
                <><svg className="w-3 h-3 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="30 70" strokeLinecap="round"/>
                  </svg>Running</>
              ) : (
                <><svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>Run</>
              )}
            </span>
          </button>
        </div>
      </header>

      {/* ═══════ WORKSPACE ═══════ */}
      <main className="flex flex-col md:flex-row flex-1 min-h-0">

        {/* ── LEFT: EDITOR ── */}
        <section className={`${activeTab === 'code' ? 'flex' : 'hidden'} md:flex flex-col w-full md:w-1/2 min-h-0 md:border-r border-white/[0.05]`}>
          <div className="flex items-center h-9 bg-[#040404] border-b border-white/[0.05] shrink-0 px-2">
            <div className="flex items-center gap-1.5 px-3 h-full bg-black border border-white/[0.05] border-b-black text-[11px] text-white/55 -mb-px rounded-t-[3px]">
              <svg className="w-3 h-3 text-[#FFA500]/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>
              </svg>
              main.js
            </div>
            <span className="ml-2 text-[10px] text-white/30">JavaScript</span>
          </div>
          <div className="flex-1 min-h-0 overflow-hidden">
            <CodeMirror value={code} height="100%" theme={editorTheme}
              extensions={editorExtensions} onChange={setCode} basicSetup={editorBasicSetup} />
          </div>
        </section>

        {/* ── RIGHT: OUTPUT ── */}
        <section className={`${activeTab === 'output' ? 'flex' : 'hidden'} md:flex flex-col w-full md:w-1/2 bg-[#010101] ${isRunning ? 'output-running' : ''}`}>
          <div className="flex items-center justify-between h-9 bg-[#040404] border-b border-white/[0.05] shrink-0 px-2">
            <div className="flex items-center gap-1.5 px-3 h-full bg-[#010101] border border-white/[0.05] border-b-[#010101] text-[11px] text-white/40 -mb-px rounded-t-[3px]">
              <svg className="w-3 h-3 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
              </svg>
              Output
            </div>
            <div className="flex items-center gap-3 text-[10px] mr-2">
              {isWaitingForInput && (
                <span className="flex items-center gap-1.5 text-emerald-400/60">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/70" style={{ animation: 'pulse-dot 1.2s ease-in-out infinite' }} />
                  waiting for input
                </span>
              )}
              {isRunning && !isWaitingForInput && (
                <span className="flex items-center gap-1.5 text-[#FFA500]/50">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFA500]" style={{ animation: 'pulse-dot 1s ease-in-out infinite' }} />
                  executing
                </span>
              )}
              {!isRunning && hasRun && execTime && (
                <span className="text-[#FFA500]/[0.25]">{execTime}s</span>
              )}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {/* empty state */}
            {!stdout && !stderr && !isRunning && !isWaitingForInput && !hasRun && (
              <div className="flex flex-col items-center justify-center h-full p-4 text-center">
                <div className="w-16 h-16 rounded-2xl border border-[#FFA500]/20 flex items-center justify-center mb-5 bg-[#FFA500]/[0.02]">
                  <svg className="w-7 h-7 text-[#FFA500]/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
                <p className="text-[12px] text-white/25 mb-2">Output will show here!</p>
                <div className="hidden md:flex items-center justify-center gap-1.5 text-[10px] text-white/40 mt-3">
                  <kbd className="px-1.5 py-0.5 bg-white/[0.03] rounded-[3px] text-[9px] border border-white/[0.05] font-mono">Ctrl</kbd>
                  <span>+</span>
                  <kbd className="px-1.5 py-0.5 bg-white/[0.03] rounded-[3px] text-[9px] border border-white/[0.05] font-mono">Enter</kbd>
                </div>
              </div>
            )}

            {isRunning && !stdout && !stderr && !isWaitingForInput && (
              <div className="flex items-center justify-center h-full">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-5 h-5 border-[1.5px] border-[#FFA500]/20 border-t-[#FFA500] rounded-full"
                    style={{ animation: 'spin-slow 0.7s linear infinite' }} />
                  <span className="text-[11px] text-[#FFA500]/20">Code chal raha hai...</span>
                </div>
              </div>
            )}

            {stdout && (
              <pre className="p-4 m-0 text-[13px] font-mono leading-[1.85] text-[#CCCCCC] whitespace-pre-wrap break-words"
                style={{ animation: 'fade-in 0.15s ease-out' }}>
                {stdout}
              </pre>
            )}

            {/* interactive input — inline terminal style */}
            {isWaitingForInput && (
              <div className="px-4 pb-1" style={{ animation: 'fade-in 0.1s ease-out' }}>
                <div className="flex items-center">
                  <span className="text-[13px] font-mono leading-[1.85] text-emerald-400/50 select-none mr-0.5">&#9658;</span>
                  <input
                    ref={inputRef}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); submitInput(); } }}
                    placeholder="type here & press Enter"
                    className="flex-1 bg-transparent text-[13px] font-mono leading-[1.85] text-white/80 outline-none placeholder:text-white/[0.15] caret-[#FFA500]"
                    autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false}
                  />
                  <span className="inline-block w-[7px] h-[16px] bg-[#FFA500] ml-px"
                    style={{ animation: 'blink-caret 1s step-end infinite' }} />
                </div>
              </div>
            )}

            {stderr && (
              <div className="border-t border-red-500/[0.08]" style={{ animation: 'fade-in 0.15s ease-out' }}>
                <div className="flex items-center h-7 px-4 bg-red-500/[0.03] border-b border-red-500/[0.05]">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-red-400/40 font-medium">Error</span>
                </div>
                <pre className="p-4 m-0 text-[12px] font-mono leading-[1.7] text-red-300/40 whitespace-pre-wrap break-words">
                  {stderr}
                </pre>
              </div>
            )}

            {!isRunning && !isWaitingForInput && hasRun && (stdout || stderr) && (
              <div className="flex items-center gap-2 px-4 py-2.5 border-t border-white/[0.04]" style={{ animation: 'fade-in 0.2s ease-out' }}>
                <span className="w-1.5 h-1.5 rounded-full bg-[#FFA500]/30" />
                <span className="text-[10px] text-white/[0.18]">
                  Program finished{execTime ? ` — ${execTime}s` : ''}
                </span>
              </div>
            )}

            <div ref={outputEndRef} />
          </div>
        </section>
      </main>

      {/* ═══════ FOOTER (desktop) ═══════ */}
      <footer className="hidden md:flex items-center justify-between h-6 px-4 bg-[#080808] border-t border-white/[0.05] shrink-0">
        <div className="flex items-center gap-3 text-[10px] text-white/[0.3]">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFA500]/30" />
            JavaScript
          </span>
          <span className="text-white/[0.05]">·</span>
          <span>{lineCount} lines</span>
          <span className="text-white/[0.05]">·</span>
          <span>{code.length} chars</span>
          {execTime && !isRunning && (
            <><span className="text-white/[0.05]">·</span><span>{execTime}s</span></>
          )}
        </div>
        <div className="flex items-center gap-1 text-[10px] text-white/[0.3]">
          <kbd className="px-1 py-px bg-white/[0.03] rounded-[2px] text-[9px] border border-white/[0.05] font-mono">Ctrl</kbd>
          <span className="text-white/[0.4]">+</span>
          <kbd className="px-1 py-px bg-white/[0.03] rounded-[2px] text-[9px] border border-white/[0.05] font-mono">Enter</kbd>
          <span className="ml-0.5 text-white/[0.4]">run</span>
        </div>
      </footer>

      {/* ═══════ MOBILE TAB NAV ═══════ */}
      <nav className="flex md:hidden items-center justify-around h-14 bg-[#060606] border-t border-white/[0.05] shrink-0"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
        <button onClick={() => setActiveTab('code')}
          className={`flex-1 flex flex-col items-center justify-center gap-1 h-full transition-colors ${activeTab === 'code' ? 'text-white bg-white/[0.04]' : 'text-white/30'}`}>
          <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>
          </svg>
          <span className="text-[10px] font-medium">Code</span>
        </button>
        <button onClick={() => setActiveTab('output')}
          className={`flex-1 flex flex-col items-center justify-center gap-1 h-full transition-colors relative ${activeTab === 'output' ? 'text-white bg-white/[0.04]' : 'text-white/30'}`}>
          <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
          </svg>
          <span className="text-[10px] font-medium">Output</span>
          {isWaitingForInput && activeTab !== 'output' && (
            <span className="absolute top-2.5 right-[28%] w-2 h-2 rounded-full bg-emerald-400/80" style={{ animation: 'pulse-dot 1.2s ease-in-out infinite' }} />
          )}
          {hasRun && !isWaitingForInput && activeTab !== 'output' && (
            <span className="absolute top-2.5 right-[28%] w-1.5 h-1.5 rounded-full bg-[#FFA500]/50" />
          )}
        </button>
      </nav>
    </div>
  );
}