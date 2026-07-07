'use client';

import { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { EditorView } from '@codemirror/view';
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language';
import { tags } from '@lezer/highlight';

const DEFAULT_CODE = `// JavaScript Playground 🚀
const greet = (name = "World") => {
  console.log(\`Hello, \${name}!\`);
};

greet();
greet("JavaScript");

// Array methods
const nums = [1, 2, 3, 4, 5];
const doubled = nums.map(n => n * 2);
console.log("Doubled:", doubled);

// Destructuring
const user = { name: "Dev", age: 25, role: "Engineer" };
const { name, ...rest } = user;
console.log(name, rest);

// Async
const wait = (ms) => new Promise(r => setTimeout(r, ms));
await wait(200);
console.log("After 200ms delay!");`;

const DEFAULT_STDIN = ``;

/* ──────── VS Code Dark+ Syntax Highlighting ──────── */
const vsDarkHighlight = HighlightStyle.define([
  // Keywords — pink/purple (VS Code iconic)
  { tag: tags.keyword,             color: '#C586C0' },
  { tag: tags.controlKeyword,      color: '#C586C0' },
  { tag: tags.moduleKeyword,       color: '#C586C0' },
  { tag: tags.definitionKeyword,   color: '#C586C0' },

  // Strings — warm salmon/orange
  { tag: tags.string,                        color: '#CE9178' },
  { tag: tags.special(tags.string),          color: '#D7BA7D' },
  { tag: tags.regexp,                        color: '#D16969' },

  // Numbers — light green
  { tag: tags.number,              color: '#B5CEA8' },

  // Comments — green
  { tag: tags.comment,             color: '#6A9955', fontStyle: 'italic' },

  // Variables — light blue
  { tag: tags.variableName,                        color: '#9CDCFE' },
  { tag: tags.function(tags.variableName),         color: '#DCDCAA' },
  { tag: tags.definition(tags.variableName),       color: '#9CDCFE' },

  // Types / Classes — teal
  { tag: tags.typeName,            color: '#4EC9B0' },
  { tag: tags.className,           color: '#4EC9B0' },

  // Operators — white
  { tag: tags.operator,            color: '#D4D4D4' },
  { tag: tags.punctuation,         color: '#D4D4D4' },

  // Booleans / Null — blue
  { tag: tags.bool,                color: '#569CD6' },
  { tag: tags.null,                color: '#569CD6' },

  // Properties — light blue
  { tag: tags.propertyName,        color: '#9CDCFE' },
  { tag: tags.labelName,           color: '#C8C8C8' },

  // Constants — bright blue
  { tag: tags.constant(tags.variableName), color: '#4FC1FF' },

  // Tags / Attributes (JSX)
  { tag: tags.tagName,             color: '#569CD6' },
  { tag: tags.attributeName,       color: '#9CDCFE' },

  // Literals
  { tag: tags.literal,             color: '#569CD6' },

  // Special
  { tag: tags.special(tags.variableName), color: '#BD63C5' },
  { tag: tags.standard(tags.variableName), color: '#9CDCFE' },
]);

/* ──────── Pure Black Editor Theme ──────── */
const editorTheme = EditorView.theme(
  {
    '&': { backgroundColor: '#000000', height: '100%', fontSize: '14px' },
    '.cm-content': {
      fontFamily: '"JetBrains Mono", "Fira Code", "Cascadia Code", "Consolas", monospace',
      caretColor: '#FFA500',
      padding: '16px 0',
      color: '#D4D4D4',
    },
    '.cm-gutters': { backgroundColor: '#000000', color: '#2A2A2A', border: 'none' },
    '.cm-activeLine': { backgroundColor: '#0A0A0A' },
    '.cm-activeLineGutter': { backgroundColor: '#0A0A0A', color: '#444444' },
    '.cm-line': { padding: '0 8px' },
    '&.cm-focused .cm-cursor': { borderLeftColor: '#FFA500', borderLeftWidth: '2px' },
    '&.cm-focused .cm-selectionBackground, .cm-selectionBackground, ::selection': {
      backgroundColor: '#264F78 !important',
    },
    '.cm-matchingBracket': {
      backgroundColor: '#265C5C',
      color: '#FFFFFF',
      outline: '1px solid #3A7A7A',
    },
    '.cm-nonmatchingBracket': { color: '#555555' },
    '.cm-foldPlaceholder': {
      backgroundColor: '#0A0A0A',
      color: '#555555',
      border: '1px solid #1A1A1A',
    },
    '.cm-tooltip': {
      backgroundColor: '#1E1E1E',
      border: '1px solid #333333',
      color: '#D4D4D4',
      borderRadius: '6px',
      boxShadow: '0 8px 32px rgba(0,0,0,0.8)',
    },
    '.cm-tooltip-autocomplete > ul > li': { padding: '4px 10px' },
    '.cm-tooltip-autocomplete > ul > li[aria-selected]': {
      backgroundColor: '#094771',
      color: '#FFFFFF',
    },
    '.cm-panels': { backgroundColor: '#0D0D0D', borderColor: '#1A1A1A' },
    '.cm-panels input, .cm-panels button, .cm-panels label': {
      backgroundColor: '#141414',
      color: '#CCCCCC',
      border: '1px solid #333333',
      borderRadius: '3px',
    },
    '.cm-searchMatch': { backgroundColor: '#515C6A', outline: '1px solid #515C6A' },
    '.cm-searchMatch-selected': { backgroundColor: '#613214' },
    '.cm-scroller': { overflow: 'auto' },
  },
  { dark: true }
);

/* ──────── Web Worker for JS Execution ──────── */
function createExecutionWorker(code, stdinLines) {
  const workerSrc = `
    let lineIdx = 0;
    const lines = ${JSON.stringify(stdinLines)};

    const formatArg = (a) => {
      if (a === null) return 'null';
      if (a === undefined) return 'undefined';
      if (typeof a === 'string') return a;
      if (typeof a === 'number' || typeof a === 'boolean' || typeof a === 'bigint') return String(a);
      if (typeof a === 'symbol') return a.toString();
      if (typeof a === 'function') return a.toString();
      if (a instanceof Error) return a.stack || a.message || String(a);
      if (typeof a === 'object') {
        try {
          const seen = new WeakSet();
          return JSON.stringify(a, (k, v) => {
            if (typeof v === 'object' && v !== null) {
              if (seen.has(v)) return '[Circular]';
              seen.add(v);
            }
            return v;
          }, 2);
        } catch { return String(a); }
      }
      return String(a);
    };

    self.console = {
      log:       (...a) => self.postMessage({ type: 'stdout', data: a.length === 0 ? '\\n' : a.map(formatArg).join(' ') + '\\n' }),
      error:     (...a) => self.postMessage({ type: 'stderr', data: a.map(formatArg).join(' ') + '\\n' }),
      warn:      (...a) => self.postMessage({ type: 'stderr', data: '\\u26A0 ' + a.map(formatArg).join(' ') + '\\n' }),
      info:      (...a) => self.postMessage({ type: 'stdout', data: '\\u2139 ' + a.map(formatArg).join(' ') + '\\n' }),
      debug:     (...a) => self.postMessage({ type: 'stdout', data: a.map(formatArg).join(' ') + '\\n' }),
      table:     (d)  => { try { self.postMessage({ type: 'stdout', data: JSON.stringify(d, null, 2) + '\\n' }); } catch { self.postMessage({ type: 'stdout', data: String(d) + '\\n' }); } },
      clear:     ()   => self.postMessage({ type: 'clear' }),
      dir:       (o)  => { try { self.postMessage({ type: 'stdout', data: JSON.stringify(o, null, 2) + '\\n' }); } catch { self.postMessage({ type: 'stdout', data: String(o) + '\\n' }); } },
      time:      ()   => {},
      timeEnd:   ()   => {},
      group:     ()   => {},
      groupEnd:  ()   => {},
      groupCollapsed: () => {},
      count:     ()   => {},
      countReset:()   => {},
      assert:    (c,...a) => { if (!c) self.postMessage({ type: 'stderr', data: 'Assertion failed: ' + a.map(formatArg).join(' ') + '\\n' }); },
    };

    self.prompt = (msg) => {
      if (msg) self.postMessage({ type: 'stdout', data: String(msg) });
      if (lineIdx < lines.length) return lines[lineIdx++];
      throw new Error('EOFError: prompt() ko value nahi mili.');
    };

    self.alert = (msg) => self.postMessage({ type: 'stdout', data: 'Alert: ' + String(msg) + '\\n' });

    try {
      const result = (async () => { ${code} })();
      if (result && typeof result.then === 'function') {
        result.then(r => {
          if (r !== undefined) self.postMessage({ type: 'stdout', data: '\\u2192 ' + formatArg(r) + '\\n' });
          self.postMessage({ type: 'done' });
        }).catch(e => {
          self.postMessage({ type: 'stderr', data: (e.stack || e.message || String(e)) + '\\n' });
          self.postMessage({ type: 'done' });
        });
      } else {
        if (result !== undefined) self.postMessage({ type: 'stdout', data: '\\u2192 ' + formatArg(result) + '\\n' });
        self.postMessage({ type: 'done' });
      }
    } catch(e) {
      self.postMessage({ type: 'stderr', data: (e.stack || e.message || String(e)) + '\\n' });
      self.postMessage({ type: 'done' });
    }
  `;

  const blob = new Blob([workerSrc], { type: 'application/javascript' });
  const url = URL.createObjectURL(blob);
  const worker = new Worker(url);
  URL.revokeObjectURL(url);
  return worker;
}

/* ══════════════════════════════════════════════════════════════════ */
export default function CompilerPage() {
  const [code, setCode] = useState(DEFAULT_CODE);
  const [stdin, setStdin] = useState(DEFAULT_STDIN);
  const [stdout, setStdout] = useState('');
  const [stderr, setStderr] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [showStdin, setShowStdin] = useState(true);
  const [hasRun, setHasRun] = useState(false);
  const [execTime, setExecTime] = useState(null);

  const outputEndRef = useRef(null);
  const runCodeRef = useRef(null);
  const stdoutRef = useRef('');
  const stderrRef = useRef('');
  const workerRef = useRef(null);
  const timeoutRef = useRef(null);
  const rafRef = useRef(null);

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

  useEffect(() => {
    outputEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [stdout, stderr]);

  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        if (!isRunning && runCodeRef.current) runCodeRef.current();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isRunning]);

  const terminateWorker = useCallback(() => {
    if (workerRef.current) { workerRef.current.terminate(); workerRef.current = null; }
    if (timeoutRef.current) { clearTimeout(timeoutRef.current); timeoutRef.current = null; }
  }, []);

  const finalFlush = useCallback((t0) => {
    if (rafRef.current) { cancelAnimationFrame(rafRef.current); rafRef.current = null; }
    setStdout(stdoutRef.current);
    setStderr(stderrRef.current);
    setExecTime(((performance.now() - t0) / 1000).toFixed(3));
    setIsRunning(false);
  }, []);

  const runCode = useCallback(() => {
    if (isRunning) return;
    terminateWorker();
    setIsRunning(true);
    setHasRun(true);
    setExecTime(null);
    stdoutRef.current = '';
    stderrRef.current = '';
    setStdout('');
    setStderr('');

    const t0 = performance.now();
    const lines = stdin.trim() === '' ? [] : stdin.split('\n');
    const worker = createExecutionWorker(code, lines);
    workerRef.current = worker;

    worker.onmessage = (e) => {
      const { type, data } = e.data;
      if (type === 'stdout') { stdoutRef.current += data; scheduleFlush(); }
      else if (type === 'stderr') { stderrRef.current += data; scheduleFlush(); }
      else if (type === 'clear') { stdoutRef.current = ''; stderrRef.current = ''; scheduleFlush(); }
      else if (type === 'done') { terminateWorker(); finalFlush(t0); }
    };

    worker.onerror = (e) => {
      stderrRef.current += e.message + '\n';
      terminateWorker();
      finalFlush(t0);
    };

    timeoutRef.current = setTimeout(() => {
      stderrRef.current += '\u23F1 Timeout: 10 second tak complete nahi hua (infinite loop?).\n';
      terminateWorker();
      finalFlush(t0);
    }, 10000);
  }, [isRunning, stdin, scheduleFlush, code, terminateWorker, finalFlush]);

  runCodeRef.current = runCode;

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
    setStdin(DEFAULT_STDIN);
    setHasRun(false);
    setExecTime(null);
    setIsRunning(false);
  };

  const lineCount = code.split('\n').length;

  const editorExtensions = useMemo(
    () => [javascript({ jsx: true, typescript: false }), syntaxHighlighting(vsDarkHighlight)],
    []
  );
  const editorBasicSetup = useMemo(
    () => ({
      lineNumbers: true,
      foldGutter: true,
      highlightActiveLine: true,
      autocompletion: true,
      bracketMatching: true,
      closeBrackets: true,
      indentOnInput: true,
    }),
    []
  );

  return (
    <div className="flex flex-col h-screen bg-black text-white">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes shimmer {
              0%   { transform: translateX(-100%); }
              100% { transform: translateX(200%); }
            }
            @keyframes pulse-dot {
              0%, 100% { opacity: 0.25; }
              50%      { opacity: 1; }
            }
            @keyframes spin-slow {
              from { transform: rotate(0deg); }
              to   { transform: rotate(360deg); }
            }
            @keyframes fade-in {
              from { opacity: 0; transform: translateY(4px); }
              to   { opacity: 1; transform: translateY(0); }
            }
            @keyframes border-glow {
              0%, 100% { border-color: rgba(255,140,0,0.15); }
              50%      { border-color: rgba(255,140,0,0.4); }
            }
            .run-btn:hover {
              box-shadow: 0 0 24px rgba(255,140,0,0.35), 0 0 48px rgba(255,140,0,0.12);
            }
            .output-running {
              animation: border-glow 2s ease-in-out infinite;
            }
          `,
        }}
      />

      {/* ═══════ HEADER ═══════ */}
      <header className="flex items-center justify-between h-11 px-4 bg-black border-b border-[#1A1A1A] shrink-0 select-none">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="relative w-2.5 h-2.5">
              <div className="absolute inset-0 rounded-full bg-white/40 blur-[4px]" />
              <div className="relative w-2.5 h-2.5 rounded-full bg-white/50" />
            </div>
            <span className="text-[13px] font-bold tracking-[0.18em] uppercase text-white/80">
              PyXode
            </span>
          </div>
          <div className="w-px h-3.5 bg-[#222]" />
          <span className="text-[11px] text-white/40 font-light tracking-wide">
            JavaScript Playground
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setShowStdin((v) => !v)}
            className={`px-3 py-1 rounded-[5px] cursor-pointer text-[11px] font-medium tracking-wide transition-all duration-200 border ${
              showStdin
                ? 'border-white/30 text-white/55 hover:text-white/80 hover:border-white/40'
                : 'border-white/30 text-white/55 hover:text-white/80 hover:border-white/40'
            }`}
          >
            stdin
          </button>

          <button
            onClick={handleClear}
            className="px-3 py-1 cursor-pointer rounded-[5px] text-[11px] font-medium border border-white/30 text-white/55 hover:text-white/80 hover:border-white/40 transition-all duration-200"
          >
            Clear
          </button>

          <button
            onClick={handleReset}
            className="px-3 py-1 cursor-pointer rounded-[5px] text-[11px] font-medium border border-white/30 text-white/55 hover:text-white/80 hover:border-white/40 transition-all duration-200"
          >
            Reset
          </button>

          <div className="w-px h-4 bg-[#222] mx-1" />

          <button
            onClick={runCode}
            disabled={isRunning}
            className={`run-btn relative px-5 py-1 rounded-[5px] text-[11px] font-bold tracking-[0.12em] uppercase transition-all duration-300 overflow-hidden ${
              isRunning
                ? 'bg-[#FFA500]/[0.06] text-[#FFA500]/25 cursor-wait'
                : 'bg-white/80 text-black cursor-pointer hover:bg-[#d89a28] active:scale-[0.96]'
            }`}
          >
            {isRunning && (
              <div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FFD700]/15 to-transparent"
                style={{ animation: 'shimmer 1.5s infinite' }}
              />
            )}
            <span className="relative flex items-center gap-1.5">
              {isRunning ? (
                <>
                  <svg className="w-3 h-3 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="30 70" strokeLinecap="round" />
                  </svg>
                  Running
                </>
              ) : (
                <>
                  <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  Run
                </>
              )}
            </span>
          </button>
        </div>
      </header>

      {/* ═══════ WORKSPACE ═══════ */}
      <main className="flex flex-1 min-h-0">
        {/* ──────── EDITOR ──────── */}
        <section className="flex flex-col w-1/2 min-h-0 border-r border-[#1A1A1A]">
          <div className="flex items-center h-9 bg-[#0A0A0A] border-b border-[#1A1A1A] shrink-0 px-2">
            <div className="flex items-center gap-1.5 px-3 h-full bg-black border border-[#1A1A1A] border-b-black text-[11px] text-white/75 -mb-px rounded-t-[3px]">
              <svg className="w-3 h-3 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
              main.js
            </div>
            <span className="ml-2 text-[10px] text-white/50">JavaScript</span>
          </div>

          <div className="flex-1 min-h-0 overflow-hidden">
            <CodeMirror
              value={code}
              height="100%"
              theme={editorTheme}
              extensions={editorExtensions}
              onChange={(v) => setCode(v)}
              basicSetup={editorBasicSetup}
            />
          </div>

          <div
            className="shrink-0 overflow-hidden transition-[max-height] duration-300 ease-in-out"
            style={{ maxHeight: showStdin ? '220px' : '0px' }}
          >
            <div className="border-t border-[#1A1A1A]">
              <div className="flex items-center h-7 px-3 bg-[#0A0A0A] border-b border-[#111]">
                <span className="text-[9px] uppercase tracking-[0.2em] text-white/65 font-medium">
                  Standard Input
                </span>
                <span className="ml-2 text-[9px] text-white/40">
                  — For prompt(), One value per Line
                </span>
              </div>
              <textarea
                value={stdin}
                onChange={(e) => setStdin(e.target.value)}
                placeholder={`Or put the value of input()\nOne Value Per Line`}
                rows={6}
                className="w-full bg-black text-[#999] px-4 py-2.5 text-[12px] font-mono resize-none outline-none placeholder:text-[#222] leading-[1.8]"
              />
            </div>
          </div>
        </section>

        {/* ──────── OUTPUT ──────── */}
        <section
          className={`flex flex-col w-1/2 bg-black border-l-2 border-[#1A1A1A] transition-all duration-300 ${
            isRunning ? 'output-running' : ''
          }`}
        >
          <div className="flex items-center justify-between h-9 bg-[#0A0A0A] border-b border-[#1A1A1A] shrink-0 px-2">
            <div className="flex items-center gap-1.5 px-3 h-full bg-black border border-[#1A1A1A] border-b-black text-[11px] text-white/35 -mb-px rounded-t-[3px]">
              <svg className="w-3 h-3 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Output
            </div>
            <div className="flex items-center gap-3 text-[10px] mr-2">
              {isRunning && (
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
            {!stdout && !stderr && !isRunning && !hasRun && (
              <div className="flex flex-col items-center justify-center h-full select-none">
                <div className="w-16 h-16 rounded-2xl border border-white/30 flex items-center justify-center mb-5">
                  <svg className="w-7 h-7 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-[12px] text-[#6d6c6c] mb-2">Output will show here!</p>
                <div className="flex items-center gap-1.5 text-[10px] text-white/60">
                  <kbd className="px-1.5 py-0.5 bg-[#111] rounded-[3px] text-[9px] border border-[#222] font-mono">Ctrl</kbd>
                  <span>+</span>
                  <kbd className="px-1.5 py-0.5 bg-[#111] rounded-[3px] text-[9px] border border-[#222] font-mono">Enter</kbd>
                  <span className="ml-1">Or Click Run</span>
                </div>
              </div>
            )}

            {isRunning && !stdout && !stderr && (
              <div className="flex items-center justify-center h-full">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-5 h-5 border-[1.5px] border-[#FFA500]/20 border-t-[#FFA500] rounded-full" style={{ animation: 'spin-slow 0.7s linear infinite' }} />
                  <span className="text-[11px] text-[#FFA500]/20">Code chal raha hai...</span>
                </div>
              </div>
            )}

            {stdout && (
              <pre
                className="p-4 m-0 text-[13px] font-mono leading-[1.85] text-[#CCCCCC] whitespace-pre-wrap break-words"
                style={{ animation: 'fade-in 0.15s ease-out' }}
              >
                {stdout}
              </pre>
            )}

            {stderr && (
              <div className="border-t border-red-900/30" style={{ animation: 'fade-in 0.15s ease-out' }}>
                <div className="flex items-center h-7 px-4 bg-red-950/20 border-b border-red-900/20">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-red-400/50 font-medium">Error</span>
                </div>
                <pre className="p-4 m-0 text-[12px] font-mono leading-[1.7] text-red-400/70 whitespace-pre-wrap break-words">
                  {stderr}
                </pre>
              </div>
            )}

            <div ref={outputEndRef} />
          </div>
        </section>
      </main>

      {/* ═══════ FOOTER ═══════ */}
      <footer className="flex items-center justify-between h-6 px-4 bg-black border-t border-[#1A1A1A] shrink-0 select-none">
        <div className="flex items-center gap-3 text-[10px] text-white/[0.3]">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
            JavaScript
          </span>
          <span className="text-[#222]">·</span>
          <span>{lineCount} lines</span>
          <span className="text-[#222]">·</span>
          <span>{code.length} chars</span>
          {execTime && !isRunning && (
            <>
              <span className="text-[#222]">·</span>
              <span>{execTime}s</span>
            </>
          )}
        </div>
        <div className="flex items-center gap-1 text-[10px] text-white/[0.3]">
          <kbd className="px-1 py-px bg-[#111] rounded-[2px] text-[9px] border border-[#222] font-mono">Ctrl</kbd>
          <span className="text-[#333]">+</span>
          <kbd className="px-1 py-px bg-[#111] rounded-[2px] text-[9px] border border-[#222] font-mono">Enter</kbd>
          <span className="ml-0.5 text-[#333]">run</span>
        </div>
      </footer>
    </div>
  );
}