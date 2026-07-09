// --- Synthex Techs Future Software Factory Scripts ---

// Global mouse tracking variables
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let dotX = mouseX, dotY = mouseY;
let glowX = mouseX, glowY = mouseY;

// 1. Global Animated Background (Particles)
const canvas = document.getElementById('global-canvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  
  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  
  window.addEventListener('resize', resize);
  resize();

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.8;
      this.vy = (Math.random() - 0.5) * 0.8;
      this.radius = Math.random() * 2 + 1.5;
    }
    
    update() {
      this.x += this.vx;
      this.y += this.vy;
      
      // Add slight mouse interaction
      if (typeof mouseX !== 'undefined' && typeof mouseY !== 'undefined') {
        const dx = mouseX - this.x;
        const dy = mouseY - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          this.x -= dx * 0.02;
          this.y -= dy * 0.02;
        }
      }
      
      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;
    }
    
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(250, 204, 21, 0.6)'; // Yellow particles
      ctx.fill();
    }
  }
  
  for (let i = 0; i < 100; i++) {
    particles.push(new Particle());
  }
  
  function animateCanvas() {
    ctx.clearRect(0, 0, width, height);
    
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
      
      for (let j = i; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 150) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(59, 130, 246, ${1 - dist / 150})`; // Blue lines
          ctx.lineWidth = 1;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animateCanvas);
  }
  
  animateCanvas();
}


// 2. Custom Cursor Trailing
const cursorDot = document.getElementById('cursor-dot');
const cursorGlow = document.getElementById('cursor-glow');

if (cursorDot && cursorGlow) {
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Direct dot follow
    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`;
  });

  // Smooth trail for glow
  function animateCursor() {
    glowX += (mouseX - glowX) * 0.15;
    glowY += (mouseY - glowY) * 0.15;
    
    cursorGlow.style.left = `${glowX}px`;
    cursorGlow.style.top = `${glowY}px`;
    
    requestAnimationFrame(animateCursor);
  }
  animateCursor();
  
  // Hover effects on interactive elements
  const interactiveElements = document.querySelectorAll('a, button, input, textarea, select, .services-menu-item, .builder-choice-btn, .outcome-card, .think-card, .portfolio-card, .industry-card');
  interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorDot.style.transform = 'translate(-50%, -50%) scale(1.5)';
      cursorDot.style.backgroundColor = 'var(--primary)';
      cursorGlow.style.width = '120px';
      cursorGlow.style.height = '120px';
      cursorGlow.style.background = 'radial-gradient(circle, var(--primary-glow) 0%, transparent 70%)';
    });
    el.addEventListener('mouseleave', () => {
      cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
      cursorDot.style.backgroundColor = 'var(--secondary)';
      cursorGlow.style.width = '300px';
      cursorGlow.style.height = '300px';
      cursorGlow.style.background = 'radial-gradient(circle, var(--secondary-glow) 0%, transparent 60%)';
    });
  });
}


// 3. Services Command Panel // Service Data Map matching PRD
const SERVICES_DATA = {
  saas: {
    title: 'CUSTOM SAAS DEVELOPMENT',
    desc: 'We architect cloud-native SaaS platforms designed for subscription businesses, internal operations, customer portals, and B2B software products. Every solution is optimized for security, performance, and future scalability.',
    bullets: ['✓ Multi-tenant Architecture', '✓ Authentication', '✓ Stripe Billing', '✓ Admin Dashboards', '✓ Analytics', '✓ API Integrations', '✓ User Management', '✓ Maintenance'],
    tech: ['Next.js', 'React', 'Node.js', 'PostgreSQL', 'AWS', 'Stripe', 'Supabase'],
    timeline: '8–12 Weeks'
  },
  ai: {
    title: 'AI SOFTWARE DEVELOPMENT',
    desc: 'Integrate artificial intelligence into existing products or build entirely new AI-native applications. From intelligent chat interfaces to automated document processing, we deliver practical AI solutions that solve real business problems.',
    bullets: ['✓ OpenAI Integration', '✓ Claude Integration', '✓ AI Assistants', '✓ LLM Applications', '✓ Vector Databases', '✓ AI Search', '✓ AI Analytics', '✓ Recommendation Engines'],
    tech: ['Python', 'LangChain', 'Pinecone', 'OpenAI', 'Claude', 'FastAPI'],
    timeline: '6–10 Weeks'
  },
  mobile: {
    title: 'MOBILE DEVELOPMENT',
    desc: 'Native-quality applications for Android and iOS with modern UI, offline capabilities, secure authentication, cloud synchronization, and continuous deployment.',
    bullets: ['✓ Cross-Platform Codebase', '✓ Offline Sync', '✓ Push Notifications', '✓ Native Performance', '✓ Secure Storage'],
    tech: ['Flutter', 'React Native', 'Firebase', 'Node.js', 'AWS'],
    timeline: '10–14 Weeks'
  },
  enterprise: {
    title: 'ENTERPRISE SOFTWARE',
    desc: 'Custom software designed specifically around your business operations rather than forcing your team to adapt to generic products.',
    bullets: ['✓ CRM Systems', '✓ ERP Platforms', '✓ HR Management', '✓ Inventory Control', '✓ Legacy Modernization'],
    tech: ['Next.js', 'Node.js', 'Enterprise PostgreSQL', 'Docker', 'AWS'],
    timeline: '4–6 Months'
  },
  automation: {
    title: 'AUTOMATION SYSTEMS',
    desc: 'Reduce repetitive manual work using intelligent workflows, document processing, API integrations, robotic process automation, and AI-powered assistants.',
    bullets: ['✓ Workflow Automation', '✓ RPA Bots', '✓ Data Pipelines', '✓ Zapier/Make APIs', '✓ Custom Scripts'],
    tech: ['Python', 'Node.js', 'AWS Lambda', 'REST APIs', 'Webhooks'],
    timeline: '4–8 Weeks'
  },
  cloud: {
    title: 'CLOUD INFRASTRUCTURE',
    desc: 'Design, deploy, and manage scalable cloud infrastructure that ensures your applications remain secure, fast, and highly available under any load.',
    bullets: ['✓ CI/CD Pipelines', '✓ Serverless Architecture', '✓ Database Scaling', '✓ Security Audits', '✓ 24/7 Monitoring'],
    tech: ['AWS', 'Docker', 'Vercel', 'Terraform', 'Kubernetes'],
    timeline: 'Ongoing / Retainer'
  }
};

const serviceItems = document.querySelectorAll('.services-menu-item');
const panelTitle = document.getElementById('console-service-title');
const panelDesc = document.getElementById('console-service-desc');
const panelBullets = document.getElementById('console-service-bullets');
const panelTech = document.getElementById('console-service-techs');
const panelTimeline = document.getElementById('console-service-timeline');

if (serviceItems.length > 0 && panelTitle) {
  serviceItems.forEach(item => {
    item.addEventListener('click', (e) => {
      serviceItems.forEach(i => i.classList.remove('active'));
      const target = e.currentTarget;
      target.classList.add('active');
      
      const serviceId = target.getAttribute('data-service');
      const data = SERVICES_DATA[serviceId];
      
      if (data) {
        const panelContent = document.getElementById('service-console-panel');
        if(panelContent) panelContent.style.opacity = '0';
        
        setTimeout(() => {
          panelTitle.textContent = data.title;
          panelDesc.textContent = data.desc;
          
          if(panelTimeline) panelTimeline.textContent = data.timeline;
          
          if(panelBullets) {
            panelBullets.innerHTML = data.bullets.map(b => `<li class="service-console-bullet-item"><span>${b}</span></li>`).join('');
          }
          if(panelTech) {
            panelTech.innerHTML = data.tech.map(t => `<span class="service-console-tech-tag">${t}</span>`).join('');
          }
          
          if(panelContent) panelContent.style.opacity = '1';
        }, 200);
      }
    });
  });
}


// 4. AI Blueprint Generator algorithms
const blueprintChoices = document.querySelectorAll('.builder-choice-btn');
const blueprintInput = document.getElementById('builder-prompt-input');
const generateBtn = document.getElementById('btn-builder-generate');
const blueprintResult = document.getElementById('builder-output-panel');
const resultTimeline = document.getElementById('out-timeline-val');
const resultStack = document.getElementById('out-stack-val');
const resultModules = document.getElementById('out-modules-list');
const processingConsole = document.getElementById('builder-processing-console');

let selectedType = 'saas';

if (blueprintChoices.length > 0 && generateBtn) {
  blueprintChoices.forEach(btn => {
    btn.addEventListener('click', (e) => {
      blueprintChoices.forEach(b => b.classList.remove('active'));
      const target = e.currentTarget;
      target.classList.add('active');
      selectedType = target.getAttribute('data-product');
    });
  });

  generateBtn.addEventListener('click', () => {
    const brief = blueprintInput.value.trim().toLowerCase();
    
    // Simulate generation delay
    generateBtn.innerHTML = 'Synthesizing Blueprint...';
    generateBtn.disabled = true;
    
    processingConsole.style.display = 'block';
    blueprintResult.style.display = 'none';
    
    setTimeout(() => {
      let timeline = '8-12 Weeks';
      let stack = ['React', 'Node.js', 'PostgreSQL'];
      let modules = ['Authentication', 'API Gateway', 'User Dashboard'];
      
      if (selectedType === 'mobile') {
        stack = ['React Native', 'Firebase', 'Node.js'];
        timeline = '10-14 Weeks';
        modules = ['Push Notifications', 'Offline Sync', 'Biometric Auth'];
      } else if (selectedType === 'ai') {
        stack = ['Python', 'FastAPI', 'React', 'OpenAI / LLMs'];
        timeline = '6-10 Weeks';
        modules = ['Vector Database', 'RAG Pipeline', 'Chat Interface'];
      } else if (selectedType === 'enterprise') {
        stack = ['Next.js', 'Java Spring', 'Kubernetes'];
        timeline = '16-24 Weeks';
        modules = ['RBAC Controls', 'Audit Logging', 'Legacy Migration Script'];
      }
      
      // Keyword overrides
      if (brief.includes('ecommerce') || brief.includes('shop') || brief.includes('store')) {
        stack.push('Stripe');
        modules.push('Payment Processing');
      }
      if (brief.includes('realtime') || brief.includes('chat') || brief.includes('live')) {
        stack.push('WebSockets');
        modules.push('Real-time Messaging');
      }
      if (brief.includes('complex') || brief.includes('massive')) {
        timeline = '20+ Weeks';
      }
      
      // Output results
      resultTimeline.textContent = timeline;
      resultStack.textContent = stack.join(', ');
      resultModules.innerHTML = modules.map(m => `<div class="output-module-item"><svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round"/></svg>${m}</div>`).join('');
      
      processingConsole.style.display = 'none';
      blueprintResult.style.display = 'block';
      
      // Reset button
      generateBtn.innerHTML = 'Generate Blueprint →';
      generateBtn.disabled = false;
      
    }, 1500);
  });
}


// 5. Scroll Reveals & Marquee (Intersection Observer)
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      observer.unobserve(entry.target); // Reveal only once
    }
  });
}, observerOptions);

const revealElements = document.querySelectorAll('.reveal');
revealElements.forEach(el => observer.observe(el));


// 6. Contact Form Submission
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = document.getElementById('form-submit');
    const originalText = btn.innerHTML;
    
    btn.innerHTML = 'Transmitting Data...';
    btn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
      btn.innerHTML = 'Transmission Received ✓';
      contactForm.reset();
      
      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.disabled = false;
      }, 3000);
    }, 1500);
  });
}
// 7. FAQ Accordion Logic
const faqItems = document.querySelectorAll('.faq-question');
if (faqItems.length > 0) {
  faqItems.forEach(item => {
    item.addEventListener('click', () => {
      const answer = item.nextElementSibling;
      const isOpen = answer.classList.contains('open');
      document.querySelectorAll('.faq-answer').forEach(a => a.classList.remove('open'));
      if (!isOpen) {
        answer.classList.add('open');
      }
    });
  });
}

// 8. Command Center Modal (Ctrl+K)
const cmdModal = document.getElementById('command-center-modal');
const cmdInput = document.getElementById('command-search-input');
const cmdTrigger = document.getElementById('btn-cmd-trigger');
const cmdItems = document.querySelectorAll('.command-item');

if (cmdModal && cmdInput) {
  function toggleCmdModal(forceOpen) {
    if (forceOpen === true || !cmdModal.classList.contains('open')) {
      cmdModal.classList.add('open');
      cmdInput.value = '';
      cmdInput.focus();
      filterCmds('');
    } else {
      cmdModal.classList.remove('open');
    }
  }

  function filterCmds(query) {
    const q = query.toLowerCase();
    cmdItems.forEach(item => {
      const text = item.textContent.toLowerCase();
      if (text.includes(q)) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      toggleCmdModal();
    }
    if (e.key === 'Escape' && cmdModal.classList.contains('open')) {
      toggleCmdModal(false);
    }
  });

  if (cmdTrigger) {
    cmdTrigger.addEventListener('click', () => toggleCmdModal(true));
  }

  cmdInput.addEventListener('input', (e) => {
    filterCmds(e.target.value);
  });

  cmdModal.addEventListener('click', (e) => {
    if (e.target === cmdModal) {
      toggleCmdModal(false);
    }
  });
  
  cmdItems.forEach(item => {
    item.addEventListener('click', () => {
      toggleCmdModal(false);
    });
  });
}
// --- 9. Interactive AI Agent Showcase Playground ---
const agentButtons = document.querySelectorAll('.agent-btn');
const chatHeaderName = document.getElementById('chat-active-agent-name');
const chatMessagesContainer = document.getElementById('chat-messages-container');
const chatUserInput = document.getElementById('chat-user-input');
const chatSendBtn = document.getElementById('chat-send-btn');

const AGENT_INTELLIGENCE = {
  support: {
    statusName: 'SupportAgent-V2 // ONLINE',
    welcome: 'Hello! I am SupportAgent-V2, a customized customer relations model. Ask me how I integrate with CRMs to qualification-route sales leads!',
    responses: [
      { keys: ['crm', 'lead', 'route', 'salesforce', 'hubspot'], reply: 'I integrate via secure API webhooks with HubSpot, Salesforce, and Zoho. When an inquiry comes in, I score it using semantic intent metrics and instantly assign it to tier-1, tier-2, or direct-sales channels.' },
      { keys: ['cost', 'price', 'pricing'], reply: 'Custom customer-relations agents typically take 4-6 weeks to calibrate. Setting up pipelines starts at $3,500, which includes custom guardrails to prevent AI hallucination.' },
      { keys: ['help', 'work'], reply: 'I run on custom vector embeddings that capture your company docs. I answer user queries and automatically handoff to humans if I detect high frustration.' }
    ],
    fallback: 'In production environments, I manage customer inquiries in real-time, resolving up to 65% of standard support requests without human intervention.'
  },
  code: {
    statusName: 'ArchitectBot // STABLE',
    welcome: 'Database Architecture Bot active. Ask me about Postgres optimization, schemas, scaling strategies, or database index setups.',
    responses: [
      { keys: ['postgres', 'sql', 'db', 'database', 'query'], reply: 'For high-scale Postgres, I establish PgBouncer connection pooling and structure primary-replica partitioning. I write automated migrations that trigger on Git updates.' },
      { keys: ['scale', 'slow', 'index', 'perf'], reply: 'I analyze database queries to recommend index creation (like GIN/GiST indexes for text) and identify slow joins, boosting retrieval speeds by up to 10x.' },
      { keys: ['nosql', 'mongo'], reply: 'While I favor relational databases for strict schemas, I map NoSQL models like MongoDB for unstructured document stores when horizontally distributed scale is the priority.' }
    ],
    fallback: 'Provide your schema properties, and I can generate optimized SQL tables and migration plans designed for high write/read loads.'
  },
  data: {
    statusName: 'ExtractNet // LISTENING',
    welcome: 'ExtractNet parser online. Tell me about invoice OCR, document parsing, schema translation, or PDF data extraction.',
    responses: [
      { keys: ['invoice', 'pdf', 'ocr', 'receipt'], reply: 'Using OCR boundary mapping and LLM vision layers, I parse PDF tables, extract vendor names, dates, items, and tax metrics, converting documents to clean JSON in under 2 seconds.' },
      { keys: ['json', 'schema', 'api'], reply: 'I map parsing outputs to a pre-defined JSON schema: { vendor: string, total: number, date: string, lineItems: array }. This connects directly to your accounting platform.' },
      { keys: ['accuracy', 'error'], reply: 'I incorporate a self-correction validation loop: if extracted line items do not sum to the invoice total, I flags the page for manual audit.' }
    ],
    fallback: 'I can extract structured data from unstructured text logs or scanned document matrices. Let me know your document type!'
  }
};

let currentAgentId = 'support';

if (agentButtons.length > 0 && chatHeaderName && chatMessagesContainer && chatUserInput) {
  
  function setAgent(agentId) {
    currentAgentId = agentId;
    const agent = AGENT_INTELLIGENCE[agentId];
    
    // Update active button state
    agentButtons.forEach(btn => {
      if (btn.getAttribute('data-agent') === agentId) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
    
    // Update chat console header
    chatHeaderName.textContent = agent.statusName;
    
    // Reset conversation message history
    chatMessagesContainer.innerHTML = `<div class="chat-message agent">${agent.welcome}</div>`;
    chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
  }
  
  agentButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-agent');
      setAgent(id);
    });
  });
  
  function triggerAgentResponse(userText) {
    const textLower = userText.toLowerCase();
    const agent = AGENT_INTELLIGENCE[currentAgentId];
    let replyText = agent.fallback;
    
    // Match keys
    for (const item of agent.responses) {
      const matched = item.keys.some(k => textLower.includes(k));
      if (matched) {
        replyText = item.reply;
        break;
      }
    }
    
    // Show typing status
    const typingIndicator = document.createElement('div');
    typingIndicator.className = 'chat-message agent';
    typingIndicator.style.opacity = '0.6';
    typingIndicator.textContent = 'Typing...';
    chatMessagesContainer.appendChild(typingIndicator);
    chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
    
    setTimeout(() => {
      // Remove typing indicator and post reply
      typingIndicator.remove();
      const replyBubble = document.createElement('div');
      replyBubble.className = 'chat-message agent';
      replyBubble.textContent = replyText;
      chatMessagesContainer.appendChild(replyBubble);
      chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
    }, 900);
  }
  
  function sendMessage() {
    const text = chatUserInput.value.trim();
    if (!text) return;
    
    // Append user message bubble
    const userBubble = document.createElement('div');
    userBubble.className = 'chat-message user';
    userBubble.textContent = text;
    chatMessagesContainer.appendChild(userBubble);
    
    chatUserInput.value = '';
    chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
    
    // Trigger reply sequence
    triggerAgentResponse(text);
  }
  
  if (chatSendBtn) {
    chatSendBtn.addEventListener('click', sendMessage);
  }
  
  chatUserInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  });
}
