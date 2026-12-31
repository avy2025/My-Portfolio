export function initPortfolio() {
(() => {
  const CF = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/';
  const HX = u => 'https://images.higgs.ai/?default=1&output=webp&url=' + encodeURIComponent(u) + '&w=2048&q=85';

  const plateURL     = HX(CF + 'hf_20261111_001031_a09dc558-2c69-4e05-83a4-5f01ebdd1363.png');
  const casePlateURL = HX(CF + 'hf_20261111_001031_4a7c3fd9-2168-4219-9736-096a17bbb0e2.png');
  const origCutURL   = HX(CF + 'hf_20261111_001143_ec356b1a-50a2-4b50-82fc-e346c914a406.png');
  const cutURL       = '/assets/aistudio/Avatar_without_bg_52dde089.webp';
  const passportURL  = '/assets/aistudio/Passport__Size_Portfolio_2537cfae.webp';
  const badgeURL     = 'https://images.higgs.ai/?default=1&output=webp&url=' + encodeURIComponent(CF + 'hf_20261111_001143_65c037e6-0768-4b12-9f17-17be132ce16b.png') + '&w=1200&q=85';
  const transURL         = '/assets/laptop-dive-trimmed.mp4';
  const eduPlateURL      = '/assets/aistudio/Focused_Desk_Setup_in_Green_Studio_88d8e542.webp';
  const expPlateURL      = '/assets/aistudio/Modern_Workspace_with_Green_Negative_Space_256e2d9a.webp';
  const contactTransURL  = '/assets/aistudio/kling_20261206_VIDEO_USE_BOTH_I_5842_0_a8829e42.mp4';
  const contactPlateURL  = '/assets/aistudio/Confident_Contact_Desk_Portrait_4700ddf3.webp';

  const CASES = [
    {
      title: 'BEYONDWORDS',
      rows: ['GITHUB', 'AI / ML PLATFORM', '2026'],
      key: '// beyondwords',
      text: '— breaking communication barriers with real-time sign and speech translation.',
      src: '/assets/beyond-words-project.mp4',
      poster: '/assets/posters/beyond-words-project.jpg',
      repo: 'https://github.com/avy2025/BeyondWords'
    },
    {
      title: 'ORION',
      rows: ['GITHUB', 'AI-NATIVE SAAS', '2026'],
      key: '// orion',
      text: '— AI-native SaaS platform that augments CRM, email, and calendar workflows with living company intelligence.',
      src: '/assets/orion-project.mp4',
      poster: '/assets/posters/orion-project.jpg',
      repo: 'https://github.com/avy2025/Project-Orion'
    },
    {
      title: 'NARUTO WEBCAM',
      rows: ['GITHUB', 'MOTION EDIT', '2026'],
      key: '// naruto webcam',
      text: '— an interactive Naruto-themed webcam experience.',
      src: '/assets/linkedin-naruto.mp4',
      poster: '/assets/posters/linkedin-naruto.jpg',
      repo: 'https://github.com/avy2025/Naruto-Webcam',
      liveSite: 'https://naruto-webcam.vercel.app'
    }
  ];

  const root = document.documentElement;
  const stage = document.getElementById('stage');
  const frame = document.getElementById('frame');
  const plate = document.getElementById('plate');
  const wm = document.getElementById('wm');
  const cut = document.getElementById('cut');
  const badge = document.getElementById('badge');
  const badgeImg = document.getElementById('badgeImg');
  const badgePhoto = document.getElementById('badgePhoto');
  const badgeHit = document.getElementById('badgeHit');
  const scriptEl = document.getElementById('script');
  const trans = document.getElementById('trans');
  const caseplate = document.getElementById('caseplate');
  const eduplate = document.getElementById('eduplate');
  const expplate = document.getElementById('expplate');
  const contactTrans = document.getElementById('contactTrans');
  const contactplate = document.getElementById('contactplate');
  const contactcut = document.getElementById('contactcut');
  const eduWm = document.getElementById('eduWm');
  const eduScript = document.getElementById('eduScript');
  const expWm = document.getElementById('expWm');
  const expScript = document.getElementById('expScript');
  const contactWm = document.getElementById('contactWm');
  const contactScript = document.getElementById('contactScript');
  const screen = document.getElementById('screen');
  const flash = document.getElementById('flash');
  const screenHit = document.getElementById('screenHit');

  const btnStudio = document.getElementById('btnStudio');
  const btnPortfolio = document.getElementById('btnPortfolio');
  const btnDiscuss = document.getElementById('btnDiscuss');
  const btnLogo = document.getElementById('btnLogo');

  const mWm = document.getElementById('mWm');
  const mScript = document.getElementById('mScript');
  const mBadge = document.getElementById('mBadge');
  const mEduWm = document.getElementById('mEduWm');
  const mEduScript = document.getElementById('mEduScript');
  const mExpWm = document.getElementById('mExpWm');
  const mExpScript = document.getElementById('mExpScript');
  const mContactWm = document.getElementById('mContactWm');
  const mContactScript = document.getElementById('mContactScript');

  const ticket = document.getElementById('ticket');
  const ticketTitle = document.getElementById('ticketTitle');
  const ticketRows = document.getElementById('ticketRows');
  const caseRepoLink = document.getElementById('caseRepoLink');
  const caseLiveLink = document.getElementById('caseLiveLink');
  const desc = document.getElementById('desc');
  const descKey = document.getElementById('descKey');
  const descText = document.getElementById('descText');
  const descNum = document.getElementById('descNum');
  const eduTicket = document.getElementById('eduTicket');
  const eduSchool = document.getElementById('eduSchool');
  const eduSchoolK = document.getElementById('eduSchoolK');
  const eduSchoolTitle = document.getElementById('eduSchoolTitle');
  const eduSchoolText = document.getElementById('eduSchoolText');
  const eduNum = document.getElementById('eduNum');
  const expPanel = document.getElementById('expPanel');
  const expTicket = document.getElementById('expTicket');
  const expNum = document.getElementById('expNum');
  const contactLead = document.getElementById('contactLead');
  const contactLeadK = document.getElementById('contactLeadK');
  const contactLeadTitle = document.getElementById('contactLeadTitle');
  const contactLeadText = document.getElementById('contactLeadText');
  const contactNum = document.getElementById('contactNum');
  const contactPanel = document.getElementById('contactPanel');
  const contactTicket = document.getElementById('contactTicket');
  const btnCopyEmail = document.getElementById('btnCopyEmail');
  const contactForm = document.getElementById('contactForm');
  const contactName = document.getElementById('contactName');
  const contactEmail = document.getElementById('contactEmail');
  const contactMessage = document.getElementById('contactMessage');
  const contactFormStatus = document.getElementById('contactFormStatus');
  const btnPrev = document.getElementById('btnPrev');
  const btnPrevLabel = document.getElementById('btnPrevLabel');
  const btnNext = document.getElementById('btnNext');
  const btnNextLabel = document.getElementById('btnNextLabel');
  const btnSound = document.getElementById('btnSound');
  const soundLabel = document.getElementById('soundLabel');
  const hint = document.getElementById('hint');

  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const D = RM ? 0 : 1;
  const EASE = 'cubic-bezier(.2,.8,.2,1)';

  // Assign image sources
  cut.src = cutURL;
  badgeImg.src = badgeURL;
  badgePhoto.style.backgroundImage = `url("${passportURL}")`;
  caseplate.src = casePlateURL;
  eduplate.src = eduPlateURL;
  expplate.src = expPlateURL;
  contactplate.src = contactPlateURL;

  // Build foreground head/hair matte for Confident_Contact_Desk_Portrait so GET IN TOUCH sits cleanly behind Ranjan
  let contactCutBuilt = false;
  function buildContactCut() {
    if (contactCutBuilt || !contactplate.naturalWidth) return;
    contactCutBuilt = true;
    const nw = contactplate.naturalWidth;
    const nh = contactplate.naturalHeight;
    const sc = document.createElement('canvas');
    sc.width = 1440;
    sc.height = 810;
    const sctx = sc.getContext('2d');
    const coverScale = Math.max(1440 / nw, 810 / nh);
    const dw = nw * coverScale;
    const dh = nh * coverScale;
    sctx.drawImage(contactplate, (1440 - dw) / 2, 810 - dh, dw, dh);

    const rx = 540, ry = 55, rw = 420, rh = 215;
    const src = sctx.getImageData(0, ry, 1440, rh).data;
    const cctx = contactcut.getContext('2d');
    const out = cctx.createImageData(rw, rh);
    const dst = out.data;

    for (let j = 0; j < rh; j++) {
      const rowOff = j * 1440 * 4;
      let wr = 0, wg = 0, wb = 0;
      for (const sx of [200, 220, 1080, 1100]) {
        const si = rowOff + sx * 4;
        wr += src[si]; wg += src[si + 1]; wb += src[si + 2];
      }
      wr *= 0.25; wg *= 0.25; wb *= 0.25;
      const botFade = j >= rh - 16 ? (rh - j) / 16 : 1;

      for (let i = 0; i < rw; i++) {
        const x = rx + i;
        const si = rowOff + x * 4;
        const di = (j * rw + i) * 4;
        const r = src[si];
        let g = src[si + 1];
        const b = src[si + 2];

        const gDom = g - Math.max(r, b);
        const dist = Math.hypot(r - wr, g - wg, b - wb);
        const a1 = Math.max(0, Math.min(1, (16 - gDom) / 10));
        const a2 = Math.max(0, Math.min(1, (dist - 22) / 20));
        const a = Math.max(a1, a2) * botFade;

        if (a > 0 && a < 0.96) {
          g = Math.min(g, ((r + b) >> 1) + 6);
        }
        dst[di] = r;
        dst[di + 1] = g;
        dst[di + 2] = b;
        dst[di + 3] = Math.round(a * 255);
      }
    }
    cctx.putImageData(out, rx, ry);
  }
  if (contactplate.complete && contactplate.naturalWidth > 0) {
    buildContactCut();
  } else {
    contactplate.addEventListener('load', buildContactCut, { once: true });
  }

  function loadCorsImg(src) {
    return new Promise((res, rej) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.referrerPolicy = 'no-referrer';
      img.onload = () => res(img);
      img.onerror = rej;
      img.src = src;
    });
  }

  // Erase the original person from the studio plate using the pixel-aligned mask
  // so Ranjan Thakur's cutout stands cleanly in front of the real studio & desk
  const plateReady = Promise.all([loadCorsImg(plateURL), loadCorsImg(origCutURL)])
    .then(([pImg, mImg]) => {
      const cw = 1440;
      const ch = 956;
      const pc = document.createElement('canvas');
      pc.width = cw;
      pc.height = ch;
      const pctx = pc.getContext('2d');
      pctx.drawImage(pImg, 0, 0, cw, ch);

      const mc = document.createElement('canvas');
      mc.width = cw;
      mc.height = ch;
      const mctx = mc.getContext('2d');
      mctx.drawImage(mImg, 0, 0, cw, ch);

      const pData = pctx.getImageData(0, 0, cw, ch);
      const mData = mctx.getImageData(0, 0, cw, ch);
      const px = pData.data;
      const mx = mData.data;

      // Dilate mask horizontally by 18px and vertically by 10px to cover halo
      const mask = new Uint8Array(cw * ch);
      const hDil = new Uint8Array(cw * ch);
      for (let y = 0; y < ch; y++) {
        let count = 0;
        const row = y * cw;
        for (let x = 0; x < cw; x++) {
          if (mx[(row + x) * 4 + 3] > 18) count = 18;
          else if (count > 0) count--;
          if (count > 0) hDil[row + x] = 1;
        }
        count = 0;
        for (let x = cw - 1; x >= 0; x--) {
          if (mx[(row + x) * 4 + 3] > 18) count = 18;
          else if (count > 0) count--;
          if (count > 0) hDil[row + x] = 1;
        }
      }
      for (let x = 0; x < cw; x++) {
        let count = 0;
        for (let y = 0; y < ch; y++) {
          if (hDil[y * cw + x]) count = 10;
          else if (count > 0) count--;
          if (count > 0) mask[y * cw + x] = 1;
        }
        count = 0;
        for (let y = ch - 1; y >= 0; y--) {
          if (hDil[y * cw + x]) count = 10;
          else if (count > 0) count--;
          if (count > 0) mask[y * cw + x] = 1;
        }
      }

      const avgSample = (xStart, y, dir) => {
        let r = 0, g = 0, b = 0, n = 0;
        const row = y * cw;
        for (let k = 0; k < 10; k++) {
          const sx = xStart + k * dir;
          if (sx < 0 || sx >= cw || mask[row + sx]) continue;
          const idx4 = (row + sx) * 4;
          r += px[idx4];
          g += px[idx4 + 1];
          b += px[idx4 + 2];
          n++;
        }
        if (!n) return null;
        return [r / n, g / n, b / n];
      };

      for (let y = 0; y < ch; y++) {
        const row = y * cw;
        let x = 0;
        while (x < cw) {
          if (!mask[row + x]) { x++; continue; }
          const start = x;
          while (x < cw && mask[row + x]) x++;
          const end = x - 1;
          let cL = avgSample(start - 2, y, -1);
          let cR = avgSample(end + 2, y, 1);

          // Avoid pulling dark chair / white desk colors from the left into the green studio wall
          if (cL && y > 460 && (cL[1] < cL[0] + 10 || cL[0] > 140)) {
            cL = cR;
          }
          if (!cL) cL = cR || [20, 80, 56];
          if (!cR) cR = cL;

          const span = Math.max(1, end - start);
          for (let xi = start; xi <= end; xi++) {
            const t = (xi - start) / span;
            const noise = (((xi * 73856093) ^ (y * 19349663)) & 3) - 1.5;
            const idx4 = (row + xi) * 4;
            px[idx4]     = Math.max(0, Math.min(255, cL[0] * (1 - t) + cR[0] * t + noise));
            px[idx4 + 1] = Math.max(0, Math.min(255, cL[1] * (1 - t) + cR[1] * t + noise));
            px[idx4 + 2] = Math.max(0, Math.min(255, cL[2] * (1 - t) + cR[2] * t + noise));
          }
        }
      }

      pctx.putImageData(pData, 0, 0);
      plate.src = pc.toDataURL('image/webp', 0.92);
    })
    .catch(() => {
      plate.src = plateURL;
    })
    .then(() => {
      if (plate.complete) return;
      return new Promise(res => {
        plate.addEventListener('load', res, { once: true });
        plate.addEventListener('error', res, { once: true });
      });
    });

  // Clone badge for mobile UI layer
  const mBadgeInner = badge.cloneNode(true);
  mBadgeInner.removeAttribute('id');
  mBadgeInner.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
  mBadge.appendChild(mBadgeInner);

  // Fetch trimmed black-screen laptop clip into Blob for instant playback
  let transReady = false;
  trans.addEventListener('loadeddata', () => { transReady = true; }, { once: true });
  fetch(transURL)
    .then(r => { if (!r.ok) throw new Error('trans fetch'); return r.blob(); })
    .then(b => { trans.src = URL.createObjectURL(b); })
    .catch(() => { trans.src = transURL; });

  // Fetch Experience -> Get In Touch transition MP4 into Blob for instant scroll-active playback
  let contactTransReady = false;
  let contactScrollBoost = 0;
  let isContactTrans = false;
  contactTrans.addEventListener('loadeddata', () => { contactTransReady = true; }, { once: true });
  fetch(contactTransURL)
    .then(r => { if (!r.ok) throw new Error('contactTrans fetch'); return r.blob(); })
    .then(b => { contactTrans.src = URL.createObjectURL(b); })
    .catch(() => { contactTrans.src = contactTransURL; });

  // Create a dedicated preloaded <video> element for each case that has video media
  const caseVideos = CASES.map((c, i) => {
    if (!c.src) return null;
    const v = document.createElement('video');
    v.src = c.src;
    v.poster = c.poster || '';
    v.playsInline = true;
    v.loop = true;
    v.preload = i === 0 ? 'auto' : 'metadata';
    v.muted = true;
    screen.insertBefore(v, flash);
    return v;
  });

  let mode = 'hero';
  let idx = 0;
  let busy = false;
  let swayAnims = [];
  let lastWheel = 0;
  let userMuted = false;
  let primeToken = 0;

  function activeVideo() {
    return caseVideos[idx] || null;
  }

  function syncSoundBtn() {
    const v = activeVideo();
    const muted = v ? Boolean(v.muted) : userMuted;
    btnSound.classList.toggle('is-muted', muted);
    btnSound.setAttribute('aria-pressed', String(muted));
    btnSound.setAttribute('aria-label', muted ? 'Unmute project audio' : 'Mute project audio');
    soundLabel.textContent = muted ? 'sound off' : 'sound on';
  }

  function flashScreen() {
    if (RM) return;
    flash.getAnimations().forEach(a => a.cancel());
    flash.animate(
      [{ opacity: 0.45 }, { opacity: 0 }],
      { duration: 380, easing: EASE, fill: 'forwards' }
    );
  }

  function stopCaseMedia() {
    primeToken++;
    caseVideos.forEach(v => {
      if (!v) return;
      v.classList.remove('on');
      try { v.pause(); } catch {}
    });
  }

  function primeVideoAudio(i) {
    const v = caseVideos[i];
    if (!v || userMuted) return;
    const token = ++primeToken;
    v.muted = false;
    v.volume = 0;
    const p = v.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        if (token === primeToken) {
          try { v.pause(); } catch {}
          try { if (v.readyState >= 1) v.currentTime = 0; } catch {}
        }
        v.volume = 1;
      }).catch(() => {
        v.volume = 1;
      });
    }
  }

  async function playCaseMedia(i) {
    primeToken++;
    const c = CASES[i];
    const v = caseVideos[i];
    document.body.classList.toggle('has-sound', Boolean(c && c.src));
    caseVideos.forEach((other, k) => {
      if (!other || k === i) return;
      other.classList.remove('on');
      try { other.pause(); } catch {}
    });
    if (!c || !c.src || !v) {
      return;
    }
    try { if (v.readyState >= 1) v.currentTime = 0; } catch {}
    v.volume = 1;
    v.muted = userMuted;
    v.classList.add('on');
    syncSoundBtn();
    flashScreen();
    try {
      await v.play();
    } catch {
      v.muted = true;
      syncSoundBtn();
      try { await v.play(); } catch {}
    }
  }

  function setBusy(v) {
    busy = v;
    document.body.classList.toggle('busy', v);
  }

  function vpSize() {
    const vv = window.visualViewport;
    return {
      W: window.innerWidth,
      H: vv ? Math.round(vv.height) : window.innerHeight
    };
  }

  function isStacked(W, H) {
    if (W < 560) return true;
    if (W <= 1024 && H > W) return true;
    return W <= 820 && H > 520;
  }

  function pose(m) {
    const { W, H } = vpSize();
    const mobile = isStacked(W, H);

    frame.classList.toggle('d-fade', !mobile);
    frame.classList.toggle('m-fade', mobile);

    let s, x, y;
    if (!mobile) {
      const cover = Math.max(W / 1440, H / 810);
      const u = Math.min(W / 1440, H / 900);
      if (m === 'hero' || m === 'edu' || m === 'exp' || m === 'contact') {
        s = cover;
        x = (W - 1440 * s) / 2;
        y = 0;
      } else {
        const top = 66 * u;
        const fit = (H - top - 28 * u) / (762 - 79);
        if (fit >= cover) {
          s = cover;
          y = Math.min(0, Math.max(H - 810 * s, top - 79 * s));
        } else {
          s = fit;
          y = top - 79 * fit;
        }
        if (W < 1180) {
          const wFit = (W - 210 * u) / 960;
          if (wFit < s) {
            s = Math.max(0.55, wFit);
            y = Math.min(0, top - 79 * s);
          }
        }
        x = (W - 1440 * s) / 2;
      }
    } else {
      const tablet = W > 680;
      const navH = 0.02 * H + (W <= 380 ? 36 : tablet ? 48 : 42) + 14;
      if (m === 'hero') {
        const wDiv = tablet ? 760 : 650;
        const hFrac = tablet ? 0.66 : 0.62;
        s = Math.min(W / wDiv, (hFrac * H) / 810);
        x = W / 2 - 805 * s;
        y = H - 790 * s;
      } else if (m === 'edu') {
        const eth = eduTicket.offsetHeight || 195;
        const esh = eduSchool.offsetHeight || 58;
        const ticketTop = eduTicket.offsetTop || (48 + 0.135 * W);
        const uiBottom = ticketTop + eth + 8 + esh + 8;
        const availH = Math.max(130, H - navH - uiBottom);
        const wDiv = tablet ? 860 : 920;
        s = Math.min(W / wDiv, availH / 635);
        x = W / 2 - 760 * s;
        y = H - navH - 810 * s;
      } else if (m === 'exp') {
        const exph = expTicket.offsetHeight || 245;
        const panelTop = expPanel.offsetTop || (48 + 0.135 * W);
        const uiBottom = panelTop + exph + 10;
        const availH = Math.max(130, H - navH - uiBottom);
        s = Math.min((W - 16) / 860, availH / 632);
        x = W / 2 - 430 * s;
        y = H - navH - 810 * s;
      } else if (m === 'contact') {
        const ch = contactTicket.offsetHeight || 225;
        const ldh = contactLead.offsetHeight || 66;
        const panelTop = contactPanel.offsetTop || (48 + 0.13 * W);
        const uiBottom = panelTop + ch + 8 + ldh + 6;
        const availH = Math.max(130, H - navH - uiBottom);
        const wDiv = tablet ? 860 : 880;
        s = Math.min((W - 16) / wDiv, availH / 725);
        x = W / 2 - 740 * s;
        y = H - navH - 810 * s;
      } else {
        const caseNavH = 0.02 * H + (W <= 380 ? 36 : tablet ? 48 : 42) + 18;
        const th = ticket.offsetHeight || 140;
        const dh = desc.offsetHeight || 60;
        const ticketTop = ticket.offsetTop || 54;
        const uiBottom = ticketTop + th + 14 + Math.max(54, dh) + 10;
        const wPad = tablet ? 48 : 24;
        s = Math.min((W - wPad) / 905, Math.max(0.22, (H - caseNavH - uiBottom) / (762 - 95)));
        x = W / 2 - 720 * s;
        y = H - caseNavH - 762 * s;
      }
    }
    return { s, x, y, mobile, W, H };
  }

  function fitHero(p) {
    if (p.mobile) return;
    const { s, x, y, W, H } = p;
    const vl = Math.max(0, -x / s);
    const vr = Math.min(1440, (W - x) / s);
    const pad = 18 / s;

    wm.style.left = (vl + 0.6 * pad) + 'px';
    wm.style.width = (vr - vl - 1.2 * pad) + 'px';

    badge.style.left = Math.min(986, vr - pad - 417) + 'px';
    const vb = Math.min(810, (H - y) / s);
    badge.style.top = Math.min(-165, vb - 56 / s - 935) + 'px';

    scriptEl.style.left = (vl + pad + 70) + 'px';
  }

  function fitEdu(p) {
    if (p.mobile) return;
    const { s, x } = p;
    const vl = Math.max(0, -x / s);
    const vr = Math.min(1440, (p.W - x) / s);
    const pad = 18 / s;

    eduWm.style.left = (vl + 0.6 * pad) + 'px';
    eduWm.style.width = (vr - vl - 1.2 * pad) + 'px';
    eduScript.style.left = (vl + pad + 74) + 'px';
  }

  function fitExp(p) {
    if (p.mobile) return;
    const { s, x } = p;
    const vl = Math.max(0, -x / s);
    const vr = Math.min(1440, (p.W - x) / s);
    const pad = 18 / s;

    expWm.style.left = (vl + 0.6 * pad) + 'px';
    expWm.style.width = (vr - vl - 1.2 * pad) + 'px';
    expScript.style.left = (vl + pad + 74) + 'px';
  }

  function fitContact(p) {
    if (p.mobile) return;
    const { s, x } = p;
    const vl = Math.max(0, -x / s);
    const vr = Math.min(1440, (p.W - x) / s);
    const pad = 18 / s;

    contactWm.style.left = (vl + 0.6 * pad) + 'px';
    contactWm.style.width = (vr - vl - 1.2 * pad) + 'px';
    contactScript.style.left = (vl + pad + 74) + 'px';
  }

  function place(m) {
    const p = pose(m);
    frame.style.transform = `translate(${p.x}px, ${p.y}px) scale(${p.s})`;
    const isCase = m === 'case';
    const isEdu = m === 'edu';
    const isExp = m === 'exp';
    const isContact = m === 'contact';
    frame.classList.toggle('m-case', isCase);
    frame.classList.toggle('m-edu', isEdu);
    frame.classList.toggle('m-exp', isExp);
    frame.classList.toggle('m-contact', isContact);
    stage.classList.toggle('m-case', isCase);

    if (p.mobile) {
      const mbs = mBadge.offsetWidth / 582;
      if (mbs > 0) root.style.setProperty('--mbs', String(mbs));
      if (ticket.offsetHeight > 0) root.style.setProperty('--th', ticket.offsetHeight + 'px');
      if (eduTicket.offsetHeight > 0) root.style.setProperty('--eth', eduTicket.offsetHeight + 'px');
      if (expTicket.offsetHeight > 0) root.style.setProperty('--exph', expTicket.offsetHeight + 'px');
      if (contactTicket.offsetHeight > 0) root.style.setProperty('--ch', contactTicket.offsetHeight + 'px');
    } else if (m === 'hero') {
      fitHero(p);
    } else if (m === 'edu') {
      fitEdu(p);
    } else if (m === 'exp') {
      fitExp(p);
    } else if (m === 'contact') {
      fitContact(p);
    }
    return p;
  }

  function stopSway() {
    swayAnims.forEach(a => a.cancel());
    swayAnims = [];
  }

  function startSway() {
    stopSway();
    if (RM || mode !== 'hero' || busy) return;
    [badge, mBadgeInner].forEach(el => {
      swayAnims.push(el.animate(
        [{ transform: 'rotate(-1.1deg)' }, { transform: 'rotate(1.1deg)' }],
        { duration: 3200, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' }
      ));
    });
  }

  function swingBadge() {
    if (RM || mode !== 'hero' || busy) return;
    [badge, mBadgeInner].forEach(el => {
      el.animate(
        [
          { transform: 'rotate(0deg)' },
          { transform: 'rotate(-6deg)' },
          { transform: 'rotate(4deg)' },
          { transform: 'rotate(-2deg)' },
          { transform: 'rotate(0deg)' }
        ],
        { duration: 1400, easing: 'ease-out', composite: 'add' }
      );
    });
  }

  badgeHit.addEventListener('pointerenter', swingBadge);
  const mBadgeHit = mBadgeInner.querySelector('.hit');
  if (mBadgeHit) {
    mBadgeHit.addEventListener('click', swingBadge);
  }

  function enter() {
    if (root.dataset.in) return;
    root.dataset.in = '1';

    place('hero');

    plate.classList.remove('pre');
    cut.classList.remove('pre');

    const preEls = Array.from(document.querySelectorAll('.pre'));
    if (RM) {
      preEls.forEach(el => el.classList.remove('pre'));
      return;
    }

    const tags = [btnStudio, btnPortfolio, btnDiscuss];
    tags.forEach((el, i) => {
      el.classList.remove('pre');
      el.animate(
        [
          { opacity: 0, transform: 'translateY(-40px) rotate(-4deg)' },
          { opacity: 1, transform: 'none' }
        ],
        { duration: 700, delay: 120 + i * 80, easing: 'cubic-bezier(.3,1.5,.5,1)', fill: 'both' }
      );
    });

    [wm, mWm].forEach(el => {
      el.classList.remove('pre');
      el.animate(
        [
          { opacity: 0, transform: 'translateY(60px)', clipPath: 'inset(100% 0 0 0)' },
          { opacity: 1, transform: 'none', clipPath: 'inset(0)' }
        ],
        { duration: 1100, delay: 260, easing: EASE, fill: 'both' }
      );
    });

    [scriptEl, mScript].forEach(el => {
      el.classList.remove('pre');
      el.animate(
        [
          { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
          { opacity: 1, clipPath: 'inset(0)' }
        ],
        { duration: 900, delay: 1050, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'both' }
      );
    });

    let badgeDrop;
    [badge, mBadgeInner].forEach((el, i) => {
      el.classList.remove('pre');
      const anim = el.animate(
        [
          { opacity: 0, transform: 'translateY(-120%) rotate(8deg)', offset: 0 },
          { opacity: 1, transform: 'translateY(0) rotate(-3deg)', offset: 0.6 },
          { opacity: 1, transform: 'rotate(1.6deg)', offset: 0.8 },
          { opacity: 1, transform: 'rotate(0deg)', offset: 1 }
        ],
        { duration: 1500, delay: 700, easing: EASE, fill: 'both' }
      );
      if (i === 0) badgeDrop = anim;
    });

    badgeDrop.finished.then(() => {
      if (mode === 'hero' && !busy) startSway();
    }).catch(() => {});

    hint.classList.remove('pre');
    hint.animate(
      [{ opacity: 0 }, { opacity: 0.85 }],
      { duration: 600, delay: 1800, easing: EASE, fill: 'both' }
    );
  }

  function fillCase(i) {
    const c = CASES[i];
    ticketTitle.textContent = c.title;
    caseRepoLink.href = c.repo;
    caseRepoLink.setAttribute('aria-label', `View ${c.title} GitHub repository`);
    caseLiveLink.hidden = !c.liveSite;
    if (c.liveSite) {
      caseLiveLink.href = c.liveSite;
      caseLiveLink.setAttribute('aria-label', `Visit ${c.title} live website`);
    } else {
      caseLiveLink.removeAttribute('href');
      caseLiveLink.removeAttribute('aria-label');
    }
    const rowEls = ticketRows.children;
    for (let k = 0; k < 3; k++) {
      rowEls[k].textContent = c.rows[k];
    }
    descKey.textContent = c.key;
    descText.textContent = c.text;
    descNum.textContent = `0${i + 1} / 0${CASES.length}`;
    btnPrev.classList.toggle('dim', i === 0);
    btnPrevLabel.innerHTML = 'previous <br>case';
    btnNextLabel.innerHTML = i === CASES.length - 1 ? 'education' : 'next <br>case';
    document.body.classList.toggle('has-sound', Boolean(c.src));
    syncSoundBtn();
  }

  function eduIn() {
    const vp = vpSize();
    if (isStacked(vp.W, vp.H) && eduTicket.offsetHeight > 0) {
      root.style.setProperty('--eth', eduTicket.offsetHeight + 'px');
      place('edu');
    }

    [eduWm, mEduWm, eduScript, mEduScript, eduTicket, eduSchoolK, eduSchoolTitle, eduSchoolText, eduNum]
      .forEach(el => el.getAnimations().forEach(a => a.cancel()));

    [eduWm, mEduWm].forEach(el => {
      el.animate(
        [
          { opacity: 0, transform: 'translateY(60px)', clipPath: 'inset(100% 0 0 0)' },
          { opacity: 1, transform: 'none', clipPath: 'inset(0)' }
        ],
        { duration: 950 * D, easing: EASE, fill: 'forwards' }
      );
    });

    [eduScript, mEduScript].forEach(el => {
      el.animate(
        [
          { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
          { opacity: 1, clipPath: 'inset(0)' }
        ],
        { duration: 750 * D, delay: 200 * D, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'forwards' }
      );
    });

    eduTicket.animate(
      [
        { opacity: 0, transform: 'translateY(-60px) rotate(-5deg)', offset: 0 },
        { opacity: 1, transform: 'translateY(6px) rotate(1.1deg)', offset: 0.7 },
        { opacity: 1, transform: 'none', offset: 1 }
      ],
      { duration: 800 * D, delay: 140 * D, easing: EASE, fill: 'forwards' }
    );

    [eduSchoolK, eduSchoolTitle, eduSchoolText, eduNum].forEach((el, k) => {
      el.animate(
        [
          { opacity: 0, transform: 'translateY(14px)' },
          { opacity: 1, transform: 'none' }
        ],
        { duration: 600 * D, delay: (220 + k * 70) * D, easing: EASE, fill: 'forwards' }
      );
    });
  }

  function eduOut() {
    [eduWm, mEduWm, eduScript, mEduScript, eduTicket, eduSchoolK, eduSchoolTitle, eduSchoolText, eduNum]
      .forEach(el => el.getAnimations().forEach(a => a.cancel()));

    const outOpts = { duration: 360 * D, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' };
    [eduWm, mEduWm].forEach(el => {
      el.animate(
        [
          { opacity: 1, transform: 'none', clipPath: 'inset(0)' },
          { opacity: 0, transform: 'translateY(-36px)', clipPath: 'inset(0)' }
        ],
        outOpts
      );
    });
    [eduScript, mEduScript].forEach(el => {
      el.animate([{ opacity: 1 }, { opacity: 0 }], outOpts);
    });
    eduTicket.animate(
      [
        { opacity: 1, transform: 'none' },
        { opacity: 0, transform: 'translateY(-40px) rotate(4deg)' }
      ],
      outOpts
    );
    [eduSchoolK, eduSchoolTitle, eduSchoolText, eduNum].forEach((el, k) => {
      el.animate(
        [
          { opacity: 1, transform: 'none' },
          { opacity: 0, transform: 'translateY(-10px)' }
        ],
        { duration: 280 * D, delay: k * 35 * D, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' }
      );
    });
  }

  function caseIn(i, first) {
    fillCase(i);
    const vp = vpSize();
    if (isStacked(vp.W, vp.H)) {
      place('case');
    }

    ticket.animate(
      [
        { opacity: 0, transform: 'translateY(-60px) rotate(-6deg)', offset: 0 },
        { opacity: 1, transform: 'translateY(6px) rotate(1.2deg)', offset: 0.7 },
        { opacity: 1, transform: 'none', offset: 1 }
      ],
      { duration: 800 * D, delay: (first ? 150 : 0) * D, easing: EASE, fill: 'forwards' }
    );

    const children = [descKey, descText, descNum];
    children.forEach((el, k) => {
      el.animate(
        [
          { opacity: 0, transform: 'translateY(14px)' },
          { opacity: 1, transform: 'none' }
        ],
        { duration: 600 * D, delay: ((first ? 250 : 80) + k * 70) * D, easing: EASE, fill: 'forwards' }
      );
    });
  }

  function caseOut() {
    ticket.animate(
      [
        { opacity: 1, transform: 'none' },
        { opacity: 0, transform: 'translateY(-40px) rotate(4deg)' }
      ],
      { duration: 380 * D, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' }
    );

    [descKey, descText, descNum].forEach((el, k) => {
      el.animate(
        [
          { opacity: 1, transform: 'none' },
          { opacity: 0, transform: 'translateY(-10px)' }
        ],
        { duration: 300 * D, delay: k * 40 * D, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' }
      );
    });
  }

  function heroOut() {
    const outOpts = { duration: 380 * D, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' };
    stopSway();

    [wm, mWm].forEach(el => {
      el.animate(
        [
          { opacity: 1, transform: 'none', clipPath: 'inset(0)' },
          { opacity: 0, transform: 'translateY(-40px)', clipPath: 'inset(0)' }
        ],
        outOpts
      );
    });

    [scriptEl, mScript].forEach(el => {
      el.animate(
        [
          { opacity: 1, clipPath: 'inset(0)' },
          { opacity: 0, clipPath: 'inset(0)' }
        ],
        outOpts
      );
    });

    [badge, mBadgeInner].forEach(el => {
      el.animate(
        [
          { opacity: 1, transform: 'none' },
          { opacity: 0, transform: 'translateY(-110%) rotate(-6deg)' }
        ],
        outOpts
      );
    });
  }

  function heroIn() {
    const inOpts = { duration: 700 * D, easing: EASE, fill: 'forwards' };

    [wm, mWm].forEach(el => {
      el.animate(
        [
          { opacity: 0, transform: 'translateY(40px)', clipPath: 'inset(0)' },
          { opacity: 1, transform: 'none', clipPath: 'inset(0)' }
        ],
        inOpts
      );
    });

    [scriptEl, mScript].forEach(el => {
      el.animate(
        [
          { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
          { opacity: 1, clipPath: 'inset(0)' }
        ],
        { duration: 700 * D, delay: 250 * D, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'forwards' }
      );
    });

    let badgeReturn;
    [badge, mBadgeInner].forEach((el, i) => {
      const anim = el.animate(
        [
          { opacity: 0, transform: 'translateY(-110%) rotate(6deg)', offset: 0 },
          { opacity: 1, transform: 'translateY(0) rotate(-2deg)', offset: 0.7 },
          { opacity: 1, transform: 'rotate(0deg)', offset: 1 }
        ],
        { duration: 1100 * D, easing: EASE, fill: 'forwards' }
      );
      if (i === 0) badgeReturn = anim;
    });

    badgeReturn.finished.then(() => {
      if (mode === 'hero' && !busy) startSway();
    }).catch(() => {});
  }

  function arriveCase() {
    mode = 'case';
    idx = 0;
    document.body.classList.add('is-case');

    plate.getAnimations().forEach(a => a.cancel());
    plate.style.visibility = 'hidden';
    plate.style.opacity = '0';

    cut.getAnimations().forEach(a => a.cancel());
    cut.style.opacity = '0';

    caseplate.getAnimations().forEach(a => a.cancel());
    caseplate.style.opacity = '1';
    caseplate.style.transform = 'none';
    caseplate.style.filter = 'none';

    screen.getAnimations().forEach(a => a.cancel());
    screen.style.opacity = '1';

    caseIn(0, true);
    playCaseMedia(0);

    setTimeout(() => {
      setBusy(false);
      frame.classList.remove('glide');
    }, 700 * D);
  }

  function toCase() {
    if (busy || mode !== 'hero') return;
    setBusy(true);
    fillCase(0);
    heroOut();

    caseplate.getAnimations().forEach(a => a.cancel());
    caseplate.style.opacity = '0';
    caseplate.style.transform = 'none';
    caseplate.style.filter = 'none';
    eduplate.getAnimations().forEach(a => a.cancel());
    eduplate.style.visibility = 'hidden';
    eduplate.style.opacity = '0';
    eduplate.style.transform = 'none';
    eduplate.style.filter = 'none';
    expplate.getAnimations().forEach(a => a.cancel());
    expplate.style.visibility = 'hidden';
    expplate.style.opacity = '0';
    expplate.style.transform = 'none';
    expplate.style.filter = 'none';
    contactplate.getAnimations().forEach(a => a.cancel());
    contactplate.style.visibility = 'hidden';
    contactplate.style.opacity = '0';
    contactplate.style.transform = 'none';
    contactplate.style.filter = 'none';
    contactcut.getAnimations().forEach(a => a.cancel());
    contactcut.style.visibility = 'hidden';
    contactcut.style.opacity = '0';
    contactcut.style.transform = 'none';
    contactcut.style.filter = 'none';
    contactTrans.pause();
    contactTrans.getAnimations().forEach(a => a.cancel());
    contactTrans.style.visibility = 'hidden';
    contactTrans.style.opacity = '0';

    // Prime audio permission during user gesture so unmuted playback starts cleanly on arriveCase
    primeVideoAudio(0);

    setTimeout(() => {
      if (RM || !transReady) {
        frame.classList.remove('glide');
        place('case');
        plate.style.visibility = 'hidden';
        cut.style.opacity = '0';
        caseplate.animate(
          [{ opacity: 0 }, { opacity: 1 }],
          { duration: 500 * D, easing: EASE, fill: 'forwards' }
        );
        setTimeout(arriveCase, 500 * D);
        return;
      }

      try { trans.currentTime = 0; } catch {}
      trans.getAnimations().forEach(a => a.cancel());
      trans.animate(
        [{ opacity: 0 }, { opacity: 1 }],
        { duration: 280, easing: 'ease-out', fill: 'forwards' }
      );

      // Push Ranjan's avatar & studio toward his laptop as the trimmed
      // black-screen laptop video glides square to the camera
      requestAnimationFrame(() => requestAnimationFrame(() => {
        plate.getAnimations().forEach(a => a.cancel());
        plate.style.transformOrigin = '1102px 625px';
        plate.animate(
          [
            { opacity: 1, transform: 'scale(1)' },
            { opacity: 0, transform: 'scale(1.85)' }
          ],
          { duration: 360, easing: 'ease-out', fill: 'forwards' }
        );

        cut.getAnimations().forEach(a => a.cancel());
        cut.style.transformOrigin = '715px 555px';
        cut.animate(
          [
            { opacity: 1, transform: 'scale(1)' },
            { opacity: 0, transform: 'scale(2.2)' }
          ],
          { duration: 340, easing: 'ease-out', fill: 'forwards' }
        );

        frame.style.setProperty('--glide', '1.5s');
        frame.classList.add('glide');
        place('case');
      }));

      let done = false;
      const finishClip = () => {
        if (done) return;
        done = true;
        trans.pause();
        caseplate.getAnimations().forEach(a => a.cancel());
        caseplate.style.opacity = '1';
        trans.getAnimations().forEach(a => a.cancel());
        trans.style.opacity = '0';
        arriveCase();
      };

      const step = () => {
        if (done) return;
        const dur = trans.duration || 2.54;
        const p = trans.currentTime / dur;
        trans.playbackRate = Math.max(1.1, 1.45 + 1.15 * Math.sin(Math.PI * Math.min(p * 1.05, 1)));
        if (trans.ended || p >= 0.995) {
          finishClip();
          return;
        }
        requestAnimationFrame(step);
      };

      trans.play().then(() => {
        requestAnimationFrame(step);
      }).catch(() => {
        frame.classList.remove('glide');
        place('case');
        plate.style.visibility = 'hidden';
        cut.style.opacity = '0';
        caseplate.style.opacity = '1';
        trans.style.opacity = '0';
        arriveCase();
      });

      setTimeout(finishClip, 2200);
    }, 330 * D);
  }

  function swapTo(n) {
    if (busy || mode !== 'case') return;
    setBusy(true);
    idx = n;

    caseOut();
    stopCaseMedia();
    primeVideoAudio(n);

    setTimeout(() => {
      caseIn(n, false);
      playCaseMedia(n);

      setTimeout(() => {
        setBusy(false);
      }, 520 * D);
    }, 380 * D);
  }

  function toHero() {
    if (busy || mode !== 'case') return;
    setBusy(true);
    mode = 'hero';

    stopCaseMedia();
    document.body.classList.remove('has-sound');
    caseOut();
    screen.animate(
      [{ opacity: 1 }, { opacity: 0 }],
      { duration: 300 * D, easing: EASE, fill: 'forwards' }
    );

    document.body.classList.remove('is-case');
    frame.style.setProperty('--glide', '.9s');
    if (!RM) frame.classList.add('glide');
    place('hero');

    plate.getAnimations().forEach(a => a.cancel());
    plate.style.visibility = 'visible';
    plate.style.opacity = '1';
    plate.style.transformOrigin = '720px 478px';

    cut.getAnimations().forEach(a => a.cancel());
    cut.style.transformOrigin = 'center center';
    cut.animate(
      [
        { opacity: 0, transform: 'scale(1.12)', filter: 'blur(8px)' },
        { opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' }
      ],
      { duration: 900 * D, delay: 100 * D, easing: EASE, fill: 'forwards' }
    );

    caseplate.getAnimations().forEach(a => a.cancel());
    caseplate.style.transformOrigin = '720px 510px';
    caseplate.animate(
      [
        { opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' },
        {
          opacity: 0,
          transform: 'translate(320px, 120px) perspective(1200px) scale(0.28) rotateY(-24deg)',
          filter: 'blur(10px)'
        }
      ],
      { duration: 800 * D, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' }
    );

    plate.animate(
      [
        { transform: 'scale(1.12)', filter: 'blur(8px)' },
        { transform: 'scale(1)', filter: 'blur(0px)' }
      ],
      { duration: 900 * D, easing: EASE, fill: 'forwards' }
    );

    setTimeout(() => {
      heroIn();
    }, 250 * D);

    setTimeout(() => {
      frame.classList.remove('glide');
      setBusy(false);
    }, 1000 * D);
  }

  function expIn() {
    const vp = vpSize();
    if (isStacked(vp.W, vp.H) && expTicket.offsetHeight > 0) {
      root.style.setProperty('--exph', expTicket.offsetHeight + 'px');
      place('exp');
    }

    [expWm, mExpWm, expScript, mExpScript, expTicket, expNum]
      .forEach(el => el.getAnimations().forEach(a => a.cancel()));

    [expWm, mExpWm].forEach(el => {
      el.animate(
        [
          { opacity: 0, transform: 'translateY(60px)', clipPath: 'inset(100% 0 0 0)' },
          { opacity: 1, transform: 'none', clipPath: 'inset(0)' }
        ],
        { duration: 950 * D, easing: EASE, fill: 'forwards' }
      );
    });

    [expScript, mExpScript].forEach(el => {
      el.animate(
        [
          { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
          { opacity: 1, clipPath: 'inset(0)' }
        ],
        { duration: 750 * D, delay: 200 * D, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'forwards' }
      );
    });

    expTicket.animate(
      [
        { opacity: 0, transform: 'translateY(-60px) rotate(-5deg)', offset: 0 },
        { opacity: 1, transform: 'translateY(6px) rotate(1.1deg)', offset: 0.7 },
        { opacity: 1, transform: 'none', offset: 1 }
      ],
      { duration: 800 * D, delay: 160 * D, easing: EASE, fill: 'forwards' }
    );

    expNum.animate(
      [
        { opacity: 0, transform: 'translateY(12px)' },
        { opacity: 1, transform: 'none' }
      ],
      { duration: 550 * D, delay: 320 * D, easing: EASE, fill: 'forwards' }
    );
  }

  function expOut() {
    [expWm, mExpWm, expScript, mExpScript, expTicket, expNum]
      .forEach(el => el.getAnimations().forEach(a => a.cancel()));

    const outOpts = { duration: 360 * D, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' };
    [expWm, mExpWm].forEach(el => {
      el.animate(
        [
          { opacity: 1, transform: 'none', clipPath: 'inset(0)' },
          { opacity: 0, transform: 'translateY(-36px)', clipPath: 'inset(0)' }
        ],
        outOpts
      );
    });
    [expScript, mExpScript].forEach(el => {
      el.animate([{ opacity: 1 }, { opacity: 0 }], outOpts);
    });
    expTicket.animate(
      [
        { opacity: 1, transform: 'none' },
        { opacity: 0, transform: 'translateY(-40px) rotate(4deg)' }
      ],
      outOpts
    );
    expNum.animate(
      [
        { opacity: 1, transform: 'none' },
        { opacity: 0, transform: 'translateY(-8px)' }
      ],
      { duration: 260 * D, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' }
    );
  }

  function toEdu() {
    if (busy || mode !== 'case') return;
    setBusy(true);
    mode = 'edu';

    stopCaseMedia();
    document.body.classList.remove('has-sound', 'is-case', 'is-exp', 'is-contact');
    document.body.classList.add('is-edu');
    btnPrev.classList.remove('dim');
    btnPrevLabel.innerHTML = 'previous <br>case';
    btnNextLabel.innerHTML = 'experience';

    caseOut();
    screen.animate(
      [{ opacity: 1 }, { opacity: 0 }],
      { duration: 280 * D, easing: EASE, fill: 'forwards' }
    );

    frame.style.setProperty('--glide', '.95s');
    if (!RM) frame.classList.add('glide');
    place('edu');

    expplate.getAnimations().forEach(a => a.cancel());
    expplate.style.visibility = 'hidden';
    expplate.style.opacity = '0';
    contactplate.getAnimations().forEach(a => a.cancel());
    contactplate.style.visibility = 'hidden';
    contactplate.style.opacity = '0';
    contactcut.getAnimations().forEach(a => a.cancel());
    contactcut.style.visibility = 'hidden';
    contactcut.style.opacity = '0';
    contactTrans.getAnimations().forEach(a => a.cancel());
    contactTrans.style.visibility = 'hidden';
    contactTrans.style.opacity = '0';

    eduplate.getAnimations().forEach(a => a.cancel());
    eduplate.style.visibility = 'visible';
    eduplate.style.zIndex = '2';
    eduplate.style.transformOrigin = '720px 478px';
    eduplate.animate(
      [
        { opacity: 0, transform: 'scale(1.14)', filter: 'blur(8px)' },
        { opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' }
      ],
      { duration: 920 * D, easing: EASE, fill: 'forwards' }
    );

    // Same laptop return animation, landing smoothly onto the MacBook on the desk
    caseplate.getAnimations().forEach(a => a.cancel());
    caseplate.style.transformOrigin = '720px 510px';
    caseplate.animate(
      [
        { opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' },
        {
          opacity: 0,
          transform: 'translate(270px, 175px) perspective(1200px) scale(0.28) rotateY(-18deg)',
          filter: 'blur(10px)'
        }
      ],
      { duration: 840 * D, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' }
    );

    setTimeout(() => {
      eduIn();
    }, 240 * D);

    setTimeout(() => {
      frame.classList.remove('glide');
      setBusy(false);
    }, 1050 * D);
  }

  function eduToCase(targetIdx) {
    if (busy || mode !== 'edu') return;
    setBusy(true);
    mode = 'case';
    idx = typeof targetIdx === 'number' ? targetIdx : CASES.length - 1;

    eduOut();
    primeVideoAudio(idx);

    document.body.classList.remove('is-edu', 'is-exp');
    document.body.classList.add('is-case');
    fillCase(idx);

    frame.style.setProperty('--glide', '.9s');
    if (!RM) frame.classList.add('glide');
    place('case');

    eduplate.getAnimations().forEach(a => a.cancel());
    eduplate.style.transformOrigin = '990px 583px';
    eduplate.animate(
      [
        { opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' },
        { opacity: 0, transform: 'scale(1.18)', filter: 'blur(8px)' }
      ],
      { duration: 760 * D, easing: EASE, fill: 'forwards' }
    ).finished.then(() => {
      if (mode !== 'edu') {
        eduplate.style.visibility = 'hidden';
        eduplate.style.opacity = '0';
        eduplate.style.transform = 'none';
        eduplate.style.filter = 'none';
      }
    }).catch(() => {});

    caseplate.getAnimations().forEach(a => a.cancel());
    caseplate.style.transformOrigin = '720px 510px';
    caseplate.animate(
      [
        {
          opacity: 0,
          transform: 'translate(270px, 175px) perspective(1200px) scale(0.28) rotateY(-18deg)',
          filter: 'blur(10px)'
        },
        { opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' }
      ],
      { duration: 860 * D, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' }
    );

    setTimeout(() => {
      screen.getAnimations().forEach(a => a.cancel());
      screen.style.opacity = '1';
      caseIn(idx, true);
      playCaseMedia(idx);
    }, 460 * D);

    setTimeout(() => {
      frame.classList.remove('glide');
      setBusy(false);
    }, 1050 * D);
  }

  function eduToHero() {
    if (busy || mode !== 'edu') return;
    setBusy(true);
    mode = 'hero';

    eduOut();
    document.body.classList.remove('is-edu', 'is-exp');
    frame.style.setProperty('--glide', '.9s');
    if (!RM) frame.classList.add('glide');
    place('hero');

    plate.getAnimations().forEach(a => a.cancel());
    plate.style.visibility = 'visible';
    plate.style.opacity = '1';
    plate.style.transformOrigin = '720px 478px';
    plate.animate(
      [
        { opacity: 0, transform: 'scale(1.08)', filter: 'blur(6px)' },
        { opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' }
      ],
      { duration: 850 * D, easing: EASE, fill: 'forwards' }
    );

    cut.getAnimations().forEach(a => a.cancel());
    cut.style.transformOrigin = 'center center';
    cut.animate(
      [
        { opacity: 0, transform: 'scale(1.08)', filter: 'blur(6px)' },
        { opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' }
      ],
      { duration: 850 * D, delay: 80 * D, easing: EASE, fill: 'forwards' }
    );

    caseplate.getAnimations().forEach(a => a.cancel());
    caseplate.style.opacity = '0';
    caseplate.style.transform = 'none';
    caseplate.style.filter = 'none';

    eduplate.getAnimations().forEach(a => a.cancel());
    eduplate.animate(
      [
        { opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' },
        { opacity: 0, transform: 'scale(0.96)', filter: 'blur(6px)' }
      ],
      { duration: 700 * D, easing: EASE, fill: 'forwards' }
    ).finished.then(() => {
      if (mode !== 'edu') {
        eduplate.style.visibility = 'hidden';
        eduplate.style.opacity = '0';
        eduplate.style.transform = 'none';
        eduplate.style.filter = 'none';
      }
    }).catch(() => {});

    setTimeout(() => {
      heroIn();
    }, 240 * D);

    setTimeout(() => {
      frame.classList.remove('glide');
      setBusy(false);
    }, 1000 * D);
  }

  function eduToExp() {
    if (busy || mode !== 'edu') return;
    setBusy(true);
    mode = 'exp';

    eduOut();
    document.body.classList.remove('is-edu', 'is-case', 'is-contact');
    document.body.classList.add('is-exp');
    btnPrev.classList.remove('dim');
    btnPrevLabel.innerHTML = 'education';
    btnNextLabel.innerHTML = 'get in <br>touch';

    const vp = vpSize();
    const mobile = isStacked(vp.W, vp.H);
    frame.classList.remove('glide');
    if (!mobile && !RM) frame.classList.add('m-pan');

    requestAnimationFrame(() => requestAnimationFrame(() => {
      frame.style.setProperty('--glide', '1.05s');
      if (!RM) frame.classList.add('glide');
      frame.classList.remove('m-pan');
      place('exp');
    }));

    const panEase = 'cubic-bezier(.55, 0, .25, 1)';

    // Synchronized studio dolly-pan: eduplate glides leftward as camera tracks to expplate
    eduplate.getAnimations().forEach(a => a.cancel());
    eduplate.style.visibility = 'visible';
    eduplate.style.zIndex = '2';
    eduplate.style.transformOrigin = '680px 500px';
    eduplate.animate(
      [
        { opacity: 1, transform: 'translate(0px, 0px) scale(1)', filter: 'blur(0px)', offset: 0 },
        { opacity: 0.85, transform: 'translate(-120px, 6px) scale(1.02)', filter: 'blur(2px)', offset: 0.25 },
        { opacity: 0, transform: 'translate(-380px, 18px) scale(1.06)', filter: 'blur(4px)', offset: 0.82 },
        { opacity: 0, transform: 'translate(-405px, 20px) scale(1.07)', filter: 'blur(4px)', offset: 1 }
      ],
      { duration: 1050 * D, easing: panEase, fill: 'forwards' }
    ).finished.then(() => {
      if (mode !== 'edu') {
        eduplate.style.visibility = 'hidden';
        eduplate.style.opacity = '0';
        eduplate.style.transform = 'none';
        eduplate.style.filter = 'none';
      }
    }).catch(() => {});

    expplate.getAnimations().forEach(a => a.cancel());
    expplate.style.visibility = 'visible';
    expplate.style.zIndex = '3';
    expplate.style.transformOrigin = '520px 500px';
    expplate.animate(
      [
        { opacity: 0, transform: 'translate(220px, -12px) scale(0.95)', filter: 'blur(4px)', offset: 0 },
        { opacity: 0.55, transform: 'translate(120px, -6px) scale(0.97)', filter: 'blur(2.5px)', offset: 0.35 },
        { opacity: 1, transform: 'translate(18px, -1px) scale(0.995)', filter: 'blur(0.5px)', offset: 0.8 },
        { opacity: 1, transform: 'translate(0px, 0px) scale(1)', filter: 'blur(0px)', offset: 1 }
      ],
      { duration: 1050 * D, easing: panEase, fill: 'forwards' }
    );

    setTimeout(() => {
      expIn();
    }, 280 * D);

    setTimeout(() => {
      frame.classList.remove('glide', 'm-pan');
      setBusy(false);
    }, 1150 * D);
  }

  function expToEdu() {
    if (busy || mode !== 'exp') return;
    setBusy(true);
    mode = 'edu';

    expOut();
    document.body.classList.remove('is-exp', 'is-case');
    document.body.classList.add('is-edu');
    btnPrev.classList.remove('dim');
    btnPrevLabel.innerHTML = 'previous <br>case';
    btnNextLabel.innerHTML = 'experience';

    const vp = vpSize();
    const mobile = isStacked(vp.W, vp.H);
    frame.classList.remove('glide');
    if (!mobile && !RM) frame.classList.add('m-pan');

    requestAnimationFrame(() => requestAnimationFrame(() => {
      frame.style.setProperty('--glide', '1.05s');
      if (!RM) frame.classList.add('glide');
      frame.classList.remove('m-pan');
      place('edu');
    }));

    const panEase = 'cubic-bezier(.55, 0, .25, 1)';

    // Reverse studio dolly-pan: expplate glides rightward back to centered desk frame
    expplate.getAnimations().forEach(a => a.cancel());
    expplate.style.visibility = 'visible';
    expplate.style.zIndex = '2';
    expplate.style.transformOrigin = '520px 500px';
    expplate.animate(
      [
        { opacity: 1, transform: 'translate(0px, 0px) scale(1)', filter: 'blur(0px)', offset: 0 },
        { opacity: 0.82, transform: 'translate(80px, -4px) scale(0.98)', filter: 'blur(2px)', offset: 0.28 },
        { opacity: 0, transform: 'translate(240px, -12px) scale(0.95)', filter: 'blur(4px)', offset: 0.84 },
        { opacity: 0, transform: 'translate(260px, -14px) scale(0.95)', filter: 'blur(4px)', offset: 1 }
      ],
      { duration: 1050 * D, easing: panEase, fill: 'forwards' }
    ).finished.then(() => {
      if (mode !== 'exp') {
        expplate.style.visibility = 'hidden';
        expplate.style.opacity = '0';
        expplate.style.transform = 'none';
        expplate.style.filter = 'none';
      }
    }).catch(() => {});

    eduplate.getAnimations().forEach(a => a.cancel());
    eduplate.style.visibility = 'visible';
    eduplate.style.zIndex = '3';
    eduplate.style.transformOrigin = '680px 500px';
    eduplate.animate(
      [
        { opacity: 0, transform: 'translate(-350px, 16px) scale(1.06)', filter: 'blur(4px)', offset: 0 },
        { opacity: 0.6, transform: 'translate(-180px, 8px) scale(1.03)', filter: 'blur(2px)', offset: 0.38 },
        { opacity: 1, transform: 'translate(-20px, 1px) scale(1.005)', filter: 'blur(0.5px)', offset: 0.82 },
        { opacity: 1, transform: 'translate(0px, 0px) scale(1)', filter: 'blur(0px)', offset: 1 }
      ],
      { duration: 1050 * D, easing: panEase, fill: 'forwards' }
    );

    setTimeout(() => {
      eduIn();
    }, 280 * D);

    setTimeout(() => {
      frame.classList.remove('glide', 'm-pan');
      setBusy(false);
    }, 1150 * D);
  }

  function expToCase(targetIdx) {
    if (busy || mode !== 'exp') return;
    setBusy(true);
    mode = 'case';
    idx = typeof targetIdx === 'number' ? targetIdx : 0;

    expOut();
    primeVideoAudio(idx);

    document.body.classList.remove('is-exp', 'is-edu');
    document.body.classList.add('is-case');
    fillCase(idx);

    frame.style.setProperty('--glide', '.9s');
    if (!RM) frame.classList.add('glide');
    place('case');

    expplate.getAnimations().forEach(a => a.cancel());
    expplate.style.transformOrigin = '605px 583px';
    expplate.animate(
      [
        { opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' },
        { opacity: 0, transform: 'scale(1.22)', filter: 'blur(8px)' }
      ],
      { duration: 760 * D, easing: EASE, fill: 'forwards' }
    ).finished.then(() => {
      if (mode !== 'exp') {
        expplate.style.visibility = 'hidden';
        expplate.style.opacity = '0';
        expplate.style.transform = 'none';
        expplate.style.filter = 'none';
      }
    }).catch(() => {});

    caseplate.getAnimations().forEach(a => a.cancel());
    caseplate.style.transformOrigin = '720px 510px';
    caseplate.animate(
      [
        {
          opacity: 0,
          transform: 'translate(-115px, 178px) perspective(1200px) scale(0.28) rotateY(16deg)',
          filter: 'blur(10px)'
        },
        { opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' }
      ],
      { duration: 860 * D, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' }
    );

    setTimeout(() => {
      screen.getAnimations().forEach(a => a.cancel());
      screen.style.opacity = '1';
      caseIn(idx, true);
      playCaseMedia(idx);
    }, 460 * D);

    setTimeout(() => {
      frame.classList.remove('glide');
      setBusy(false);
    }, 1050 * D);
  }

  function expToHero() {
    if (busy || mode !== 'exp') return;
    setBusy(true);
    mode = 'hero';

    expOut();
    document.body.classList.remove('is-exp', 'is-edu');
    frame.style.setProperty('--glide', '.9s');
    if (!RM) frame.classList.add('glide');
    place('hero');

    plate.getAnimations().forEach(a => a.cancel());
    plate.style.visibility = 'visible';
    plate.style.opacity = '1';
    plate.style.transformOrigin = '720px 478px';
    plate.animate(
      [
        { opacity: 0, transform: 'scale(1.08)', filter: 'blur(6px)' },
        { opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' }
      ],
      { duration: 850 * D, easing: EASE, fill: 'forwards' }
    );

    cut.getAnimations().forEach(a => a.cancel());
    cut.style.transformOrigin = 'center center';
    cut.animate(
      [
        { opacity: 0, transform: 'scale(1.08)', filter: 'blur(6px)' },
        { opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' }
      ],
      { duration: 850 * D, delay: 80 * D, easing: EASE, fill: 'forwards' }
    );

    caseplate.getAnimations().forEach(a => a.cancel());
    caseplate.style.opacity = '0';
    caseplate.style.transform = 'none';
    caseplate.style.filter = 'none';

    eduplate.getAnimations().forEach(a => a.cancel());
    eduplate.style.visibility = 'hidden';
    eduplate.style.opacity = '0';
    eduplate.style.transform = 'none';
    eduplate.style.filter = 'none';

    expplate.getAnimations().forEach(a => a.cancel());
    expplate.style.transformOrigin = '520px 500px';
    expplate.animate(
      [
        { opacity: 1, transform: 'translate(0px, 0px) scale(1)', filter: 'blur(0px)' },
        { opacity: 0, transform: 'translate(140px, -10px) scale(0.94)', filter: 'blur(6px)' }
      ],
      { duration: 720 * D, easing: EASE, fill: 'forwards' }
    ).finished.then(() => {
      if (mode !== 'exp') {
        expplate.style.visibility = 'hidden';
        expplate.style.opacity = '0';
        expplate.style.transform = 'none';
        expplate.style.filter = 'none';
      }
    }).catch(() => {});

    setTimeout(() => {
      heroIn();
    }, 240 * D);

    setTimeout(() => {
      frame.classList.remove('glide');
      setBusy(false);
    }, 1000 * D);
  }

  function contactIn() {
    const vp = vpSize();
    if (isStacked(vp.W, vp.H) && contactTicket.offsetHeight > 0) {
      root.style.setProperty('--ch', contactTicket.offsetHeight + 'px');
      place('contact');
    }

    [contactWm, mContactWm, contactScript, mContactScript, contactTicket, contactLeadK, contactLeadTitle, contactLeadText, contactNum]
      .forEach(el => el.getAnimations().forEach(a => a.cancel()));

    [contactWm, mContactWm].forEach(el => {
      el.animate(
        [
          { opacity: 0, transform: 'translateY(60px)', clipPath: 'inset(100% 0 0 0)' },
          { opacity: 1, transform: 'none', clipPath: 'inset(0)' }
        ],
        { duration: 950 * D, easing: EASE, fill: 'forwards' }
      );
    });

    [contactScript, mContactScript].forEach(el => {
      el.animate(
        [
          { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
          { opacity: 1, clipPath: 'inset(0)' }
        ],
        { duration: 750 * D, delay: 200 * D, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'forwards' }
      );
    });

    contactTicket.style.opacity = '0';
    contactTicket.style.transform = '';
    const ctAnim = contactTicket.animate(
      [
        { opacity: 0, transform: 'translateY(-56px) rotate(-4.5deg)', offset: 0 },
        { opacity: 1, transform: 'translateY(6px) rotate(1deg)', offset: 0.7 },
        { opacity: 1, transform: 'none', offset: 1 }
      ],
      { duration: 820 * D, delay: 140 * D, easing: EASE, fill: 'forwards' }
    );
    ctAnim.finished.then(() => {
      if (mode === 'contact') {
        contactTicket.style.opacity = '1';
        ctAnim.cancel();
      }
    }).catch(() => {});

    [contactLeadK, contactLeadTitle, contactLeadText, contactNum].forEach((el, k) => {
      el.animate(
        [
          { opacity: 0, transform: 'translateY(14px)' },
          { opacity: 1, transform: 'none' }
        ],
        { duration: 600 * D, delay: (200 + k * 70) * D, easing: EASE, fill: 'forwards' }
      );
    });
  }

  function contactOut() {
    [contactWm, mContactWm, contactScript, mContactScript, contactTicket, contactLeadK, contactLeadTitle, contactLeadText, contactNum]
      .forEach(el => el.getAnimations().forEach(a => a.cancel()));
    contactTicket.style.transform = '';

    const outOpts = { duration: 360 * D, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' };
    [contactWm, mContactWm].forEach(el => {
      el.animate(
        [
          { opacity: 1, transform: 'none', clipPath: 'inset(0)' },
          { opacity: 0, transform: 'translateY(-36px)', clipPath: 'inset(0)' }
        ],
        outOpts
      );
    });
    [contactScript, mContactScript].forEach(el => {
      el.animate([{ opacity: 1 }, { opacity: 0 }], outOpts);
    });
    contactTicket.animate(
      [
        { opacity: 1, transform: 'none' },
        { opacity: 0, transform: 'translateY(-40px) rotate(4deg)' }
      ],
      outOpts
    );
    [contactLeadK, contactLeadTitle, contactLeadText, contactNum].forEach((el, k) => {
      el.animate(
        [
          { opacity: 1, transform: 'none' },
          { opacity: 0, transform: 'translateY(-10px)' }
        ],
        { duration: 280 * D, delay: k * 35 * D, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' }
      );
    });
  }

  function arriveContact(fromVideo) {
    mode = 'contact';
    isContactTrans = false;
    contactScrollBoost = 0;

    document.body.classList.remove('is-hero', 'is-case', 'is-edu', 'is-exp', 'has-sound');
    document.body.classList.add('is-contact');
    btnPrev.classList.remove('dim');
    btnPrevLabel.innerHTML = 'experience';
    btnNextLabel.innerHTML = 'back to <br>studio';

    expplate.getAnimations().forEach(a => a.cancel());
    expplate.style.visibility = 'hidden';
    expplate.style.opacity = '0';
    expplate.style.transform = 'none';
    expplate.style.filter = 'none';

    contactplate.getAnimations().forEach(a => a.cancel());
    contactplate.style.visibility = 'visible';
    contactplate.style.zIndex = '2';
    contactplate.style.opacity = '1';
    contactplate.style.transform = 'none';
    contactplate.style.filter = 'none';

    contactcut.getAnimations().forEach(a => a.cancel());
    contactcut.style.visibility = 'visible';
    contactcut.style.zIndex = '5';
    contactcut.style.opacity = '1';
    contactcut.style.transform = 'none';
    contactcut.style.filter = 'none';

    if (fromVideo && !RM) {
      contactTrans.animate(
        [{ opacity: 1 }, { opacity: 0 }],
        { duration: 320, easing: EASE, fill: 'forwards' }
      ).finished.then(() => {
        contactTrans.pause();
        contactTrans.style.visibility = 'hidden';
        contactTrans.style.opacity = '0';
      }).catch(() => {});
    } else {
      contactTrans.pause();
      contactTrans.getAnimations().forEach(a => a.cancel());
      contactTrans.style.visibility = 'hidden';
      contactTrans.style.opacity = '0';
    }

    place('contact');
    contactIn();

    setTimeout(() => {
      frame.classList.remove('glide');
      setBusy(false);
    }, 650 * D);
  }

  function expToContact() {
    if (busy || mode !== 'exp') return;
    setBusy(true);
    isContactTrans = true;
    contactScrollBoost = 0;
    expOut();

    document.body.classList.remove('is-exp', 'is-edu', 'is-case');

    setTimeout(() => {
      if (RM || !contactTransReady) {
        contactplate.getAnimations().forEach(a => a.cancel());
        contactplate.style.visibility = 'visible';
        contactplate.style.zIndex = '3';
        contactplate.animate(
          [{ opacity: 0 }, { opacity: 1 }],
          { duration: 550 * D, easing: EASE, fill: 'forwards' }
        );
        setTimeout(() => arriveContact(false), 550 * D);
        return;
      }

      try { contactTrans.currentTime = 0; } catch {}
      contactTrans.playbackRate = 1.35;
      contactTrans.getAnimations().forEach(a => a.cancel());
      contactTrans.style.visibility = 'visible';
      contactTrans.style.zIndex = '4';
      contactTrans.animate(
        [{ opacity: 0 }, { opacity: 1 }],
        { duration: 200, easing: 'ease-out', fill: 'forwards' }
      );

      // Prepare crisp end-frame image underneath so the video locks seamlessly onto Confident_Contact_Desk_Portrait
      contactplate.getAnimations().forEach(a => a.cancel());
      contactplate.style.visibility = 'visible';
      contactplate.style.zIndex = '2';
      contactplate.style.opacity = '1';

      frame.style.setProperty('--glide', '0.9s');
      frame.classList.add('glide');
      place('contact');

      let done = false;
      const finishVideo = () => {
        if (done) return;
        done = true;
        arriveContact(true);
      };

      const tick = () => {
        if (done) return;
        const dur = contactTrans.duration || 4.04;
        const p = contactTrans.currentTime / dur;
        // Organic ease + scroll-active acceleration when viewer scrolls continuously
        const baseRate = 1.3 + 0.55 * Math.sin(Math.PI * Math.min(p * 1.05, 1));
        contactScrollBoost = Math.max(0, contactScrollBoost * 0.92);
        contactTrans.playbackRate = Math.min(2.8, Math.max(1.05, baseRate + contactScrollBoost));
        if (contactTrans.ended || p >= 0.965) {
          finishVideo();
          return;
        }
        requestAnimationFrame(tick);
      };

      contactTrans.play().then(() => {
        requestAnimationFrame(tick);
      }).catch(() => {
        finishVideo();
      });

      setTimeout(finishVideo, 3600);
    }, 280 * D);
  }

  function toContactDirect() {
    if (busy || mode === 'contact') return;
    if (mode === 'exp') {
      expToContact();
      return;
    }
    setBusy(true);
    const prevMode = mode;
    mode = 'contact';

    if (prevMode === 'hero') heroOut();
    else if (prevMode === 'case') {
      stopCaseMedia();
      caseOut();
      screen.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 280 * D, easing: EASE, fill: 'forwards' });
    } else if (prevMode === 'edu') eduOut();

    document.body.classList.remove('has-sound', 'is-case', 'is-edu', 'is-exp');
    document.body.classList.add('is-contact');
    btnPrev.classList.remove('dim');
    btnPrevLabel.innerHTML = 'experience';
    btnNextLabel.innerHTML = 'back to <br>studio';

    frame.style.setProperty('--glide', '.9s');
    if (!RM) frame.classList.add('glide');
    place('contact');

    if (prevMode === 'hero') {
      plate.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 480 * D, easing: EASE, fill: 'forwards' })
        .finished.then(() => { plate.style.visibility = 'hidden'; }).catch(() => {});
      cut.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420 * D, easing: EASE, fill: 'forwards' });
    } else if (prevMode === 'case') {
      caseplate.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 520 * D, easing: EASE, fill: 'forwards' });
    } else if (prevMode === 'edu') {
      eduplate.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 520 * D, easing: EASE, fill: 'forwards' })
        .finished.then(() => { eduplate.style.visibility = 'hidden'; eduplate.style.opacity = '0'; }).catch(() => {});
    }

    contactplate.getAnimations().forEach(a => a.cancel());
    contactplate.style.visibility = 'visible';
    contactplate.style.zIndex = '3';
    contactplate.style.transformOrigin = '720px 405px';
    contactplate.animate(
      [
        { opacity: 0, transform: 'scale(1.06)', filter: 'blur(6px)' },
        { opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' }
      ],
      { duration: 760 * D, easing: EASE, fill: 'forwards' }
    );

    contactcut.getAnimations().forEach(a => a.cancel());
    contactcut.style.visibility = 'visible';
    contactcut.style.zIndex = '5';
    contactcut.style.transformOrigin = '720px 405px';
    contactcut.animate(
      [
        { opacity: 0, transform: 'scale(1.06)', filter: 'blur(6px)' },
        { opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' }
      ],
      { duration: 760 * D, easing: EASE, fill: 'forwards' }
    );

    setTimeout(() => contactIn(), 240 * D);
    setTimeout(() => {
      frame.classList.remove('glide');
      setBusy(false);
    }, 950 * D);
  }

  function contactToExp() {
    if (busy || mode !== 'contact') return;
    setBusy(true);
    mode = 'exp';

    contactOut();
    document.body.classList.remove('is-contact', 'is-edu', 'is-case');
    document.body.classList.add('is-exp');
    btnPrev.classList.remove('dim');
    btnPrevLabel.innerHTML = 'education';
    btnNextLabel.innerHTML = 'get in <br>touch';

    const vp = vpSize();
    const mobile = isStacked(vp.W, vp.H);
    frame.classList.remove('glide');
    if (!mobile && !RM) frame.classList.add('m-pan');

    requestAnimationFrame(() => requestAnimationFrame(() => {
      frame.style.setProperty('--glide', '1.0s');
      if (!RM) frame.classList.add('glide');
      frame.classList.remove('m-pan');
      place('exp');
    }));

    const panEase = 'cubic-bezier(.55, 0, .25, 1)';
    contactplate.getAnimations().forEach(a => a.cancel());
    contactplate.style.visibility = 'visible';
    contactplate.style.zIndex = '2';
    contactplate.style.transformOrigin = '700px 500px';
    contactplate.animate(
      [
        { opacity: 1, transform: 'translate(0px, 0px) scale(1)', filter: 'blur(0px)' },
        { opacity: 0, transform: 'translate(220px, -10px) scale(0.96)', filter: 'blur(4px)' }
      ],
      { duration: 960 * D, easing: panEase, fill: 'forwards' }
    ).finished.then(() => {
      if (mode !== 'contact') {
        contactplate.style.visibility = 'hidden';
        contactplate.style.opacity = '0';
        contactplate.style.transform = 'none';
        contactplate.style.filter = 'none';
      }
    }).catch(() => {});

    contactcut.getAnimations().forEach(a => a.cancel());
    contactcut.style.visibility = 'visible';
    contactcut.style.zIndex = '5';
    contactcut.style.transformOrigin = '700px 500px';
    contactcut.animate(
      [
        { opacity: 1, transform: 'translate(0px, 0px) scale(1)', filter: 'blur(0px)' },
        { opacity: 0, transform: 'translate(220px, -10px) scale(0.96)', filter: 'blur(4px)' }
      ],
      { duration: 960 * D, easing: panEase, fill: 'forwards' }
    ).finished.then(() => {
      if (mode !== 'contact') {
        contactcut.style.visibility = 'hidden';
        contactcut.style.opacity = '0';
        contactcut.style.transform = 'none';
        contactcut.style.filter = 'none';
      }
    }).catch(() => {});

    expplate.getAnimations().forEach(a => a.cancel());
    expplate.style.visibility = 'visible';
    expplate.style.zIndex = '3';
    expplate.style.transformOrigin = '520px 500px';
    expplate.animate(
      [
        { opacity: 0, transform: 'translate(-180px, 10px) scale(1.04)', filter: 'blur(4px)' },
        { opacity: 1, transform: 'translate(0px, 0px) scale(1)', filter: 'blur(0px)' }
      ],
      { duration: 960 * D, easing: panEase, fill: 'forwards' }
    );

    setTimeout(() => expIn(), 260 * D);
    setTimeout(() => {
      frame.classList.remove('glide', 'm-pan');
      setBusy(false);
    }, 1050 * D);
  }

  function contactToCase(targetIdx) {
    if (busy || mode !== 'contact') return;
    setBusy(true);
    mode = 'case';
    idx = typeof targetIdx === 'number' ? targetIdx : 0;

    contactOut();
    primeVideoAudio(idx);

    document.body.classList.remove('is-contact', 'is-exp', 'is-edu');
    document.body.classList.add('is-case');
    fillCase(idx);

    frame.style.setProperty('--glide', '.9s');
    if (!RM) frame.classList.add('glide');
    place('case');

    contactplate.getAnimations().forEach(a => a.cancel());
    contactplate.style.transformOrigin = '320px 580px';
    contactplate.animate(
      [
        { opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' },
        { opacity: 0, transform: 'scale(1.22)', filter: 'blur(8px)' }
      ],
      { duration: 760 * D, easing: EASE, fill: 'forwards' }
    ).finished.then(() => {
      if (mode !== 'contact') {
        contactplate.style.visibility = 'hidden';
        contactplate.style.opacity = '0';
        contactplate.style.transform = 'none';
        contactplate.style.filter = 'none';
      }
    }).catch(() => {});

    contactcut.getAnimations().forEach(a => a.cancel());
    contactcut.style.transformOrigin = '320px 580px';
    contactcut.animate(
      [
        { opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' },
        { opacity: 0, transform: 'scale(1.22)', filter: 'blur(8px)' }
      ],
      { duration: 760 * D, easing: EASE, fill: 'forwards' }
    ).finished.then(() => {
      if (mode !== 'contact') {
        contactcut.style.visibility = 'hidden';
        contactcut.style.opacity = '0';
        contactcut.style.transform = 'none';
        contactcut.style.filter = 'none';
      }
    }).catch(() => {});

    caseplate.getAnimations().forEach(a => a.cancel());
    caseplate.style.transformOrigin = '720px 510px';
    caseplate.animate(
      [
        {
          opacity: 0,
          transform: 'translate(-220px, 160px) perspective(1200px) scale(0.26) rotateY(22deg)',
          filter: 'blur(10px)'
        },
        { opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' }
      ],
      { duration: 860 * D, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' }
    );

    setTimeout(() => {
      screen.getAnimations().forEach(a => a.cancel());
      screen.style.opacity = '1';
      caseIn(idx, true);
      playCaseMedia(idx);
    }, 460 * D);

    setTimeout(() => {
      frame.classList.remove('glide');
      setBusy(false);
    }, 1050 * D);
  }

  function contactToHero() {
    if (busy || mode !== 'contact') return;
    setBusy(true);
    mode = 'hero';

    contactOut();
    document.body.classList.remove('is-contact', 'is-exp', 'is-edu');
    frame.style.setProperty('--glide', '.9s');
    if (!RM) frame.classList.add('glide');
    place('hero');

    plate.getAnimations().forEach(a => a.cancel());
    plate.style.visibility = 'visible';
    plate.style.opacity = '1';
    plate.style.transformOrigin = '720px 478px';
    plate.animate(
      [
        { opacity: 0, transform: 'scale(1.08)', filter: 'blur(6px)' },
        { opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' }
      ],
      { duration: 850 * D, easing: EASE, fill: 'forwards' }
    );

    cut.getAnimations().forEach(a => a.cancel());
    cut.style.transformOrigin = 'center center';
    cut.animate(
      [
        { opacity: 0, transform: 'scale(1.08)', filter: 'blur(6px)' },
        { opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' }
      ],
      { duration: 850 * D, delay: 80 * D, easing: EASE, fill: 'forwards' }
    );

    caseplate.getAnimations().forEach(a => a.cancel());
    caseplate.style.opacity = '0';
    caseplate.style.transform = 'none';
    caseplate.style.filter = 'none';

    eduplate.getAnimations().forEach(a => a.cancel());
    eduplate.style.visibility = 'hidden';
    eduplate.style.opacity = '0';

    expplate.getAnimations().forEach(a => a.cancel());
    expplate.style.visibility = 'hidden';
    expplate.style.opacity = '0';

    contactplate.getAnimations().forEach(a => a.cancel());
    contactplate.style.transformOrigin = '720px 500px';
    contactplate.animate(
      [
        { opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' },
        { opacity: 0, transform: 'scale(0.94)', filter: 'blur(6px)' }
      ],
      { duration: 720 * D, easing: EASE, fill: 'forwards' }
    ).finished.then(() => {
      if (mode !== 'contact') {
        contactplate.style.visibility = 'hidden';
        contactplate.style.opacity = '0';
        contactplate.style.transform = 'none';
        contactplate.style.filter = 'none';
      }
    }).catch(() => {});

    contactcut.getAnimations().forEach(a => a.cancel());
    contactcut.style.transformOrigin = '720px 500px';
    contactcut.animate(
      [
        { opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' },
        { opacity: 0, transform: 'scale(0.94)', filter: 'blur(6px)' }
      ],
      { duration: 720 * D, easing: EASE, fill: 'forwards' }
    ).finished.then(() => {
      if (mode !== 'contact') {
        contactcut.style.visibility = 'hidden';
        contactcut.style.opacity = '0';
        contactcut.style.transform = 'none';
        contactcut.style.filter = 'none';
      }
    }).catch(() => {});

    setTimeout(() => heroIn(), 240 * D);
    setTimeout(() => {
      frame.classList.remove('glide');
      setBusy(false);
    }, 1000 * D);
  }

  function nextCase() {
    if (busy) return;
    if (mode === 'hero') {
      toCase();
    } else if (mode === 'case') {
      if (idx < CASES.length - 1) {
        swapTo(idx + 1);
      } else {
        toEdu();
      }
    } else if (mode === 'edu') {
      eduToExp();
    } else if (mode === 'exp') {
      expToContact();
    } else if (mode === 'contact') {
      contactToHero();
    }
  }

  function prevCase() {
    if (busy) return;
    if (mode === 'contact') {
      contactToExp();
    } else if (mode === 'exp') {
      expToEdu();
    } else if (mode === 'edu') {
      eduToCase(CASES.length - 1);
    } else if (mode === 'case') {
      if (idx === 0) {
        toHero();
      } else {
        swapTo(idx - 1);
      }
    }
  }

  // Interactive 3D tilt on Contact Directory ticket
  contactTicket.addEventListener('pointermove', e => {
    const vp = vpSize();
    if (RM || mode !== 'contact' || busy || isStacked(vp.W, vp.H) || e.pointerType === 'touch') return;
    const rect = contactTicket.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    contactTicket.style.transform = `rotateX(${(-ny * 5.5).toFixed(2)}deg) rotateY(${(nx * 6.5).toFixed(2)}deg)`;
  });
  contactTicket.addEventListener('pointerleave', () => {
    contactTicket.style.transform = '';
  });

  // One-click Gmail copy helper
  let copyTimer = null;
  btnCopyEmail.addEventListener('click', e => {
    e.preventDefault();
    e.stopPropagation();
    const email = 'ranjanthakurggn@gmail.com';
    const doneCopy = () => {
      btnCopyEmail.textContent = 'copied';
      btnCopyEmail.classList.add('is-copied');
      btnCopyEmail.setAttribute('aria-label', 'Copied ranjanthakurggn@gmail.com');
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        btnCopyEmail.textContent = 'copy';
        btnCopyEmail.classList.remove('is-copied');
        btnCopyEmail.setAttribute('aria-label', 'Copy email address ranjanthakurggn@gmail.com');
      }, 2200);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(doneCopy).catch(() => {
        const ta = document.createElement('textarea');
        ta.value = email;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch {}
        ta.remove();
        doneCopy();
      });
    } else {
      const ta = document.createElement('textarea');
      ta.value = email;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch {}
      ta.remove();
      doneCopy();
    }
  });

  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = contactName.value.trim();
    const email = contactEmail.value.trim();
    const message = contactMessage.value.trim();

    if (name.length < 2) {
      contactName.focus();
      contactFormStatus.textContent = 'Please enter your name.';
      return;
    }
    if (!contactEmail.checkValidity()) {
      contactEmail.focus();
      contactFormStatus.textContent = 'Please enter a valid email address.';
      return;
    }
    if (message.length < 10) {
      contactMessage.focus();
      contactFormStatus.textContent = 'Please write a message of at least 10 characters.';
      return;
    }

    const subject = `Portfolio enquiry from ${name}`;
    const body = `Hi Ranjan,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}`;
    contactFormStatus.textContent = 'Opening your email app…';
    window.location.href = `mailto:ranjanthakurggn@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  // Click bindings
  btnPortfolio.addEventListener('click', () => {
    if (mode === 'hero') toCase();
    else if (mode === 'edu') eduToCase(0);
    else if (mode === 'exp') expToCase(0);
    else if (mode === 'contact') contactToCase(0);
  });
  btnStudio.addEventListener('click', () => {
    if (mode === 'case') toHero();
    else if (mode === 'edu') eduToHero();
    else if (mode === 'exp') expToHero();
    else if (mode === 'contact') contactToHero();
  });
  btnLogo.addEventListener('click', () => {
    if (mode === 'case') toHero();
    else if (mode === 'edu') eduToHero();
    else if (mode === 'exp') expToHero();
    else if (mode === 'contact') contactToHero();
  });
  btnDiscuss.addEventListener('click', e => {
    e.preventDefault();
    toContactDirect();
  });

  btnPrev.addEventListener('click', prevCase);
  btnNext.addEventListener('click', nextCase);
  screenHit.addEventListener('click', nextCase);
  btnSound.addEventListener('click', e => {
    e.stopPropagation();
    const v = activeVideo();
    if (!v) return;
    const currentlyMuted = Boolean(v.muted);
    userMuted = !currentlyMuted;
    v.muted = userMuted;
    v.volume = 1;
    if (!userMuted && v.paused && mode === 'case') {
      v.play().catch(() => {});
    }
    syncSoundBtn();
  });

  // Wheel navigation
  window.addEventListener('wheel', e => {
    e.preventDefault();
    if (isContactTrans) {
      if (e.deltaY > 6) contactScrollBoost = Math.min(1.3, contactScrollBoost + 0.35);
      return;
    }
    if (busy) return;
    const now = performance.now();
    if (now - lastWheel < 900) return;
    if (Math.abs(e.deltaY) < 18) return;

    if (mode === 'hero' && e.deltaY >= 18) {
      lastWheel = now;
      toCase();
    } else if (mode === 'case' || mode === 'edu' || mode === 'exp' || mode === 'contact') {
      if (e.deltaY >= 18) {
        lastWheel = now;
        nextCase();
      } else if (e.deltaY <= -18) {
        lastWheel = now;
        prevCase();
      }
    }
  }, { passive: false });

  // Touch navigation (preserves internal card scroll on compact screens + boosts contact transition video)
  let tx = 0;
  let ty = 0;
  let lastTy = 0;
  let touchScrollEl = null;

  function findScrollableCard(target) {
    const card = target && target.closest ? target.closest('.edu-ticket, .exp-ticket, .contact-ticket') : null;
    if (card && card.scrollHeight > card.clientHeight + 2) return card;
    return null;
  }

  window.addEventListener('touchstart', e => {
    if (e.touches.length !== 1) return;
    tx = e.touches[0].clientX;
    ty = e.touches[0].clientY;
    lastTy = ty;
    touchScrollEl = findScrollableCard(e.target);
  }, { passive: true });

  window.addEventListener('touchmove', e => {
    if (isContactTrans && e.touches.length === 1) {
      const cy = e.touches[0].clientY;
      if (lastTy - cy > 4) contactScrollBoost = Math.min(1.3, contactScrollBoost + 0.25);
      lastTy = cy;
    }
    if (touchScrollEl) return;
    e.preventDefault();
  }, { passive: false });

  window.addEventListener('touchend', e => {
    const wasScrollCard = Boolean(touchScrollEl);
    touchScrollEl = null;
    if (busy || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - tx;
    const dy = e.changedTouches[0].clientY - ty;
    if (wasScrollCard && Math.abs(dy) >= Math.abs(dx)) return;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 40) return;

    if (mode === 'hero') {
      if (dy <= -40 && Math.abs(dy) >= Math.abs(dx)) {
        toCase();
      }
    } else if (mode === 'case' || mode === 'edu' || mode === 'exp' || mode === 'contact') {
      if (Math.abs(dy) >= Math.abs(dx)) {
        if (dy <= -40) nextCase();
        else if (dy >= 40) prevCase();
      } else {
        if (dx <= -40) nextCase();
        else if (dx >= 40) prevCase();
      }
    }
  }, { passive: true });

  // Keyboard navigation
  window.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key;
    if (k === 'ArrowDown' || k === 'PageDown' || e.code === 'Space') {
      if (e.code === 'Space' && e.target && (e.target.tagName === 'BUTTON' || e.target.tagName === 'A')) return;
      e.preventDefault();
      if (mode === 'hero') toCase();
      else nextCase();
    } else if (k === 'ArrowRight' && (mode === 'case' || mode === 'edu' || mode === 'exp' || mode === 'contact')) {
      e.preventDefault();
      nextCase();
    } else if ((k === 'ArrowUp' || k === 'PageUp' || k === 'ArrowLeft') && (mode === 'case' || mode === 'edu' || mode === 'exp' || mode === 'contact')) {
      e.preventDefault();
      prevCase();
    }
  });

  // Resize handler (glide removed)
  const onViewportResize = () => {
    frame.classList.remove('glide');
    place(mode);
  };
  window.addEventListener('resize', onViewportResize);
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', onViewportResize);
  }

  // Initial placement & entrance gate
  place('hero');

  const cutLoaded = cut.complete
    ? Promise.resolve()
    : new Promise(res => {
        cut.addEventListener('load', res, { once: true });
        cut.addEventListener('error', res, { once: true });
      });

  Promise.race([
    Promise.all([document.fonts.ready, plateReady, cutLoaded]),
    new Promise(res => setTimeout(res, 2500))
  ]).then(() => requestAnimationFrame(enter));

  setTimeout(enter, 4000);
})();
}
