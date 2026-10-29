import React, { useState, useRef, useEffect } from 'react';
import { terminalCommands } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

export default function TerminalCard() {
  const { setTheme } = useTheme();
  const [history, setHistory] = useState([
    { type: 'input', text: 'whoami' },
    {
      type: 'output',
      lines: terminalCommands.whoami
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const inputRef = useRef(null);
  const terminalEndRef = useRef(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (cmdStr) => {
    const trimmed = cmdStr.trim();
    if (!trimmed) return;

    const parts = trimmed.split(' ');
    const mainCmd = parts[0].toLowerCase();
    const arg = parts[1]?.toLowerCase();

    const newHistory = [...history, { type: 'input', text: trimmed }];

    if (mainCmd === 'clear') {
      setHistory([]);
      setInputVal('');
      return;
    }

    if (mainCmd === 'theme') {
      if (arg === 'a' || arg === 'pista' || arg === 'oat') {
        setTheme('pista-oat');
        newHistory.push({
          type: 'output',
          lines: ['🎨 Palette: THEME A (Pista & Oat)']
        });
      } else if (arg === 'b' || arg === 'cocoa' || arg === 'charcoal') {
        setTheme('cocoa-charcoal');
        newHistory.push({
          type: 'output',
          lines: ['🎨 Palette: THEME B (Cocoa & Charcoal)']
        });
      } else if (arg === 'c' || arg === 'ink' || arg === 'stone') {
        setTheme('ink-stone');
        newHistory.push({
          type: 'output',
          lines: ['🎨 Palette: THEME C (Ink & Stone)']
        });
      } else {
        newHistory.push({
          type: 'output',
          lines: ['Usage: theme [a | b | c]']
        });
      }
    } else if (terminalCommands[mainCmd]) {
      newHistory.push({
        type: 'output',
        lines: terminalCommands[mainCmd]
      });
    } else {
      newHistory.push({
        type: 'output',
        lines: [
          `bash: command not found: ${trimmed}`,
          "Type 'help' to see commands."
        ]
      });
    }

    setHistory(newHistory);
    setInputVal('');
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleCommand(inputVal);
    }
  };

  const runQuick = (cmd) => {
    handleCommand(cmd);
    inputRef.current?.focus();
  };

  return (
    <div
      className="terminal-card"
      onClick={() => inputRef.current?.focus()}
      role="region"
      aria-label="Interactive Developer Profile Terminal"
    >
      {/* Terminal Content Body — Minimal, Monolithic Editorial Aesthetics */}
      <div className="terminal-content">
        {history.map((item, idx) => (
          <div key={idx} className="terminal-line-group">
            {item.type === 'input' ? (
              <div className="terminal-prompt-line">
                <span className="terminal-prompt">&gt; developer@aryaveer:~$</span>
                <span className="terminal-input-text">{item.text}</span>
              </div>
            ) : (
              <div className="terminal-output">
                {item.lines.map((line, lIdx) => (
                  <div key={lIdx} className="terminal-output-line">
                    {line}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}

        {/* Active Interactive Input Line with Solid Block Cursor */}
        <div className="terminal-prompt-line active-line">
          <span className="terminal-prompt">&gt;</span>
          <div className="terminal-input-wrapper">
            <span className="terminal-cursor-char">_</span>
            <input
              ref={inputRef}
              type="text"
              className="terminal-real-input"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="type 'help', 'skills', 'projects'..."
              aria-label="Terminal command"
              autoComplete="off"
              spellCheck="false"
            />
          </div>
        </div>

        <div ref={terminalEndRef} />
      </div>

      {/* Subtle Micro Command Pills */}
      <div className="terminal-quick-bar" onClick={(e) => e.stopPropagation()}>
        <span className="quick-label">RUN:</span>
        <button type="button" onClick={() => runQuick('whoami')}>whoami</button>
        <button type="button" onClick={() => runQuick('skills')}>skills</button>
        <button type="button" onClick={() => runQuick('projects')}>projects</button>
        <button type="button" onClick={() => runQuick('help')}>help</button>
      </div>
    </div>
  );
}
