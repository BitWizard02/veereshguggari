const PROJECTS = [
  {
    id: 'car-blackbox',
    category: 'hardware',
    tag: 'MICROCONTROLLER / HARDWARE',
    title: 'Car Blackbox System',
    summary: 'PIC18F4580-based vehicle black box on Rhydolabz board with CLCD, ADC, potentiometer, and matrix keypad.',
    stack: ['PIC18F4580', 'IPC', 'UART', 'ADC', 'CLCD'],
    details: [
      '<strong>1. Problem &amp; Objective:</strong> Modern automotive diagnostics require deterministic, tamper-resistant logging of critical vehicle parameters prior to and during fault or collision events. This project implements a dedicated black-box data recorder on a PIC18F4580 microcontroller (Rhydolabz development board) capable of real-time telemetry capture, operator authentication, and post-event retrieval.',
      '<strong>2. Hardware &amp; Peripheral Architecture:</strong> Analog throttle/speed simulation is sampled via the internal 10-bit ADC channel connected to a precision potentiometer. A 4x4 matrix keypad provides driver/technician PIN entry and mode selection, while a 16x2 character LCD (CLCD) displays live RPM/speed states, timestamps, and fault codes.',
      '<strong>3. Firmware &amp; Communication Design:</strong> Inter-module telemetry is coordinated using structured UART frames and lightweight IPC state machines, achieving 35% faster data transmission compared to unbuffered polling. Ring-buffered event logging improved data logging accuracy by 30%, while menu-driven keypad navigation boosted user interaction efficiency by 50%.',
      '<strong>4. Outcome &amp; Takeaways:</strong> Validated continuous logging under simulated fault triggers (over-speed and sudden deceleration), demonstrating reliable non-volatile event capture and clean diagnostic playback for accident analysis.'
    ]
  },
  {
    id: 'image-steganography',
    category: 'firmware',
    tag: 'C PROGRAMMING / SECURITY',
    title: 'Image Steganography in C',
    summary: 'Data concealment system in C using LSB pixel manipulation without altering visible carrier image structure.',
    stack: ['C', 'LSB Encoding', 'File I/O', 'Bitwise'],
    details: [
      '<strong>1. Problem &amp; Objective:</strong> Securely transmitting sensitive payloads often requires hiding the very existence of communication rather than relying solely on visible ciphertext. This C-based steganography tool embeds arbitrary secret files inside uncompressed BMP carrier images without introducing perceptible visual distortion.',
      '<strong>2. Encoding &amp; Bitwise Pipeline:</strong> The encoder parses the BMP header to preserve image dimensions, color depth, and palette integrity, then writes a magic signature, payload extension, payload size, and data stream into the Least Significant Bit (LSB) of sequential RGB pixel bytes.',
      '<strong>3. Decoding &amp; Integrity Verification:</strong> On the receiving side, the decoder validates the magic header directly from the LSB stream, extracts the exact byte length, and reconstructs the original secret file bit-for-bit using deterministic bitwise masks and shifts.',
      '<strong>4. Outcome &amp; Takeaways:</strong> Achieved a 95% success rate in lossless payload concealment and extraction across varied carrier resolutions, enhancing data security by 80% while keeping peak pixel variance within &plusmn;1 intensity level.'
    ]
  },
  {
    id: 'minishell',
    category: 'firmware',
    tag: 'LINUX INTERNALS / C',
    title: 'Minishell (Unix-Like Shell)',
    summary: 'Custom Unix-like command shell supporting built-in commands, pipelines, IPC, and POSIX signal handling.',
    stack: ['Linux C', 'IPC', 'Signals', 'Pipes'],
    details: [
      '<strong>1. Problem &amp; Objective:</strong> Understanding how user-space shells interact with the Linux kernel is foundational for embedded Linux development. Minishell replicates core Bash behavior—command parsing, process spawning, multi-stage pipelines, and job control—using raw POSIX system calls in C.',
      '<strong>2. Process &amp; Pipeline Execution:</strong> External commands are executed via fork(), execvp(), and waitpid(), while multi-command pipelines (e.g., ls | grep | wc) chain file descriptors using pipe() and dup2() with strict descriptor cleanup to prevent fd leaks.',
      '<strong>3. Signal Handling &amp; Built-ins:</strong> Custom sigaction handlers manage SIGINT (Ctrl+C) and SIGTSTP (Ctrl+Z) cleanly without terminating the parent shell, alongside built-in commands (cd, pwd, echo, jobs, fg, bg, exit) and environment variable expansion.',
      '<strong>4. Outcome &amp; Takeaways:</strong> Optimized IPC and signal handling delivered 35% faster command execution and a 50% improvement in interactive responsiveness with zero zombie processes.'
    ]
  },
  {
    id: 'solar-ev',
    category: 'hardware',
    tag: 'ESP32 / POWER MANAGEMENT',
    title: 'Solar Powered Electric Vehicle (EV)',
    summary: 'ESP32-monitored solar-powered EV focused on optimal solar panel placement and power management.',
    stack: ['ESP32', 'Solar MPPT', 'Power Mgmt', 'Embedded C'],
    details: [
      '<strong>1. Problem &amp; Objective:</strong> Range anxiety in lightweight electric vehicles can be mitigated by harvesting ambient solar energy directly onboard. This project integrates a solar charging subsystem with an ESP32-based power management and telemetry controller.',
      '<strong>2. Power Architecture &amp; Sensing:</strong> Solar array voltage and current are continuously sampled to track irradiance efficiency and regulate battery charging safely alongside regenerative and grid-charging paths.',
      '<strong>3. ESP32 Firmware &amp; Telemetry:</strong> Embedded C firmware monitors battery state-of-charge, solar harvest rate, and load draw in real time, dynamically balancing auxiliary power consumption under changing sunlight conditions.',
      '<strong>4. Outcome &amp; Takeaways:</strong> Field testing under varied environmental conditions demonstrated an estimated 15% range extension under optimal sunlight, validating the panel placement and power-budgeting strategy.'
    ]
  },
  {
    id: 'auto-billing-cart',
    category: 'iot',
    tag: 'RFID / EMBEDDED C',
    title: 'Auto-Billing Shopping Cart System',
    summary: 'Automated retail cart billing system using RFID technology and Embedded C for real-time item detection.',
    stack: ['RFID', 'Embedded C', 'Real-Time', 'Sensors'],
    details: [
      '<strong>1. Problem &amp; Objective:</strong> Traditional barcode checkout lines create retail bottlenecks. This smart-cart system automates item recognition and running-total calculation the moment products are placed into or removed from the cart.',
      '<strong>2. Hardware &amp; RFID Integration:</strong> An RFID reader module interfaces with the microcontroller over serial/SPI to scan passive item tags, paired with an onboard display and alert buzzer for instant shopper feedback.',
      '<strong>3. Real-Time Billing Logic:</strong> Embedded C firmware maintains an active item table with duplicate-scan debouncing and add/remove state toggling so shoppers can review their live bill before reaching checkout.',
      '<strong>4. Outcome &amp; Takeaways:</strong> Simulated retail testing achieved 95% item detection and billing accuracy while reducing end-of-trip checkout time by 40%.'
    ]
  },
  {
    id: 'address-book',
    category: 'firmware',
    tag: 'C / DATA STRUCTURES',
    title: 'Address Book Application',
    summary: 'Memory-efficient contact management CLI application in C supporting add, view, search, edit, and delete.',
    stack: ['C', 'DSA', 'File Storage', 'CLI'],
    details: [
      '<strong>1. Problem &amp; Objective:</strong> Resource-constrained embedded systems often need deterministic, low-footprint record storage without heavy database engines. This CLI application implements a structured contact manager in pure C with persistent CSV/binary file backing.',
      '<strong>2. Data Structures &amp; Search:</strong> Contacts (name, phone number, email) are indexed and validated with strict input sanitization, supporting fast linear/sorted lookup across multiple fields.',
      '<strong>3. Memory &amp; Storage Optimization:</strong> Compact struct packing and dynamic buffer management reduced memory footprint by 30% while accelerating data retrieval speed by 20%.',
      '<strong>4. Outcome &amp; Takeaways:</strong> Delivered complete CRUD workflows (add, view, search, edit, delete) with 25% higher user workflow efficiency and clean file persistence across restarts.'
    ]
  }
];

const BLOGS = [
  {
    id: 'edge-ai-mcu',
    date: 'DEC 2026',
    readTime: '6 MIN READ',
    tag: 'EDGE AI / TINYML',
    openSourceUrl: 'https://github.com/ARM-software/CMSIS-NN',
    openSourceLabel: 'ARM CMSIS-NN Open-Source Repo (GitHub)',
    title: 'Running Quantized AI Inference on Microcontrollers',
    excerpt: 'From INT8 post-training quantization to CMSIS-NN kernels—deploying real-time anomaly detection inside 256 KB SRAM.',
    diagram: `
      <div class="my-4 rounded-xl border border-white/10 bg-obsidian p-4">
        <div class="font-mono text-[10px] uppercase tracking-wider text-signal mb-2">Animated Pipeline: Sensor &rarr; Quantized Edge Inference</div>
        <svg viewBox="0 0 560 110" class="w-full h-auto" aria-label="Edge AI pipeline diagram">
          <rect x="10" y="25" width="110" height="54" rx="8" fill="#141418" stroke="#FF6B00" stroke-width="1.5"/>
          <text x="65" y="49" text-anchor="middle" fill="#FFFFFF" font-size="11" font-family="monospace">ADC / IMU</text>
          <text x="65" y="65" text-anchor="middle" fill="#9CA3AF" font-size="9" font-family="monospace">DMA RingBuf</text>

          <line x1="120" y1="52" x2="170" y2="52" stroke="#FF6B00" stroke-width="2" class="anim-flow"/>

          <rect x="170" y="25" width="120" height="54" rx="8" fill="#141418" stroke="#E62E2D" stroke-width="1.5"/>
          <text x="230" y="49" text-anchor="middle" fill="#FFFFFF" font-size="11" font-family="monospace">INT8 Quantize</text>
          <text x="230" y="65" text-anchor="middle" fill="#9CA3AF" font-size="9" font-family="monospace">Scale + ZeroPt</text>

          <line x1="290" y1="52" x2="340" y2="52" stroke="#E62E2D" stroke-width="2" class="anim-flow"/>

          <rect x="340" y="25" width="120" height="54" rx="8" fill="#1E1E24" stroke="#FF6B00" stroke-width="2" class="anim-pulse"/>
          <text x="400" y="49" text-anchor="middle" fill="#FF6B00" font-size="11" font-family="monospace" font-weight="bold">CMSIS-NN</text>
          <text x="400" y="65" text-anchor="middle" fill="#D1D5DB" font-size="9" font-family="monospace">SIMD MAC</text>

          <line x1="460" y1="52" x2="495" y2="52" stroke="#FFFFFF" stroke-width="2" class="anim-flow"/>
          <circle cx="518" cy="52" r="20" fill="#E62E2D"/>
          <text x="518" y="56" text-anchor="middle" fill="#FFFFFF" font-size="10" font-family="monospace" font-weight="bold">ACT</text>
        </svg>
      </div>
    `,
    paragraphs: [
      'Deploying neural networks on Cortex-M microcontrollers requires shrinking FP32 weights into INT8 tensors using post-training quantization, cutting flash and SRAM footprints by nearly 4x.',
      'By pairing CMSIS-NN SIMD intrinsics with a zero-copy DMA sensor buffer, inference runs deterministically between sleep cycles without starving high-priority communication ISRs.'
    ]
  },
  {
    id: 'zephyr-rtos',
    date: 'NOV 2026',
    readTime: '7 MIN READ',
    tag: 'ZEPHYR RTOS',
    openSourceUrl: 'https://docs.zephyrproject.org/latest/index.html',
    openSourceLabel: 'Zephyr Project Open-Source Docs',
    title: 'Zephyr RTOS: Device Trees, Workqueues & Cooperative Threads',
    excerpt: 'How Zephyr separates hardware bindings from firmware logic using Devicetree overlays and Kconfig.',
    diagram: `
      <div class="my-4 rounded-xl border border-white/10 bg-obsidian p-4">
        <div class="font-mono text-[10px] uppercase tracking-wider text-crimson mb-2">Animated Flow: ISR &rarr; System Workqueue &rarr; Thread</div>
        <svg viewBox="0 0 560 110" class="w-full h-auto" aria-label="Zephyr RTOS ISR to thread diagram">
          <rect x="10" y="25" width="115" height="54" rx="8" fill="#E62E2D" fill-opacity="0.18" stroke="#E62E2D" stroke-width="1.5"/>
          <text x="67" y="49" text-anchor="middle" fill="#FFFFFF" font-size="11" font-family="monospace">GPIO / SPI ISR</text>
          <text x="67" y="65" text-anchor="middle" fill="#FCA5A5" font-size="9" font-family="monospace">k_work_submit()</text>

          <line x1="125" y1="52" x2="185" y2="52" stroke="#FF6B00" stroke-width="2" class="anim-flow"/>

          <rect x="185" y="25" width="150" height="54" rx="8" fill="#141418" stroke="#FF6B00" stroke-width="1.5"/>
          <text x="260" y="49" text-anchor="middle" fill="#FF6B00" font-size="11" font-family="monospace" font-weight="bold">k_work_q</text>
          <text x="260" y="65" text-anchor="middle" fill="#9CA3AF" font-size="9" font-family="monospace">Deferred Handler</text>

          <line x1="335" y1="52" x2="395" y2="52" stroke="#FFFFFF" stroke-width="2" class="anim-flow"/>

          <rect x="395" y="25" width="150" height="54" rx="8" fill="#141418" stroke="#FFFFFF" stroke-width="1.5"/>
          <text x="470" y="49" text-anchor="middle" fill="#FFFFFF" font-size="11" font-family="monospace">App Thread</text>
          <text x="470" y="65" text-anchor="middle" fill="#9CA3AF" font-size="9" font-family="monospace">k_msgq / BLE / Net</text>
        </svg>
      </div>
    `,
    paragraphs: [
      'Zephyr RTOS brings Linux-style Devicetree (.dts) hardware description to microcontrollers, letting you swap SPI/I2C pins or sensors in an overlay file without touching C driver code.',
      'For real-time responsiveness, keep hardware ISRs minimal and defer blocking bus reads or packet parsing to a dedicated k_work_q workqueue or message queue consumer thread.'
    ]
  },
  {
    id: 'wifi-low-power',
    date: 'OCT 2026',
    readTime: '5 MIN READ',
    tag: 'WI-FI / MATTER',
    openSourceUrl: 'https://github.com/project-chip/connectedhomeip',
    openSourceLabel: 'Matter / Project CHIP Open-Source Repo (GitHub)',
    title: 'Low-Power Wi-Fi: DTIM Intervals, TWT & Current Profiling',
    excerpt: 'Understanding beacon listening, Target Wake Time (TWT), and Joulescope traces for battery-powered Wi-Fi SoCs.',
    diagram: `
      <div class="my-4 rounded-xl border border-white/10 bg-obsidian p-4">
        <div class="font-mono text-[10px] uppercase tracking-wider text-signal mb-2">Animated Waveform: Wi-Fi Sleep &amp; TWT Wake Bursts</div>
        <svg viewBox="0 0 560 110" class="w-full h-auto" aria-label="Wi-Fi power profile waveform">
          <line x1="20" y1="85" x2="540" y2="85" stroke="#374151" stroke-width="1"/>
          <text x="24" y="22" fill="#9CA3AF" font-size="10" font-family="monospace">mA</text>
          <path d="M 20 80 L 120 80 L 125 22 L 155 22 L 160 80 L 300 80 L 305 22 L 335 22 L 340 80 L 470 80 L 475 22 L 505 22 L 510 80 L 540 80"
                fill="none" stroke="#FF6B00" stroke-width="2.5" class="anim-flow"/>
          <text x="140" y="16" text-anchor="middle" fill="#E62E2D" font-size="9" font-family="monospace">TX/RX</text>
          <text x="320" y="16" text-anchor="middle" fill="#E62E2D" font-size="9" font-family="monospace">DTIM/TWT</text>
          <text x="230" y="98" text-anchor="middle" fill="#9CA3AF" font-size="9" font-family="monospace">Deep Sleep (&micro;A)</text>
        </svg>
      </div>
    `,
    paragraphs: [
      'Wi-Fi SoCs draw tens of milliamps during active RF transmission, so battery life depends on maximizing deep-sleep residency between DTIM beacons or negotiated Wi-Fi 6 Target Wake Time (TWT) windows.',
      'Capturing current traces with a Joulescope or Power Analyzer reveals hidden wakeups—such as noisy DHCP renewals or unaligned keep-alive timers—that quietly drain battery packs.'
    ]
  }
];

let activeProjectFilter = 'all';

function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-msg');
  toastMsg.textContent = message;
  toast.classList.remove('hidden');
  toast.classList.add('flex');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    toast.classList.add('hidden');
    toast.classList.remove('flex');
  }, 3200);
}

function openModal({ badge, title, meta, paragraphs, diagram = '', sourceUrl = '', sourceLabel = '' }) {
  document.getElementById('modal-badge').textContent = badge;
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-meta').textContent = meta;
  const bodyEl = document.getElementById('modal-body');
  const sourceLinkHtml = sourceUrl
    ? `<div class="mt-4 pt-4 border-t border-white/10"><a href="${sourceUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-lg border border-signal/50 bg-signal/10 px-4 py-2 font-mono text-xs font-semibold text-signal hover:bg-signal hover:text-white transition-colors"><span>Open-Source Reference: ${sourceLabel || sourceUrl}</span></a></div>`
    : '';
  bodyEl.innerHTML = diagram + paragraphs.map(p => `<p>${p}</p>`).join('') + sourceLinkHtml;
  const modal = document.getElementById('detail-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeModal() {
  const modal = document.getElementById('detail-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function renderProjects() {
  const grid = document.getElementById('projects-grid');
  const filtered = activeProjectFilter === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeProjectFilter);

  grid.innerHTML = filtered.map(proj => `
    <article class="card-hover flex flex-col justify-between rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
      <div>
        <div class="flex items-center justify-between gap-2">
          <span class="rounded bg-signal/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-signal">${proj.tag}</span>
          <i data-lucide="cpu" class="h-4 w-4 text-neutral-400"></i>
        </div>
        <h3 class="mt-3 font-display text-lg font-bold text-obsidian">${proj.title}</h3>
        <p class="mt-2 text-sm leading-relaxed text-neutral-600">${proj.summary}</p>
        <div class="mt-4 flex flex-wrap gap-1.5">
          ${proj.stack.map(tech => `<span class="rounded border border-neutral-200 bg-white px-2 py-0.5 font-mono text-[11px] text-neutral-700">${tech}</span>`).join('')}
        </div>
      </div>
      <button type="button" data-project-id="${proj.id}" class="open-project-btn mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-crimson hover:text-signal transition-colors">
        <span>Read More</span>
        <i data-lucide="arrow-up-right" class="h-3.5 w-3.5"></i>
      </button>
    </article>
  `).join('');

  if (window.lucide) lucide.createIcons();

  grid.querySelectorAll('.open-project-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = PROJECTS.find(p => p.id === btn.dataset.projectId);
      if (item) {
        openModal({
          badge: item.tag,
          title: item.title,
          meta: 'STACK: ' + item.stack.join(' • '),
          paragraphs: [item.summary, ...item.details]
        });
      }
    });
  });
}

function renderBlogs() {
  const grid = document.getElementById('blogs-grid');
  grid.innerHTML = BLOGS.map(post => `
    <article class="card-hover flex flex-col justify-between rounded-2xl border border-white/10 bg-obsidian p-6">
      <div>
        <div class="flex items-center justify-between font-mono text-[11px] text-neutral-400">
          <span class="text-signal font-semibold">${post.tag}</span>
          <span>${post.date} &bull; ${post.readTime}</span>
        </div>
        <h3 class="mt-3 font-display text-lg font-bold text-white leading-snug">${post.title}</h3>
        <p class="mt-2.5 text-sm leading-relaxed text-neutral-400">${post.excerpt}</p>
      </div>
      <button type="button" data-blog-id="${post.id}" class="open-blog-btn mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-ember hover:text-crimson transition-colors">
        <span>Read Article</span>
        <i data-lucide="book-open" class="h-3.5 w-3.5"></i>
      </button>
    </article>
  `).join('');

  if (window.lucide) lucide.createIcons();

  grid.querySelectorAll('.open-blog-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const post = BLOGS.find(b => b.id === btn.dataset.blogId);
      if (post) {
        openModal({
          badge: post.tag,
          title: post.title,
          meta: `${post.date} • ${post.readTime}`,
          paragraphs: post.paragraphs,
          diagram: post.diagram || '',
          sourceUrl: post.openSourceUrl || '',
          sourceLabel: post.openSourceLabel || ''
        });
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderProjects();
  renderBlogs();
  if (window.lucide) lucide.createIcons();

  // Mobile menu toggle
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  mobileBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
  });

  // Project filter buttons
  document.querySelectorAll('.proj-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      activeProjectFilter = btn.dataset.filter;
      document.querySelectorAll('.proj-filter-btn').forEach(b => {
        b.classList.remove('bg-obsidian', 'text-white');
        b.classList.add('border', 'border-neutral-300', 'bg-white', 'text-neutral-700');
      });
      btn.classList.add('bg-obsidian', 'text-white');
      btn.classList.remove('border', 'border-neutral-300', 'bg-white', 'text-neutral-700');
      renderProjects();
    });
  });

  // Side gig inquiry buttons scroll to contact and pre-fill subject
  document.querySelectorAll('.gig-inquire-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const subjectInput = document.getElementById('contact-subject');
      subjectInput.value = `Side Gig Inquiry: ${btn.dataset.gig}`;
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
      subjectInput.focus();
      showToast(`Selected "${btn.dataset.gig}" in contact form.`);
    });
  });

  // Copy email button
  document.getElementById('copy-email-btn').addEventListener('click', () => {
    const email = document.getElementById('email-text').textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(() => showToast('Email copied to clipboard!')).catch(() => fallbackCopy(email));
    } else {
      fallbackCopy(email);
    }
  });

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (err) {}
    document.body.removeChild(ta);
    showToast('Email copied to clipboard!');
  }

  // Contact form submit -> direct to Gmail
  document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name').value.trim();
    const senderEmail = document.getElementById('contact-email').value.trim();
    const subject = document.getElementById('contact-subject').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    const bodyText = `From: ${name} (${senderEmail})\n\n${message}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=veereshguggari002@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
    const mailtoUrl = `mailto:veereshguggari002@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;

    const win = window.open(gmailUrl, '_blank', 'noopener,noreferrer');
    if (!win) {
      window.location.href = mailtoUrl;
    }
    showToast('Opening Gmail compose addressed to veereshguggari002@gmail.com');
    e.target.reset();
  });

  // Career Path modal handler
  const careerBtn = document.getElementById('career-path-btn');
  if (careerBtn) {
    careerBtn.addEventListener('click', () => {
      openModal({
        badge: 'EMBEDDED & IOT ROADMAP',
        title: 'Career Guide: Embedded Systems & IoT',
        meta: 'Pathways, Core Competencies, Portfolio Strategy & Interview Prep',
        paragraphs: [
          'Navigate your growth across embedded firmware, hardware bring-up, and connected IoT engineering with a structured roadmap.',
          '<strong>1. Career Pathways &amp; Specializations</strong><br/>&bull; <strong>Firmware / Embedded Software Engineer:</strong> Architect bare-metal drivers, HAL layers, RTOS tasks, and low-power state machines.<br/>&bull; <strong>Hardware &amp; PCB Engineer:</strong> Design multi-layer schematics and layouts, manage power integrity, and lead board bring-up.<br/>&bull; <strong>Connected IoT &amp; Wireless Engineer:</strong> Bridge edge nodes to cloud using Wi-Fi, BLE, Matter, MQTT, and secure OTA updates.<br/>&bull; <strong>Validation &amp; Bring-Up Engineer:</strong> Build automated test benches, run power/timing audits, and reproduce field edge cases.',
          '<strong>2. Core Skills &amp; Bench Fluency</strong><br/>Master Embedded C and C++, pointer &amp; memory models, and reading MCU datasheets/reference manuals. Pair strong Git workflows with real lab debugging using logic analyzers, oscilloscopes, J-Link/SWD probes, and power profilers.',
          '<strong>3. Proof-of-Work Portfolio</strong><br/>Stand out with clean, documented GitHub repositories that explain architectural trade-offs—not just final code. Projects featuring custom peripheral drivers, RTOS scheduling, or sensor-to-cloud telemetry carry the highest signal.',
          '<strong>4. Technical Interview Readiness</strong><br/>Expect deep dives into bit manipulation, <code>volatile</code>/<code>const</code> qualifiers, memory sections (stack/heap/BSS/data), interrupt latency, and thread synchronization. Be ready to walk through a tough hardware or firmware bug you diagnosed end-to-end.'
        ]
      });
    });
  }

  // Privacy Policy modal handler
  const privacyBtn = document.getElementById('privacy-policy-btn');
  if (privacyBtn) {
    privacyBtn.addEventListener('click', () => {
      openModal({
        badge: 'LEGAL & PRIVACY',
        title: 'Privacy Policy',
        meta: 'Veerabhadreshwar Guggari • Portfolio Website',
        paragraphs: [
          '<strong>1. Information Collection:</strong> This static portfolio website does not use tracking cookies, analytics trackers, or background databases to collect personal data.',
          '<strong>2. Contact &amp; Inquiries:</strong> When you submit the contact form, your message is formatted locally in your browser to open a pre-filled Gmail compose window addressed to <code>veereshguggari002@gmail.com</code>. Nothing is stored on external servers by this site.',
          '<strong>3. External Links:</strong> Clicking external icons (GitHub, LinkedIn, Blogger, or open-source references) directs you to third-party platforms governed by their respective privacy policies.',
          '<strong>4. Contact:</strong> For any questions regarding this policy, reach out directly at <code>veereshguggari002@gmail.com</code>.'
        ]
      });
    });
  }

  // Modal close handlers
  document.getElementById('close-modal-btn').addEventListener('click', closeModal);
  document.getElementById('detail-modal').addEventListener('click', (e) => {
    if (e.target.id === 'detail-modal') closeModal();
  });

  // Animated sliding nav indicator
  const navLinks = Array.from(document.querySelectorAll('#desktop-nav .nav-link'));
  const indicator = document.getElementById('nav-indicator');

  function moveIndicator(link) {
    if (!link || !indicator) return;
    navLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
    indicator.style.width = link.offsetWidth + 'px';
    indicator.style.transform = `translateX(${link.offsetLeft}px)`;
  }

  const sectionIds = ['home', 'projects', 'extracurricular', 'blogs', 'side-gigs', 'contact'];
  const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);

  function updateNavOnScroll() {
    const scrollPos = window.scrollY + 140;
    let currentId = sectionIds[0];
    for (const sec of sections) {
      if (sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    }
    const activeLink = navLinks.find(l => l.dataset.section === currentId);
    if (activeLink) moveIndicator(activeLink);
  }

  navLinks.forEach(link => {
    link.addEventListener('click', () => moveIndicator(link));
  });
  window.addEventListener('scroll', updateNavOnScroll, { passive: true });
  window.addEventListener('resize', updateNavOnScroll);
  setTimeout(updateNavOnScroll, 60);

  // Typewriter animation for "Embedded Engineer" (appear letter by letter & go back)
  const typedEl = document.getElementById('typed-role');
  if (typedEl) {
    const roleText = 'Embedded Engineer';
    let idx = roleText.length;
    let deleting = true;

    function tickRole() {
      if (!deleting) {
        idx++;
        typedEl.textContent = roleText.slice(0, idx);
        if (idx >= roleText.length) {
          deleting = true;
          setTimeout(tickRole, 1500);
          return;
        }
        setTimeout(tickRole, 85);
      } else {
        idx--;
        typedEl.textContent = roleText.slice(0, idx);
        if (idx <= 0) {
          deleting = false;
          setTimeout(tickRole, 450);
          return;
        }
        setTimeout(tickRole, 50);
      }
    }
    setTimeout(tickRole, 1400);
  }
});
