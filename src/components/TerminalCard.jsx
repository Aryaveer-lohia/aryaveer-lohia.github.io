import React, { useState, useRef, useEffect, useCallback } from 'react';
import { projectsData, skillsData, experienceData, personalInfo } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

export default function TerminalCard() {
  const { currentTheme, setTheme } = useTheme();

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

  // Initial greeting
  const [history, setHistory] = useState([
    { type: 'input', text: 'whoami' },
    {
      type: 'output',
      lines: [
        'Aryaveer Lohia',
        'Full Stack Web Developer \u00b7 Cybersecurity Student (UPES Dehradun)',
        'Client sites: Healing Handz and Gau Amrit Farms',
        "Type 'help' for available commands or click quick pills below."
      ]
    }
  ]);

  const [inputVal, setInputVal] = useState('');
  const [commandHistory, setCommandHistory] = useState(['whoami']);
  const [historyPointer, setHistoryPointer] = useState(-1);

  const inputRef = useRef(null);
  const terminalBodyRef = useRef(null);

  // Auto-scroll within the terminal container on output change
  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [history]);

  // Reliable Command Dispatcher reading directly from shared portfolioData
  const executeCommand = useCallback((rawInput) => {
    const trimmed = rawInput.trim();
    if (!trimmed) return;

    // Record to history buffer
    setCommandHistory((prev) => {
      // Avoid duplicate consecutive entries
      if (prev[prev.length - 1] === trimmed) return prev;
      return [...prev, trimmed];
    });
    setHistoryPointer(-1);

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(' ').toLowerCase();

    // Command Aliases
    const aliases = {
      cls: 'clear',
      dir: 'projects',
      ls: 'projects',
      cat: 'about',
      id: 'whoami',
      time: 'date',
      now: 'date'
    };

    const resolvedCmd = aliases[cmd] || cmd;

    // Handle Clear
    if (resolvedCmd === 'clear') {
      setHistory([]);
      setInputVal('');
      // Refocus input immediately
      requestAnimationFrame(() => inputRef.current?.focus());
      return;
    }

    const newHistory = [...history, { type: 'input', text: trimmed }];

    // Dispatch Command Logic
    switch (resolvedCmd) {
      case 'help':
        newHistory.push({
          type: 'output',
          lines: [
            'PORTFOLIO TERMINAL \u2014 COMMAND DIRECTORY',
            '=========================================',
            '  whoami     \u2014 Identity, role, and specialization',
            '  about      \u2014 Educational and personal background',
            '  skills     \u2014 Technical competencies and stacks',
            '  projects   \u2014 Client websites, apps and developer tools',
            '  experience \u2014 Internship and freelance track',
            '  exp        \u2014 Alias for experience',
            '  contact    \u2014 Official verified contact channels',
            '  date       \u2014 Current system timestamp',
            '  theme      \u2014 Palette switch: theme a | theme b | theme c',
            '  goto       \u2014 Section jump: goto skills | goto projects',
            '  clear      \u2014 Clear terminal screen (alias: cls)',
            'Tip: Use Up/Down arrows to cycle through previous commands.'
          ]
        });
        break;

      case 'whoami':
        newHistory.push({
          type: 'output',
          lines: [
            `${personalInfo.name} \u2014 ${personalInfo.role}`,
            `Specialization : ${personalInfo.specialization}`,
            `Education      : ${personalInfo.education[0]?.degree} (${personalInfo.education[0]?.institution})`,
            `Status         : ${personalInfo.status} \u2014 ${personalInfo.statusSub}`
          ]
        });
        break;

      case 'about':
        newHistory.push({
          type: 'output',
          lines: [
            'ARYAVEER LOHIA \u2014 PROFILE SUMMARY',
            '-----------------------------------------',
            `B.Tech CSE student specializing in Cybersecurity at UPES Dehradun (${personalInfo.education[0]?.period}).`,
            `Alumnus of Suncity School, Gurugram (${personalInfo.education[1]?.period}).`,
            `Currently Full Stack Web Development Intern at Future Interns.`,
            `Freelance engineer delivering production clinic systems and modern startup frontends.`
          ]
        });
        break;

      case 'skills':
        const skillLines = ['VERIFIED TECHNICAL CAPABILITIES:'];
        skillsData.categories.forEach((cat) => {
          const names = cat.skills.map((s) => s.name).join(', ');
          skillLines.push(`  \u2022 ${cat.title.padEnd(14)}: ${names}`);
        });
        newHistory.push({
          type: 'output',
          lines: skillLines
        });
        break;

      case 'projects':
        const projLines = [
          `FEATURED PROJECTS ARCHIVE (${projectsData.length} Verified):`,
          '-----------------------------------------'
        ];
        projectsData.forEach((p, idx) => {
          projLines.push(`[0${idx + 1}] ${p.title} \u2014 ${p.tag}`);
          projLines.push(`     Category : ${p.category}`);
          if (p.liveUrl) projLines.push(`     Live URL : ${p.liveUrl}`);
          projLines.push(`     GitHub   : ${p.githubUrl}`);
          projLines.push(`     Stack    : ${p.techStack.join(', ')}`);
        });
        projLines.push('Click any card on the page or run `goto projects` to view.');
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
          expLines.push(`   Type: ${r.type} | Location: ${r.location}`);
          expLines.push(`   Focus: ${r.description}`);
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
            'Use the Contact form at the bottom of the page to send a message directly.'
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
              lines: [`\u2713 Viewport navigated to #${arg}`]
            });
          }
        } else {
          newHistory.push({
            type: 'output',
            lines: [`Unknown section: "${arg}". Available: ${validSections.join(', ')}`]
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
    // Ensure focus is retained after executing command
    requestAnimationFrame(() => inputRef.current?.focus());
  }, [history, currentTheme, setTheme]);

  // Key Down Handler (Enter, ArrowUp, ArrowDown)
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

  const handleChipClick = (cmd) => {
    executeCommand(cmd);
  };

  return (
    <div
      className="terminal-card"
      onClick={() => inputRef.current?.focus()}
      role="region"
      aria-label="Interactive Developer Profile Terminal"
    >
      {/* Terminal Titlebar Header */}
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
      </div>

      {/* Suggested Command Chips */}
      <div className="terminal-quick-bar" onClick={(e) => e.stopPropagation()}>
        <span className="quick-label">RUN:</span>
        <button type="button" onClick={() => handleChipClick('whoami')}>whoami</button>
        <button type="button" onClick={() => handleChipClick('about')}>about</button>
        <button type="button" onClick={() => handleChipClick('skills')}>skills</button>
        <button type="button" onClick={() => handleChipClick('projects')}>projects</button>
        <button type="button" onClick={() => handleChipClick('experience')}>experience</button>
        <button type="button" onClick={() => handleChipClick('contact')}>contact</button>
        <button type="button" onClick={() => handleChipClick('help')}>help</button>
        <button type="button" onClick={() => handleChipClick('clear')} className="clear-btn">clear</button>
      </div>
    </div>
  );
}
