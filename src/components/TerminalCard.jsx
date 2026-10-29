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
  const [commandIndex, setCommandIndex] = useState(-1);
  const inputRef = useRef(null);
  const terminalEndRef = useRef(null);

  // Auto-scroll inside terminal when new lines appear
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
          lines: ['🎨 Switched theme to: THEME A (Pista & Oat)']
        });
      } else if (arg === 'b' || arg === 'cocoa' || arg === 'charcoal') {
        setTheme('cocoa-charcoal');
        newHistory.push({
          type: 'output',
          lines: ['🎨 Switched theme to: THEME B (Cocoa & Charcoal)']
        });
      } else if (arg === 'c' || arg === 'ink' || arg === 'stone') {
        setTheme('ink-stone');
        newHistory.push({
          type: 'output',
          lines: ['🎨 Switched theme to: THEME C (Ink & Stone)']
        });
      } else {
        newHistory.push({
          type: 'output',
          lines: [
            'Usage: theme [a | b | c]',
            '  theme a -> Pista & Oat',
            '  theme b -> Cocoa & Charcoal',
            '  theme c -> Ink & Stone'
          ]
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
          "Type 'help' to see available commands."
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
      aria-label="Interactive Developer Terminal"
    >
      {/* Terminal Titlebar with dots */}
      <div className="terminal-topbar">
        <div className="terminal-dots">
          <span className="dot red"></span>
          <span className="dot yellow"></span>
          <span className="dot green"></span>
        </div>
        <div className="terminal-title">developer@aryaveer:~ (zsh)</div>
        <div className="terminal-actions">
          <button
            type="button"
            className="terminal-clear-btn"
            onClick={(e) => {
              e.stopPropagation();
              setHistory([]);
            }}
            title="Clear terminal"
          >
            clear
          </button>
        </div>
      </div>

      {/* Terminal Content Body */}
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

        {/* Active Interactive Input Line */}
        <div className="terminal-prompt-line active-line">
          <span className="terminal-prompt">&gt; _</span>
          <input
            ref={inputRef}
            type="text"
            className="terminal-real-input"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="type 'help', 'skills', 'projects'..."
            aria-label="Terminal input command"
            autoComplete="off"
            spellCheck="false"
          />
        </div>

        <div ref={terminalEndRef} />
      </div>

      {/* Quick Clickable Commands */}
      <div className="terminal-quick-bar" onClick={(e) => e.stopPropagation()}>
        <span className="quick-label">QUICK:</span>
        <button type="button" onClick={() => runQuick('whoami')}>whoami</button>
        <button type="button" onClick={() => runQuick('skills')}>skills</button>
        <button type="button" onClick={() => runQuick('projects')}>projects</button>
        <button type="button" onClick={() => runQuick('help')}>help</button>
      </div>
    </div>
  );
}

