import React, { useState, useRef, useEffect, useMemo } from 'react';
import { terminalCommands, projectsData, skillsData, experienceData, personalInfo } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

export default function TerminalCard() {
  const { currentTheme, setTheme } = useTheme();
  
  // Format current date in a neat format
  const getFormattedDate = () => {
    const d = new Date();
    return d.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const initialGreeting = useMemo(() => [
    { type: 'input', text: 'whoami' },
    {
      type: 'output',
      lines: terminalCommands.whoami || [
        'Full Stack Web Developer & Cybersecurity Enthusiast',
        'UPES Dehradun \u2014 Class of 2029',
        "Type 'help' for available commands or click quick pills below."
      ]
    }
  ], []);

  const [history, setHistory] = useState(initialGreeting);
  const [inputVal, setInputVal] = useState('');
  
  // Command history buffer for Up / Down arrow navigation
  const [commandHistory, setCommandHistory] = useState(['whoami']);
  const [historyPointer, setHistoryPointer] = useState(-1);

  const inputRef = useRef(null);
  const terminalEndRef = useRef(null);
  const terminalBodyRef = useRef(null);

  useEffect(() => {
    // Only scroll within the terminal box itself to avoid page scroll jumps
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (rawInput) => {
    const trimmed = rawInput.trim();
    if (!trimmed) return;

    // Record to history buffer
    setCommandHistory((prev) => [...prev, trimmed]);
    setHistoryPointer(-1);

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(' ').toLowerCase();

    // Alias resolution
    const commandAliases = {
      cls: 'clear',
      dir: 'projects',
      ls: 'projects',
      cat: 'about',
      id: 'whoami',
      time: 'date',
      now: 'date'
    };

    const resolvedCmd = commandAliases[cmd] || cmd;

    if (resolvedCmd === 'clear') {
      setHistory([]);
      setInputVal('');
      return;
    }

    const newHistory = [...history, { type: 'input', text: trimmed }];

    // Command Dispatch
    switch (resolvedCmd) {
      case 'help':
        newHistory.push({
          type: 'output',
          lines: [
            'PORTFOLIO TERMINAL v2.4 \u2014 ARYAVEER LOHIA',
            '=========================================',
            '  whoami    \u2014 Introduction & core identity',
            '  about     \u2014 Educational & personal background',
            '  skills    \u2014 Verified technical proficiencies',
            '  projects  \u2014 Production & college projects index',
            '  experience\u2014 Professional internship & freelance track',
            '  exp       \u2014 Alias for experience',
            '  contact   \u2014 Official verified communication channels',
            '  date      \u2014 Current system date & time',
            '  theme     \u2014 Switch theme (e.g. `theme a`, `theme b`, `theme c`)',
            '  goto      \u2014 Jump to section (e.g. `goto skills`, `goto projects`)',
            '  clear/cls \u2014 Reset console display',
            'Tip: Use Up/Down arrow keys to recall previous commands.'
          ]
        });
        break;

      case 'whoami':
        newHistory.push({
          type: 'output',
          lines: terminalCommands.whoami || [
            'Aryaveer Lohia',
            'Full Stack Web Developer \u00b7 Cybersecurity Student (UPES Dehradun)',
            'Production builder for Healing Handz & Gau Amrit Farms'
          ]
        });
        break;

      case 'about':
        newHistory.push({
          type: 'output',
          lines: [
            'ARYAVEER LOHIA \u2014 PROFILE',
            '-----------------------------------------',
            `B.Tech CSE (Cybersecurity) at UPES Dehradun (2025\u20132029).`,
            `Alumnus of Suncity School, Gurugram.`,
            `Specializing in secure web applications, interactive 3D frontend,`,
            `and high-performance client portals.`
          ]
        });
        break;

      case 'skills':
        const skillLines = ['VERIFIED TECHNICAL CAPABILITIES:'];
        skillsData.categories.forEach((cat) => {
          const names = cat.skills.map((s) => s.name).join(', ');
          skillLines.push(`  \u2022 ${cat.title.padEnd(16)}: ${names}`);
        });
        newHistory.push({
          type: 'output',
          lines: skillLines
        });
        break;

      case 'projects':
        const projLines = [
          'FEATURED PROJECTS ARCHIVE (4 Verified):',
          '-----------------------------------------'
        ];
        projectsData.forEach((p, idx) => {
          projLines.push(`[0${idx + 1}] ${p.title} \u2014 ${p.tag}`);
          projLines.push(`     Category : ${p.category}`);
          if (p.liveUrl) projLines.push(`     Live     : ${p.liveUrl}`);
          projLines.push(`     Stack    : ${p.techStack.slice(0, 4).join(', ')}`);
        });
        projLines.push('Click any card below or run `goto projects` to view.');
        newHistory.push({
          type: 'output',
          lines: projLines
        });
        break;

      case 'experience':
      case 'exp':
        const expLines = [
          'EXPERIENCE & ENGAGEMENTS:',
          '-----------------------------------------'
        ];
        experienceData.roles.forEach((r) => {
          expLines.push(`\u25ba ${r.role} @ ${r.organization} (${r.period})`);
          expLines.push(`   Status: ${r.type} | ${r.location}`);
          expLines.push(`   Summary: ${r.description.slice(0, 80)}...`);
        });
        newHistory.push({
          type: 'output',
          lines: expLines
        });
        break;

      case 'contact':
        newHistory.push({
          type: 'output',
          lines: [
            'COMMUNICATION DIRECTORY:',
            '-----------------------------------------',
            `  Email    : ${personalInfo.socials.email}`,
            `  LinkedIn : ${personalInfo.socials.linkedin}`,
            `  GitHub   : ${personalInfo.socials.github}`,
            `  Location : ${personalInfo.location}`,
            'Feel free to send a message via the form below!'
          ]
        });
        break;

      case 'date':
        newHistory.push({
          type: 'output',
          lines: [`Current system timestamp: ${getFormattedDate()}`]
        });
        break;

      case 'goto':
        const validSections = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
        if (validSections.includes(arg)) {
          const el = document.getElementById(arg);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
            newHistory.push({
              type: 'output',
              lines: [`\u2713 Navigated viewport to #${arg}`]
            });
          }
        } else {
          newHistory.push({
            type: 'output',
            lines: [`Unknown section: "${arg}". Valid: ${validSections.join(', ')}`]
          });
        }
        break;

      case 'theme':
        if (arg === 'a' || arg === 'pista' || arg === 'oat' || arg === 'pista-oat') {
          setTheme('pista-oat');
          newHistory.push({
            type: 'output',
            lines: ['\u2713 Switched to THEME A: Pista & Oat (warm beige studio)']
          });
        } else if (arg === 'b' || arg === 'cocoa' || arg === 'charcoal' || arg === 'cocoa-charcoal') {
          setTheme('cocoa-charcoal');
          newHistory.push({
            type: 'output',
            lines: ['\u2713 Switched to THEME B: Cocoa & Charcoal (dark sculptural gallery)']
          });
        } else if (arg === 'c' || arg === 'ink' || arg === 'stone' || arg === 'ink-stone') {
          setTheme('ink-stone');
          newHistory.push({
            type: 'output',
            lines: ['\u2713 Switched to THEME C: Ink & Stone (architectural monochrome)']
          });
        } else {
          newHistory.push({
            type: 'output',
            lines: [
              `Current active palette: ${currentTheme}`,
              'Usage: theme [a | b | c]',
              '  theme a \u2192 Pista & Oat',
              '  theme b \u2192 Cocoa & Charcoal',
              '  theme c \u2192 Ink & Stone'
            ]
          });
        }
        break;

      default:
        newHistory.push({
          type: 'output',
          lines: [
            `bash: command not found: ${trimmed}`,
            "Type 'help' to see available commands or click quick pills."
          ]
        });
        break;
    }

    setHistory(newHistory);
    setInputVal('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      executeCommand(inputVal);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length === 0) return;
      const nextIndex = historyPointer === -1 ? commandHistory.length - 1 : Math.max(0, historyPointer - 1);
      setHistoryPointer(nextIndex);
      setInputVal(commandHistory[nextIndex] || '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyPointer === -1) return;
      const nextIndex = historyPointer + 1;
      if (nextIndex >= commandHistory.length) {
        setHistoryPointer(-1);
        setInputVal('');
      } else {
        setHistoryPointer(nextIndex);
        setInputVal(commandHistory[nextIndex] || '');
      }
    }
  };

  const handleQuickRun = (cmd) => {
    executeCommand(cmd);
    inputRef.current?.focus();
  };

  return (
    <div
      className="terminal-card"
      onClick={() => inputRef.current?.focus()}
      role="region"
      aria-label="Interactive Developer Profile Terminal"
    >
      {/* Terminal Titlebar Header for clarity */}
      <div className="terminal-top-bar" aria-hidden="true">
        <div className="terminal-dots">
          <span className="dot red"></span>
          <span className="dot yellow"></span>
          <span className="dot green"></span>
        </div>
        <span className="terminal-title">aryaveer@portfolio: ~</span>
        <span className="terminal-status-badge">ONLINE</span>
      </div>

      {/* Terminal Content Body */}
      <div className="terminal-content" ref={terminalBodyRef}>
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
          <span className="terminal-prompt">&gt;</span>
          <div className="terminal-input-wrapper">
            <span className="terminal-cursor-char">_</span>
            <input
              ref={inputRef}
              type="text"
              className="terminal-real-input"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="type 'help', 'skills', 'projects'..."
              aria-label="Terminal command input"
              autoComplete="off"
              spellCheck="false"
            />
          </div>
        </div>

        <div ref={terminalEndRef} />
      </div>

      {/* Micro Command Pills */}
      <div className="terminal-quick-bar" onClick={(e) => e.stopPropagation()}>
        <span className="quick-label">QUICK:</span>
        <button type="button" onClick={() => handleQuickRun('whoami')}>whoami</button>
        <button type="button" onClick={() => handleQuickRun('skills')}>skills</button>
        <button type="button" onClick={() => handleQuickRun('projects')}>projects</button>
        <button type="button" onClick={() => handleQuickRun('exp')}>exp</button>
        <button type="button" onClick={() => handleQuickRun('date')}>date</button>
        <button type="button" onClick={() => handleQuickRun('help')}>help</button>
        <button type="button" onClick={() => handleQuickRun('clear')} className="clear-btn">clear</button>
      </div>
    </div>
  );
}
