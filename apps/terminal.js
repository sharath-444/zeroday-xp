// Interactive Terminal (cmd.exe / bash style) for Sharath XP.
import { h, setupRoot } from './projects.kit.js';
import resume from '../lib/resume-data.js';

const PROMPT = 'sharath@xp:~$ ';
const QUICK = ['help', 'whoami', 'projects', 'skills', 'nmap', 'ping', 'neofetch', 'matrix'];
const ALL_CMDS = [
  'help', 'whoami', 'ls', 'dir', 'cat', 'open', 'projects', 'skills',
  'certs', 'education', 'contact', 'ping', 'nmap', 'ssh', 'ifconfig',
  'ipconfig', 'neofetch', 'matrix', 'uname', 'pwd', 'date', 'echo',
  'history', 'sudo', 'clear', 'cls', 'exit',
];
const FILES = [
  'about.txt', 'resume.txt', 'skills.txt', 'certs.txt',
  'education.txt', 'contact.txt', 'secret.txt', 'projects/',
];

export default {
  id: 'terminal',
  title: 'Terminal — sharath@xp',
  icon: 'terminal',
  size: [720, 480],
  minSize: [380, 260],
  single: true,
  resizable: true,
  mount(root, ctx) {
    const bag = setupRoot(root);
    let site = { settings: {}, projects: [] };
    let hist = [];
    let histIdx = 0;
    let busy = false;
    let timers = [];
    let rafId = 0;
    let alive = true;

    const out = h('div', { class: 'tm-out' });
    const promptEl = h('span', { class: 'tm-prompt', text: PROMPT });
    const input = h('input', {
      class: 'tm-input',
      type: 'text',
      autocomplete: 'off',
      autocapitalize: 'off',
      spellcheck: 'false',
      'aria-label': 'Terminal command input',
    });
    const promptRow = h('form', { class: 'tm-prompt-row' }, promptEl, input);
    const screen = h('div', { class: 'tm-screen', role: 'log', 'aria-live': 'polite' }, out, promptRow);

    const matrixCanvas = h('canvas', { class: 'tm-matrix', title: 'Click or press any key to exit Matrix mode' });
    const matrixHint = h('div', { class: 'tm-matrix-hint', text: 'MATRIX MODE — click or press any key to return' });

    const bar = h('div', { class: 'tm-bar' },
      h('span', { class: 'tm-bar-label', text: 'Quick:' }),
      QUICK.map((cmd) => {
        const b = h('button', { class: 'tm-chip', type: 'button', text: cmd });
        b.addEventListener('click', () => {
          if (root.classList.contains('tm-in-matrix')) stopMatrix();
          run(cmd);
          input.focus();
        });
        return b;
      }));

    root.append(screen, matrixCanvas, matrixHint, bar);

    const scrollBottom = () => { screen.scrollTop = screen.scrollHeight; };
    const later = (fn, ms) => {
      const id = setTimeout(() => {
        timers = timers.filter((t) => t !== id);
        if (alive) fn();
      }, ms);
      timers.push(id);
    };
    const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

    function print(text, cls = '') {
      const el = h('pre', { class: 'tm-line' + (cls ? ' ' + cls : ''), text });
      out.append(el);
      scrollBottom();
      return el;
    }
    function printRich(parts) {
      const el = h('div', { class: 'tm-line' });
      for (const p of parts) {
        if (typeof p === 'string') el.append(p);
        else if (p.link) {
          const btn = h('button', { class: 'tm-link', type: 'button', text: p.text });
          btn.addEventListener('click', p.link);
          el.append(btn);
        } else {
          el.append(h('span', { class: p.cls || '', text: p.text }));
        }
      }
      out.append(el);
      scrollBottom();
      return el;
    }
    function setBusy(on) {
      busy = on;
      promptRow.style.display = on ? 'none' : 'flex';
      if (!on && !ctx.isMobile) requestAnimationFrame(() => input.focus({ preventScroll: true }));
      scrollBottom();
    }

    function banner() {
      print('Sharath XP [Version 2026.12]', 'tm-dim');
      print('Interactive Portfolio Shell — DevOps · Networking · Cybersecurity', 'tm-cyan');
      printRich([
        { cls: 'tm-dim', text: "Type " },
        { cls: 'tm-amber tm-bold', text: 'help' },
        { cls: 'tm-dim', text: " to list commands, or try " },
        { cls: 'tm-green', text: 'nmap' },
        { cls: 'tm-dim', text: ", " },
        { cls: 'tm-green', text: 'ping' },
        { cls: 'tm-dim', text: ", or " },
        { cls: 'tm-green', text: 'matrix' },
        { cls: 'tm-dim', text: '.' },
      ]);
      print('');
    }

    function projectsList() {
      return (site.projects && site.projects.length ? site.projects : []).filter((p) => p.visible !== false);
    }

    function cmdHelp() {
      const rows = [
        ['whoami', 'About D V Sharath Chandra'],
        ['ls / dir', 'List portfolio files'],
        ['cat <file>', 'Read a file (e.g. cat secret.txt)'],
        ['projects', 'List featured projects'],
        ['skills', 'DevOps, networking & programming skills'],
        ['education', 'Academic background'],
        ['certs', 'Certifications'],
        ['contact', 'Email, GitHub, LinkedIn & Instagram'],
        ['open <app>', 'Launch app (resume, projects, about, contact, snake...)'],
        ['ping [host]', 'Simulated ICMP ping to sharath.xp'],
        ['nmap [host]', 'Scan open portfolio services'],
        ['ssh <host>', 'Test SSH login & RSA key check'],
        ['ifconfig', 'Show virtual network interfaces'],
        ['neofetch', 'System info banner'],
        ['matrix', 'Toggle Matrix green rain'],
        ['clear / exit', 'Clear screen or close terminal'],
      ];
      print('Available commands:', 'tm-amber tm-bold');
      rows.forEach(([k, v]) => printRich([
        { cls: 'tm-green', text: '  ' + k.padEnd(14, ' ') },
        { cls: 'tm-white', text: v },
      ]));
    }

    function cmdWhoami() {
      const s = site.settings || {};
      print(s.displayName || resume.name, 'tm-green tm-bold');
      print(s.role || resume.tagline, 'tm-cyan');
      print('Location: ' + (s.location || resume.location), 'tm-dim');
      print('');
      print(s.about || resume.summary, 'tm-white');
    }

    function cmdLs() {
      printRich(FILES.map((f) => ({
        cls: f.endsWith('/') ? 'tm-blue tm-bold' : (f === 'secret.txt' ? 'tm-amber' : 'tm-white'),
        text: f + '   ',
      })));
    }

    function cmdProjects() {
      const list = projectsList();
      if (!list.length) { print('No projects found.', 'tm-dim'); return; }
      print('Featured Projects:', 'tm-amber tm-bold');
      list.forEach((p, i) => {
        printRich([
          { cls: 'tm-green tm-bold', text: `  [${i + 1}] ` },
          { text: p.title, link: () => ctx.openApp('browser', { projectId: p.id }) },
          { cls: 'tm-dim', text: `  (${p.category || 'Project'})` },
        ]);
        if (p.tags && p.tags.length) print('      Tags: ' + p.tags.join(', '), 'tm-cyan');
        if (p.description) print('      ' + p.description, 'tm-white');
      });
      print('');
      print('Tip: click a project title above or run "open cicd" / "open drone" / "open ssh".', 'tm-dim');
    }

    function cmdSkills() {
      print('Technical Skills:', 'tm-amber tm-bold');
      resume.skills.forEach((g) => {
        printRich([
          { cls: 'tm-cyan tm-bold', text: '  ' + g.label + ': ' },
          { cls: 'tm-white', text: g.items.join(' · ') },
        ]);
      });
    }

    function cmdEducation() {
      print('Education:', 'tm-amber tm-bold');
      resume.education.forEach((e) => {
        printRich([
          { cls: 'tm-green tm-bold', text: '  • ' + e.title },
          { cls: 'tm-dim', text: `  (${e.dates})` },
        ]);
        print('    ' + e.org + (e.location ? ', ' + e.location : ''), 'tm-white');
        if (e.note) print('    ' + e.note, 'tm-cyan');
      });
    }

    function cmdCerts() {
      print('Certifications:', 'tm-amber tm-bold');
      (resume.certifications || []).forEach((c) => {
        print(`  ✓ ${c.title} — ${c.org}`, 'tm-green');
      });
    }

    function cmdContact() {
      const s = site.settings || {};
      print('Contact Channels:', 'tm-amber tm-bold');
      if (s.contactEmail) print('  Email:     ' + s.contactEmail, 'tm-white');
      if (s.github) print('  GitHub:    ' + s.github, 'tm-cyan');
      if (s.linkedin) print('  LinkedIn:  ' + s.linkedin, 'tm-cyan');
      if (s.instagram) print('  Instagram: ' + s.instagram, 'tm-cyan');
      printRich([
        { cls: 'tm-dim', text: '  Action:    ' },
        { text: 'Open Mail app', link: () => ctx.openApp('contact') },
      ]);
    }

    function cmdCat(arg) {
      const f = (arg || '').trim().toLowerCase().replace(/^.\//, '');
      if (!f) { print('Usage: cat <filename>  (try: ls)', 'tm-amber'); return; }
      if (f === 'about.txt') return cmdWhoami();
      if (f === 'skills.txt') return cmdSkills();
      if (f === 'certs.txt') return cmdCerts();
      if (f === 'education.txt') return cmdEducation();
      if (f === 'contact.txt') return cmdContact();
      if (f === 'resume.txt') { cmdWhoami(); print(''); cmdEducation(); print(''); cmdCerts(); return; }
      if (f === 'secret.txt') {
        print('TOP SECRET — CLEARANCE: RECRUITER', 'tm-amber tm-bold');
        print('1. Try the Konami code on the desktop: ↑ ↑ ↓ ↓ ← → ← → B A', 'tm-white');
        print('2. Try typing "matrix" right here for green rain.', 'tm-white');
        print('3. SSH beats Telnet every single time.', 'tm-green');
        return;
      }
      if (f.includes('cicd')) return cmdProjects();
      if (f.includes('drone')) return cmdProjects();
      if (f.includes('ssh')) return cmdProjects();
      print(`cat: ${arg}: No such file or directory`, 'tm-red');
    }

    function cmdOpen(arg) {
      const t = (arg || '').trim().toLowerCase();
      if (!t) { print('Usage: open <app|project>  (e.g. open resume, open projects, open ssh)', 'tm-amber'); return; }
      const projMap = {
        cicd: 'cicd-pipeline', 'ci/cd': 'cicd-pipeline', pipeline: 'cicd-pipeline',
        drone: 'drone-fire-detection', fire: 'drone-fire-detection',
        ssh: 'secure-ssh', rsa: 'secure-ssh',
      };
      if (projMap[t]) {
        print(`Opening project "${projMap[t]}" in Sharath Explorer...`, 'tm-green');
        ctx.openApp('browser', { projectId: projMap[t] });
        return;
      }
      const alias = { cv: 'resume', mail: 'contact', email: 'contact', me: 'about', work: 'projects', bin: 'recycle', draw: 'paint', notes: 'notepad' };
      const id = alias[t] || t;
      const valid = ['about', 'resume', 'projects', 'browser', 'contact', 'music', 'notepad', 'recycle', 'paint', 'games', 'guestbook', 'mines', 'solitaire', 'pinball', 'snake', 'inbox', 'reversi', 'typer'];
      if (valid.includes(id)) {
        print(`Launching ${id}...`, 'tm-green');
        ctx.openApp(id);
      } else {
        print(`open: unknown target '${t}'. Try: resume, projects, about, contact, cicd, drone, ssh, snake, mines.`, 'tm-red');
      }
    }

    function cmdPing(arg) {
      const host = (arg || 'sharath.xp').trim().split(/\s+/)[0];
      setBusy(true);
      print(`PING ${host} (10.0.10.7): 56 data bytes`, 'tm-white');
      const rtts = [11.4, 9.8, 12.1, 10.2];
      rtts.forEach((ms, i) => {
        later(() => {
          print(`64 bytes from ${host}: icmp_seq=${i} ttl=64 time=${ms} ms`, 'tm-green');
          if (i === rtts.length - 1) {
            later(() => {
              print(`--- ${host} ping statistics ---`, 'tm-white');
              print('4 packets transmitted, 4 received, 0% packet loss, time 3012ms', 'tm-cyan');
              print('rtt min/avg/max = 9.8/10.9/12.1 ms', 'tm-dim');
              setBusy(false);
            }, 300);
          }
        }, 380 * (i + 1));
      });
    }

    function cmdNmap(arg) {
      const host = (arg || 'sharath.xp').trim().split(/\s+/)[0];
      setBusy(true);
      print(`Starting Nmap 7.95 ( https://nmap.org )`, 'tm-white');
      later(() => print(`Nmap scan report for ${host} (10.0.10.7)`, 'tm-cyan'), 320);
      later(() => print('Host is up (0.010s latency).', 'tm-green'), 620);
      later(() => print('PORT      STATE  SERVICE      PORTFOLIO-MODULE', 'tm-amber tm-bold'), 920);
      const ports = [
        ['22/tcp', 'open', 'ssh', 'Secure Remote Access (RSA)'],
        ['80/tcp', 'open', 'http', 'About Me'],
        ['443/tcp', 'open', 'https', 'My Projects (CI/CD, Drone, SSH)'],
        ['3000/tcp', 'open', 'jenkins', 'CI/CD Pipeline'],
        ['8080/tcp', 'open', 'http-alt', 'My Resume (PDF / Print)'],
        ['9000/tcp', 'open', 'smtp', 'Contact Me'],
      ];
      ports.forEach(([p, st, sv, mod], i) => {
        later(() => {
          printRich([
            { cls: 'tm-green', text: `  ${p.padEnd(8)} ` },
            { cls: 'tm-cyan', text: `${st.padEnd(6)} ` },
            { cls: 'tm-white', text: `${sv.padEnd(12)} ` },
            { cls: 'tm-dim', text: mod },
          ]);
        }, 1100 + i * 200);
      });
      later(() => {
        print('Nmap done: 1 IP address (1 host up) scanned in 2.34 seconds.', 'tm-white');
        setBusy(false);
      }, 1100 + ports.length * 200 + 250);
    }

    function cmdSsh(arg) {
      const target = (arg || 'root@sharath.xp').trim();
      print(`Connecting to ${target} on port 22...`, 'tm-dim');
      print("The authenticity of host 'sharath.xp (10.0.10.7)' can't be established.", 'tm-white');
      print('RSA key fingerprint is SHA256:444-SHARATH-VLAN10-HARDENED-SSH.', 'tm-cyan');
      print(`${target}: Permission denied (publickey).`, 'tm-red tm-bold');
      print('Good news: Telnet is disabled and RSA key auth is enforced!', 'tm-green');
    }

    function cmdIfconfig() {
      print('eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500', 'tm-green tm-bold');
      print('        inet 10.0.10.7  netmask 255.255.255.0  broadcast 10.0.10.255', 'tm-white');
      print('        vlan 10 (DEVOPS-LAB)  routing: OSPF area 0  ssh: ENABLED', 'tm-cyan');
      print('docker0: flags=4099<UP,BROADCAST,MULTICAST>  mtu 1500', 'tm-blue tm-bold');
      print('        inet 172.17.0.1  netmask 255.255.0.0  containers: jenkins, web-app, k8s', 'tm-white');
    }

    function cmdNeofetch() {
      const lines = [
        ['   ██████╗ ██╗  ██╗', 'sharath@sharath-xp'],
        ['  ██╔════╝ ╚██╗██╔╝', '------------------'],
        ['  ╚█████╗   ╚███╔╝ ', 'OS: Sharath XP Professional'],
        ['   ╚═══██╗  ██╔██╗ ', 'Role: DevOps & Networking'],
        ['  ██████╔╝ ██╔╝ ██╗', 'Edu: B.E. AI & DS (2023-2027)'],
        ['  ╚═════╝  ╚═╝  ╚═╝', 'CGPA: 8.0 | SIET Tumkur'],
        ['                   ', 'Shell: sharath-sh 2.0'],
        ['                   ', 'Stack: Docker · Jenkins · K8s'],
      ];
      lines.forEach(([art, info], i) => {
        printRich([
          { cls: 'tm-cyan tm-bold', text: art + '   ' },
          { cls: i === 0 ? 'tm-green tm-bold' : (i === 1 ? 'tm-dim' : 'tm-white'), text: info },
        ]);
      });
    }

    // ---- Matrix digital rain canvas
    function startMatrix() {
      root.classList.add('tm-in-matrix');
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const rect = root.getBoundingClientRect();
      const w = Math.max(200, Math.floor(rect.width));
      const hh = Math.max(150, Math.floor(rect.height));
      matrixCanvas.width = w * dpr;
      matrixCanvas.height = hh * dpr;
      const g = matrixCanvas.getContext('2d');
      g.scale(dpr, dpr);
      const fs = 14;
      const cols = Math.floor(w / fs);
      const drops = Array.from({ length: cols }, () => Math.random() * -30);
      const chars = '01アイウエオカキクケコSSHVLANOSPFK8SDOCKER';
      g.fillStyle = '#000';
      g.fillRect(0, 0, w, hh);

      const tick = () => {
        if (!root.classList.contains('tm-in-matrix') || !alive) return;
        g.fillStyle = 'rgba(0, 0, 0, 0.08)';
        g.fillRect(0, 0, w, hh);
        g.font = `bold ${fs}px Consolas, monospace`;
        for (let i = 0; i < cols; i++) {
          const ch = chars[Math.floor(Math.random() * chars.length)];
          const x = i * fs, y = drops[i] * fs;
          g.fillStyle = Math.random() > 0.92 ? '#c8ffda' : '#2bff6e';
          g.fillText(ch, x, y);
          if (y > hh && Math.random() > 0.975) drops[i] = 0;
          drops[i] += 0.65;
        }
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    }
    function stopMatrix() {
      root.classList.remove('tm-in-matrix');
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      if (!ctx.isMobile) requestAnimationFrame(() => input.focus({ preventScroll: true }));
    }

    function run(raw) {
      const line = String(raw || '').trim();
      printRich([{ cls: 'tm-green tm-bold', text: PROMPT }, { cls: 'tm-white', text: line }]);
      if (!line) return;
      hist.push(line);
      histIdx = hist.length;

      const sp = line.indexOf(' ');
      const cmd = (sp === -1 ? line : line.slice(0, sp)).toLowerCase();
      const arg = sp === -1 ? '' : line.slice(sp + 1).trim();

      switch (cmd) {
        case 'help': case '?': cmdHelp(); break;
        case 'whoami': case 'about': cmdWhoami(); break;
        case 'ls': case 'dir': cmdLs(); break;
        case 'cat': case 'type': cmdCat(arg); break;
        case 'projects': case 'work': cmdProjects(); break;
        case 'skills': cmdSkills(); break;
        case 'education': case 'edu': cmdEducation(); break;
        case 'certs': case 'certifications': cmdCerts(); break;
        case 'contact': cmdContact(); break;
        case 'open': case 'start': cmdOpen(arg); break;
        case 'ping': cmdPing(arg); break;
        case 'nmap': cmdNmap(arg); break;
        case 'ssh': cmdSsh(arg); break;
        case 'ifconfig': case 'ipconfig': case 'ip': cmdIfconfig(); break;
        case 'neofetch': cmdNeofetch(); break;
        case 'matrix': startMatrix(); break;
        case 'uname': print('SharathXP 2026.12 x86_64 GNU/DevOps', 'tm-cyan'); break;
        case 'pwd': print('/home/sharath', 'tm-white'); break;
        case 'date': print(new Date().toString(), 'tm-white'); break;
        case 'echo': print(arg, 'tm-white'); break;
        case 'history': hist.forEach((hItem, i) => print(`  ${String(i + 1).padStart(2)}  ${hItem}`, 'tm-dim')); break;
        case 'sudo': print('Nice try. Only Sharath has sudo privileges on this host.', 'tm-red'); break;
        case 'clear': case 'cls': out.textContent = ''; break;
        case 'exit': case 'quit': ctx.close(); break;
        default:
          print(`'${cmd}' is not recognized as an internal or external command.`, 'tm-red');
          print("Type 'help' to see available commands.", 'tm-dim');
      }
      scrollBottom();
    }

    // ---- Events
    bag.on(promptRow, 'submit', (e) => {
      e.preventDefault();
      if (busy) return;
      const v = input.value;
      input.value = '';
      run(v);
    });
    bag.on(screen, 'click', (e) => {
      if (e.target.closest('button')) return;
      if (window.getSelection && window.getSelection().toString()) return;
      input.focus();
    });
    bag.on(matrixCanvas, 'click', stopMatrix);
    bag.on(root, 'keydown', (e) => {
      if (root.classList.contains('tm-in-matrix')) {
        e.preventDefault();
        stopMatrix();
        return;
      }
      if (e.key === 'ArrowUp' && hist.length) {
        e.preventDefault();
        histIdx = Math.max(0, histIdx - 1);
        input.value = hist[histIdx] || '';
      } else if (e.key === 'ArrowDown' && hist.length) {
        e.preventDefault();
        histIdx = Math.min(hist.length, histIdx + 1);
        input.value = hist[histIdx] || '';
      } else if (e.key === 'Tab') {
        e.preventDefault();
        const cur = input.value.trim().toLowerCase();
        if (!cur) return;
        const match = ALL_CMDS.find((c) => c.startsWith(cur));
        if (match) input.value = match;
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'l') {
        e.preventDefault();
        out.textContent = '';
      }
    });

    banner();
    ctx.site.then((s) => { if (alive && s) site = s; }).catch(() => {});
    if (!ctx.isMobile) requestAnimationFrame(() => input.focus({ preventScroll: true }));

    return {
      unmount() {
        alive = false;
        clearTimers();
        stopMatrix();
        bag.dispose();
      },
      onFocus() {
        if (!ctx.isMobile && !busy && !root.classList.contains('tm-in-matrix')) {
          input.focus({ preventScroll: true });
        }
      },
    };
  },
};
