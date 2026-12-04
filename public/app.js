(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];

  // Scroll progress and mobile navigation
  const progress = $('#progress');
  const nav = $('.desktop-nav');
  const menuToggle = $('#menuToggle');
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (max > 0 ? scrollY / max * 100 : 0) + '%';
  };
  addEventListener('scroll', updateProgress, {passive:true});
  updateProgress();
  menuToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  $$('.desktop-nav a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }));

  // Reveal sections as they enter the viewport
  const revealTargets = $$('.intro-layout,.worlds,.timeline-item,.project-card,.metric,.skills-layout,.education-card,.contact-layout');
  revealTargets.forEach(el => el.classList.add('reveal'));
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {threshold:.12});
    revealTargets.forEach(el => revealObserver.observe(el));
  } else revealTargets.forEach(el => el.classList.add('visible'));

  // Experience accordion
  $$('.expand-button').forEach(button => {
    button.addEventListener('click', () => {
      const content = button.nextElementSibling;
      const opening = !content.classList.contains('open');
      content.classList.toggle('open', opening);
      button.setAttribute('aria-expanded', String(opening));
      button.querySelector('span').textContent = opening ? '－' : '＋';
      button.childNodes[0].textContent = opening ? 'Hide responsibilities ' : 'Explore responsibilities ';
    });
  });

  // Count up metrics only when visible
  const counters = $$('.count');
  const countUp = el => {
    if (el.dataset.done) return;
    el.dataset.done = '1';
    const target = Number(el.dataset.value);
    const suffix = el.dataset.suffix || '';
    const start = performance.now();
    const duration = 1450;
    const step = now => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(target * eased).toLocaleString('en-IN') + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ('IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { countUp(entry.target); counterObserver.unobserve(entry.target); }
    }), {threshold:.5});
    counters.forEach(el => counterObserver.observe(el));
  } else counters.forEach(countUp);

  // Skill category selector
  const skillData = {
    ai: {title:'AI & Automation',description:'Building connected workflows and experimenting with intelligent systems.',items:['Make','Zapier','Claude','Claude Code','MCP Integrations','AI Agents','Prompt Engineering','n8n','Apollo.io']},
    business: {title:'Business Systems',description:'The everyday platforms used to organise teams, information and delivery.',items:['Airtable','Notion','Canva','Google Workspace','Gmail','Jira','Microsoft Excel','Outlook','Teams','SharePoint','Gamma']},
    api: {title:'APIs & Integrations',description:'Connecting products and services through structured data and reliable interfaces.',items:['REST APIs','Webhooks','JSON','Postman','OpenAI-compatible APIs','GraphQL','API Integration','System Integration']},
    cloud: {title:'Cloud & Operations',description:'Supporting application environments, production health and infrastructure workflows.',items:['AWS EC2','Security Groups','Elastic IP','Linux','RHEL','Ubuntu','Grafana','VuSmart','Infrastructure Monitoring','Application Support']},
    data: {title:'Data & Reporting',description:'Working with data queries, operational dashboards and live performance reporting.',items:['SQL','Database JOINs','Power BI','Tableau','Signa','Grafana','VuSmart','Airtable Dashboards','Data Analysis','KPI Reporting']},
    dev: {title:'Development',description:'Software engineering foundations and practical tools used across technical projects.',items:['Python','Bash','Java','Spring Boot','React','Node.js','GitHub','Vercel','Netlify','Postman']},
    security: {title:'Security & Networking',description:'Troubleshooting secure transfers, network paths and enterprise security controls.',items:['SFTP','HTTPS','SSH','SSL/TLS','PKI','TCP/IP','DNS','HAProxy','Squid Proxy','Wireshark','tcpdump','WinSCP']}
  };
  const skillTitle = $('#skillTitle');
  const skillDescription = $('#skillDescription');
  const skillChips = $('#skillChips');
  $$('.skill-tab').forEach(tab => tab.addEventListener('click', () => {
    $$('.skill-tab').forEach(t => {
      const active = t === tab;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    const data = skillData[tab.dataset.skill];
    skillTitle.textContent = data.title;
    skillDescription.textContent = data.description;
    skillChips.replaceChildren(...data.items.map((item, index) => {
      const chip = document.createElement('span');
      chip.textContent = item;
      chip.style.animationDelay = (index * 35) + 'ms';
      return chip;
    }));
  }));

  // Project details modal
  const projects = {
    webinar: {
      kicker:'AI-POWERED WEBINAR LEAD OPERATIONS',
      title:'WebinarOps AI',
      intro:'An end-to-end operational workflow designed to connect webinar registration, AI-assisted lead qualification, centralised data management and reporting.',
      details:[
        ['THE CHALLENGE','Registration information, lead qualification and follow-up can become fragmented across tools and manual steps.'],
        ['THE APPROACH','Connect Tally forms to Make through webhooks, process prospect information with an OpenAI-compatible model, then structure the output in Airtable.'],
        ['KEY CAPABILITIES','AI lead scores, Hot / Warm / Cold classification, reasoning, suggested next actions, centralised records and a KPI dashboard.'],
        ['MY CONTRIBUTION','Designed and built the workflow, structured Airtable records and created an operational dashboard for lead distribution and follow-up visibility.']
      ],
      stack:['Make','Airtable','Tally','Webhooks','OpenAI-compatible APIs','React']
    },
    tracker: {
      kicker:'WORKFLOW AUTOMATION',
      title:'AI-Powered Job Application Tracker',
      intro:'An automated workflow that turns relevant job-related email updates into structured application tracking information.',
      details:[
        ['THE CHALLENGE','Application updates arrive in email alongside newsletters, alerts and unrelated messages, making manual status tracking repetitive.'],
        ['THE APPROACH','Use Gmail as the trigger, an AI processing step to classify and extract relevant information, and Google Sheets as the central tracker.'],
        ['KEY CAPABILITIES','Relevant email classification, filtering of unrelated messages, company and role extraction, application status tracking and automatic sheet updates.'],
        ['MY CONTRIBUTION','Configured the automation workflow and data mapping to transfer structured application information into a central Google Sheet.']
      ],
      stack:['Zapier','Gmail','Google Sheets','AI Automation']
    },
    chatbot: {
      kicker:'AI KNOWLEDGE BASE & RECRUITER ASSISTANT',
      title:'AI Portfolio Chatbot',
      intro:'A personal AI-powered chatbot concept grounded in resume and project knowledge to help recruiters explore professional experience conversationally.',
      details:[
        ['THE CHALLENGE','Recruiters need a quick way to understand a candidate’s experience, technical skills and work samples.'],
        ['THE APPROACH','Configure a chatbot using resume and project information as its knowledge source, with recruiter-oriented conversational prompts.'],
        ['KEY CAPABILITIES','Resume-based knowledge, AI-generated answers and a conversational entry point to professional information.'],
        ['MY CONTRIBUTION','Built the chatbot workflow and explored its integration into a personal portfolio website.']
      ],
      stack:['Zapier','AI Knowledge Base','Resume & Project Knowledge','Portfolio Website']
    },
    mcp: {
      kicker:'AI ORCHESTRATION & SYSTEMS INTEGRATION',
      title:'AI-Assisted Agent & MCP Integrations',
      intro:'Hands-on experimentation with Claude and Claude Code to connect tools, configure MCP integrations and explore agent-driven workflows.',
      details:[
        ['THE FOCUS','Explore how AI assistants can work with external tools, services and APIs rather than operate as isolated chat interfaces.'],
        ['THE APPROACH','Configure MCP integrations, experiment with custom skills and agent workflows, and connect multiple tools and APIs.'],
        ['KEY CAPABILITIES','MCP configuration, agent experimentation, custom skill setup, AI-assisted dashboard creation and multi-tool workflow integration.'],
        ['MY CONTRIBUTION','Used Claude and Claude Code for practical integration, dashboard and workflow experiments, including AI-assisted video-editing workflows.']
      ],
      stack:['Claude','Claude Code','MCP','REST APIs','AI Agents','Custom Skills']
    }
  };
  const modal = $('#projectModal');
  const modalTitle = $('#modalTitle');
  const modalIntro = $('#modalIntro');
  const modalKicker = $('#modalKicker');
  const modalDetails = $('#modalDetails');
  const modalStack = $('#modalStack');
  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  };
  const openModal = key => {
    const project = projects[key];
    if (!project) return;
    modalKicker.textContent = project.kicker;
    modalTitle.textContent = project.title;
    modalIntro.textContent = project.intro;
    modalDetails.replaceChildren(...project.details.map(([heading, body]) => {
      const card = document.createElement('div');
      const h = document.createElement('h4');
      const p = document.createElement('p');
      h.textContent = heading;
      p.textContent = body;
      card.append(h,p);
      return card;
    }));
    modalStack.replaceChildren(...project.stack.map(name => {
      const chip = document.createElement('span');
      chip.textContent = name;
      return chip;
    }));
    modal.classList.add('open');
    modal.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
    $('.modal-close').focus();
  };
  $$('[data-open]').forEach(button => button.addEventListener('click', () => openModal(button.dataset.open)));
  $$('[data-close]').forEach(el => el.addEventListener('click', closeModal));
  addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) closeModal(); });

  // Project card tilt, deliberately restrained on touch devices
  if (matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    $$('.project-card').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5;
        const y = (e.clientY - r.top) / r.height - .5;
        card.style.transform = 'translateY(-5px) perspective(900px) rotateX(' + (-y * 2.2) + 'deg) rotateY(' + (x * 2.2) + 'deg)';
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
    const art = $('.hero-art');
    const hero = $('.hero');
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      art.style.setProperty('--mx', x.toFixed(3));
      art.style.setProperty('--my', y.toFixed(3));
      art.style.transform = 'translate(' + (x * -9) + 'px,calc(-50% + ' + (y * 8) + 'px))';
    });
    hero.addEventListener('pointerleave', () => { art.style.transform = 'translateY(-50%)'; });
  }

  // Copy email to clipboard
  $('#copyEmail').addEventListener('click', async () => {
    const button = $('#copyEmail');
    try {
      await navigator.clipboard.writeText('shridharsegdar1@gmail.com');
      button.innerHTML = 'EMAIL COPIED <span>✓</span>';
    } catch (_) {
      location.href = 'mailto:shridharsegdar1@gmail.com';
      button.innerHTML = 'OPENED EMAIL APP <span>↗</span>';
    }
    setTimeout(() => button.innerHTML = 'COPY EMAIL ADDRESS <span>⧉</span>', 2300);
  });

  // Accessible contact hand-off: opens the visitor's email client; no backend submission is implied.
  $('#contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const company = String(data.get('company') || '').trim();
    const message = String(data.get('message') || '').trim();
    if (!name || !email || !message) return;
    const subject = encodeURIComponent('Portfolio enquiry from ' + name + (company ? ' — ' + company : ''));
    const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\nCompany: ' + (company || 'Not provided') + '\n\n' + message);
    $('#formNote').textContent = 'Opening your email app with the message pre-filled…';
    location.href = 'mailto:shridharsegdar1@gmail.com?subject=' + subject + '&body=' + body;
  });

  // Keep the active navigation item in sync with the section in view
  if ('IntersectionObserver' in window) {
    const sections = $$('main section[id]');
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          $$('.desktop-nav a').forEach(link => {
            link.classList.toggle('current', link.getAttribute('href') === '#' + entry.target.id);
          });
        }
      });
    }, {rootMargin:'-35% 0px -55% 0px'});
    sections.forEach(section => sectionObserver.observe(section));
  }
})();