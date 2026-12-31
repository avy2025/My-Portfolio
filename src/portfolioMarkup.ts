export const portfolioMarkup = `<div class="stage" id="stage">
  <div class="frame d-fade" id="frame">
    <img class="plate pre" id="plate" alt="Green studio backdrop with desk and chair" referrerpolicy="no-referrer" />

    <svg class="wm pre" id="wm" viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="wmGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ffffff" stop-opacity="1" />
          <stop offset=".5" stop-color="#f1f5f3" stop-opacity=".9" />
          <stop offset="1" stop-color="#d7e6de" stop-opacity=".28" />
        </linearGradient>
      </defs>
      <text x="14" y="196" textLength="1412" lengthAdjust="spacingAndGlyphs" fill="url(#wmGrad)">RANJAN THAKUR</text>
    </svg>

    <img class="cut pre" id="cut" alt="Ranjan Thakur holding phone and silver laptop" />

    <div class="badge pre" id="badge">
      <img id="badgeImg" alt="Ranjan Thakur ID badge on lanyard" referrerpolicy="no-referrer" />
      <div class="card">
        <h4>ENGINEER<br>CARD</h4>
        <div class="yr">2026</div>
        <div class="role">AI/ML ENGINEER</div>
        <div class="ph" id="badgePhoto"></div>
        <div class="row"><span>NAME</span><b>RANJAN THAKUR</b></div>
        <div class="row"><span>ROLE</span><b>AI/ML ENGINEER</b></div>
        <div class="row"><span>FOCUS</span><b>SOFTWARE DEVELOPER</b></div>
        <div class="row"><span>EMAIL</span><b>ranjanthakurggn@gmail.com</b></div>
      </div>
      <div class="hit" id="badgeHit"></div>
    </div>

    <div class="script pre" id="script">ai/ml engineer</div>

    <video class="trans" id="trans" muted playsinline preload="auto" aria-hidden="true"></video>

    <img class="caseplate" id="caseplate" alt="Silver laptop square to camera" referrerpolicy="no-referrer" />

    <img class="eduplate" id="eduplate" alt="Focused green studio desk setup with silver laptop" loading="lazy" referrerpolicy="no-referrer" />

    <img class="expplate" id="expplate" alt="Modern green studio workspace with Ranjan working on laptop on the left" loading="lazy" referrerpolicy="no-referrer" />

    <video class="contact-trans" id="contactTrans" muted playsinline preload="auto" aria-hidden="true"></video>

    <img class="contactplate" id="contactplate" alt="Ranjan Thakur sitting confidently at studio desk facing camera" loading="lazy" referrerpolicy="no-referrer" />

    <canvas class="contactcut" id="contactcut" width="1440" height="810" aria-hidden="true"></canvas>

    <svg class="edu-wm" id="eduWm" viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true">
      <text x="16" y="168" textLength="1408" lengthAdjust="spacingAndGlyphs" fill="url(#wmGrad)">EDUCATION</text>
    </svg>

    <div class="edu-script" id="eduScript">academic journey</div>

    <svg class="exp-wm" id="expWm" viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true">
      <text x="16" y="168" textLength="1408" lengthAdjust="spacingAndGlyphs" fill="url(#wmGrad)">EXPERIENCE</text>
    </svg>

    <div class="exp-script" id="expScript">industry work</div>

    <svg class="contact-wm" id="contactWm" viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true">
      <text x="16" y="168" textLength="1408" lengthAdjust="spacingAndGlyphs" fill="url(#wmGrad)">GET IN TOUCH</text>
    </svg>

    <div class="contact-script" id="contactScript">let's build</div>

    <div class="screen" id="screen">
      <div class="flash" id="flash"></div>
    </div>
    <div class="screen-hit" id="screenHit" title="Next case"></div>
  </div>
</div>

<div class="ui">
  <nav class="tag-nav" aria-label="Main navigation">
    <button class="tag t1 pre" id="btnStudio" type="button">My Studio</button>
    <button class="tag t2 pre" id="btnPortfolio" type="button" aria-label="View Projects">View Projects</button>
    <a class="tag t3 pre" id="btnDiscuss" href="#discuss" aria-label="Contact Me">Contact Me</a>
  </nav>

  <button class="logo" id="btnLogo" type="button">RANJAN THAKUR</button>

  <svg class="m-only m-wm pre" id="mWm" viewBox="0 0 1440 240" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="mWmGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity="1" />
        <stop offset=".5" stop-color="#f1f5f3" stop-opacity=".9" />
        <stop offset="1" stop-color="#d7e6de" stop-opacity=".3" />
      </linearGradient>
    </defs>
    <text x="10" y="192" textLength="1420" lengthAdjust="spacingAndGlyphs" fill="url(#mWmGrad)">RANJAN THAKUR</text>
  </svg>
  <div class="m-only m-script pre" id="mScript">ai/ml engineer</div>
  <div class="m-only m-badge" id="mBadge"></div>

  <div class="ticket" id="ticket">
    <span class="hole h1"></span>
    <span class="hole h2"></span>
    <span class="hole h3"></span>
    <span class="hole h4"></span>
    <h2 id="ticketTitle"></h2>
    <div class="rows" id="ticketRows">
      <div></div>
      <div></div>
      <div></div>
    </div>
    <div class="case-links" id="caseLinks">
      <a class="case-link" id="caseRepoLink" href="" target="_blank" rel="noopener noreferrer">GitHub repo</a>
      <a class="case-link" id="caseLiveLink" href="" target="_blank" rel="noopener noreferrer" hidden>Live site</a>
    </div>
  </div>

  <div class="desc" id="desc">
    <div class="k" id="descKey"></div>
    <p id="descText"></p>
    <div class="num" id="descNum"></div>
  </div>

  <svg class="m-edu-only m-edu-wm" id="mEduWm" viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true">
    <text x="14" y="166" textLength="1412" lengthAdjust="spacingAndGlyphs" fill="url(#mWmGrad)">EDUCATION</text>
  </svg>
  <div class="m-edu-only m-edu-script" id="mEduScript">academic journey</div>

  <div class="edu-ticket" id="eduTicket">
    <span class="hole h1"></span>
    <span class="hole h2"></span>
    <span class="hole h3"></span>
    <span class="hole h4"></span>
    <h2>B.TECH IN AI &amp; ML</h2>
    <div class="rows">
      <div class="erow"><span>UNIVERSITY</span><b>Guru Gobind Singh Indraprastha University</b></div>
      <div class="erow"><span>DEGREE</span><b>B.Tech in Artificial Intelligence &amp; ML</b></div>
      <div class="erow"><span>DURATION</span><b>September 2024 – Present</b></div>
    </div>
    <div class="cw-wrap">
      <div class="cw-lbl">COURSEWORK</div>
      <p class="cw-list">Data Structures &amp; Algorithms · Digital Logic Design · Operating Systems · Database Management Systems · Probability &amp; Statistics · Machine Learning · Web Technologies</p>
    </div>
  </div>

  <div class="edu-school" id="eduSchool">
    <div class="k" id="eduSchoolK">Schooling</div>
    <h3 id="eduSchoolTitle">Brahm Dutt Blue Bells Public School</h3>
    <p id="eduSchoolText">Completed schooling in 2024</p>
    <div class="num" id="eduNum">04 / 06</div>
  </div>

  <svg class="m-exp-only m-exp-wm" id="mExpWm" viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true">
    <text x="14" y="166" textLength="1412" lengthAdjust="spacingAndGlyphs" fill="url(#mWmGrad)">EXPERIENCE</text>
  </svg>
  <div class="m-exp-only m-exp-script" id="mExpScript">industry work</div>

  <div class="exp-panel" id="expPanel">
    <div class="exp-ticket" id="expTicket">
      <span class="hole h1"></span>
      <span class="hole h2"></span>
      <span class="hole h3"></span>
      <span class="hole h4"></span>
      <h2>AI INTERN</h2>
      <p class="exp-about">AI/ML engineer and software developer building practical, human-centered applications across machine learning, web platforms, and creative technology.</p>
      <div class="rows">
        <div class="erow"><span>COMPANY</span><b>SDNTECH SOLUTIONS LLP</b></div>
        <div class="erow"><span>LOCATION</span><b>Noida, Uttar Pradesh</b></div>
        <div class="erow"><span>DURATION</span><b>5 months</b></div>
      </div>
      <div class="exp-proj">
        <div class="exp-proj-lbl">PROJECT</div>
        <h3 class="exp-proj-title">AI-Based E-Procurement Portal — Supplier Self-Registration &amp; Onboarding</h3>
        <ul class="exp-bullets">
          <li>Contributed to an AI-Based E-Procurement Portal, focusing on the Supplier Self-Registration and Onboarding module.</li>
          <li>Worked with supplier registration workflows, data-capture mechanisms, and validation logic.</li>
          <li>Supported approval workflows, duplicate supplier checks, alert handling, and supplier progression from registration to activation.</li>
        </ul>
      </div>
      <div class="exp-skills">
        <div class="skill-group"><span>AI / ML</span><b>Python · Machine Learning</b></div>
        <div class="skill-group"><span>SOFTWARE</span><b>React · JavaScript · Web Technologies</b></div>
        <div class="skill-group"><span>TOOLS</span><b>Git · GitHub · Vercel</b></div>
      </div>
      <div class="exp-achievements">
        <div><strong>5 months</strong><span>AI internship experience</span></div>
        <div><strong>3 projects</strong><span>Portfolio builds showcased</span></div>
      </div>
    </div>
    <div class="exp-num" id="expNum">05 / 06</div>
  </div>

  <svg class="m-contact-only m-contact-wm" id="mContactWm" viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true">
    <text x="14" y="166" textLength="1412" lengthAdjust="spacingAndGlyphs" fill="url(#mWmGrad)">GET IN TOUCH</text>
  </svg>
  <div class="m-contact-only m-contact-script" id="mContactScript">let's build</div>

  <div class="contact-lead" id="contactLead">
    <div class="k" id="contactLeadK">DIRECT LINE</div>
    <h3 id="contactLeadTitle">LET'S BUILD SOMETHING SMART</h3>
    <p id="contactLeadText">Available for AI/ML engineering roles, internships, product collaborations, and full-stack software challenges.</p>
    <div class="num" id="contactNum">06 / 06</div>
  </div>

  <div class="contact-panel" id="contactPanel">
    <div class="contact-ticket" id="contactTicket">
      <span class="hole h1"></span>
      <span class="hole h2"></span>
      <span class="hole h3"></span>
      <span class="hole h4"></span>
      <div class="ct-head">
        <h2>CONNECT</h2>
        <span class="ct-sub">OPEN FOR WORK</span>
      </div>
      <div class="crows">
        <div class="crow">
          <a class="crow-link" href="https://github.com/avy2025" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile avy2025">
            <span class="crow-left">
              <svg class="crow-ico" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
              </svg>
              <span class="crow-lbl">GITHUB</span>
            </span>
            <span class="crow-right">
              <span class="crow-val">avy2025</span>
              <span class="crow-arrow" aria-hidden="true">↗</span>
            </span>
          </a>
        </div>

        <div class="crow">
          <a class="crow-link" href="https://www.linkedin.com/in/ranjan-thakur-615b08306/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile Ranjan Thakur">
            <span class="crow-left">
              <svg class="crow-ico" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/>
                <rect x="2" y="9" width="4" height="12"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
              <span class="crow-lbl">LINKEDIN</span>
            </span>
            <span class="crow-right">
              <span class="crow-val">Ranjan Thakur</span>
              <span class="crow-arrow" aria-hidden="true">↗</span>
            </span>
          </a>
        </div>

        <div class="crow">
          <a class="crow-link" href="https://www.instagram.com/thakur.ranjan25/" target="_blank" rel="noopener noreferrer" aria-label="Instagram profile thakur.ranjan25">
            <span class="crow-left">
              <svg class="crow-ico" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
              <span class="crow-lbl">INSTAGRAM</span>
            </span>
            <span class="crow-right">
              <span class="crow-val">@thakur.ranjan25</span>
              <span class="crow-arrow" aria-hidden="true">↗</span>
            </span>
          </a>
        </div>

        <div class="crow">
          <a class="crow-link" href="mailto:ranjanthakurggn@gmail.com" aria-label="Send email to ranjanthakurggn@gmail.com">
            <span class="crow-left">
              <svg class="crow-ico" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2"/>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
              <span class="crow-lbl">GMAIL</span>
            </span>
            <span class="crow-right">
              <span class="crow-val">ranjanthakurggn@gmail.com</span>
            </span>
          </a>
          <button class="copy-btn" id="btnCopyEmail" type="button" aria-label="Copy email address ranjanthakurggn@gmail.com">copy</button>
        </div>
      </div>
      <form class="contact-form" id="contactForm" novalidate>
        <div class="contact-form-title">SEND A MESSAGE</div>
        <div class="contact-form-row">
          <label>
            <span>NAME</span>
            <input id="contactName" name="name" type="text" autocomplete="name" minlength="2" maxlength="80" required>
          </label>
          <label>
            <span>EMAIL</span>
            <input id="contactEmail" name="email" type="email" autocomplete="email" maxlength="120" required>
          </label>
        </div>
        <label>
          <span>MESSAGE</span>
          <textarea id="contactMessage" name="message" rows="3" minlength="10" maxlength="1000" required></textarea>
        </label>
        <div class="contact-form-footer">
          <p id="contactFormStatus" aria-live="polite">Opens your email app with a prefilled message.</p>
          <button class="contact-submit" type="submit">Send Email</button>
        </div>
      </form>
    </div>
  </div>

  <button class="nav-case prev" id="btnPrev" type="button">
    <span class="c"><svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></span>
    <span id="btnPrevLabel">previous <br>case</span>
  </button>
  <button class="nav-case next" id="btnNext" type="button">
    <span class="c"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
    <span id="btnNextLabel">next <br>case</span>
  </button>

  <button class="sound-btn" id="btnSound" type="button" aria-pressed="false" aria-label="Mute project audio">
    <svg class="ico-on" viewBox="0 0 24 24" aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
    </svg>
    <svg class="ico-off" viewBox="0 0 24 24" aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
      <line x1="22" y1="9" x2="16" y2="15"/>
      <line x1="16" y1="9" x2="22" y2="15"/>
    </svg>
    <span class="sound-label" id="soundLabel">sound on</span>
  </button>

  <div class="hint pre" id="hint">
    <span class="line"></span>
    <span>scroll into the work</span>
  </div>
</div>`;
