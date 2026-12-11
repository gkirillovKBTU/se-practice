import { locales } from './locales.js';
import { stops, stopForEnemy, voyageStatus, composeUrl } from './voyage.js';
import { makeScene } from './scene.js';
import { makeOceanScenery } from './ocean-scenery.js';
import { mountWater } from './water.js';
import { mountIsland } from './island.js';
import { mountStopIslands } from './stop-islands.js';
import { keepAfloat, keepInChannel } from './coast.js';
import { routePosition, pursuitFrame } from './pursuit.js';
import { unit, follow, shotFlightMs, shotImpactMs, sinkingMs } from './animation.js';

export function mountPortfolio(root) {
  const projectIds = Object.keys(locales.en.projects);
  root.innerHTML = `
    <a class="skip" href="#education" data-text="skip"></a>
    <header class="masthead">
      <a class="brand" href="#top" data-text="brand"></a>
      <nav class="languages" data-label="language">
        <button type="button" data-lang="en" lang="en">EN</button>
        <button type="button" data-lang="ru" lang="ru">RU</button>
        <button type="button" data-lang="kk" lang="kk">KZ</button>
      </nav>
    </header>
    <canvas class="water" aria-hidden="true"></canvas>
    <canvas class="ocean-objects" aria-hidden="true"></canvas>
    <canvas class="scene" aria-hidden="true"></canvas>
    <canvas class="scene effects" aria-hidden="true"></canvas>
    <main id="top">
      <section class="hero">
        <h1 data-text="hero"></h1>
      </section>
      <div class="route">
        ${stops.map((id, index) => `
          <section class="stop" id="${id}" data-side="${index % 2 ? 'right' : 'left'}">
            <div class="stop-island">
              <canvas class="stop-art" aria-hidden="true"></canvas>
              <article class="card">
                <h2></h2>
                <p class="summary"></p>
                <button class="chain" type="button" data-chain="intact" aria-expanded="false" aria-controls="${id}-details">
                  <span class="chain-hardware" aria-hidden="true">
                    <span class="chain-anchor"></span>
                    <span class="chain-half chain-half--left">
                      ${'<span class="chain-link"></span>'.repeat(5)}
                    </span>
                    <span class="chain-joint">
                      <span class="chain-fragment"></span><span class="chain-fragment"></span>
                    </span>
                    <span class="chain-half chain-half--right">
                      ${'<span class="chain-link"></span>'.repeat(5)}
                    </span>
                    <span class="chain-anchor"></span>
                  </span>
                  <span class="chain-label"></span>
                </button>
                <div class="details" id="${id}-details" aria-hidden="true" tabindex="-1" inert>
                  <div class="details-inner">
                    <p class="detail-copy"></p>
                    ${id === 'achievement' ? `
                      <section id="project" aria-labelledby="projects-title">
                        <h3 id="projects-title" data-text="projectsHeading"></h3>
                        ${projectIds.map(projectId => `
                          <section class="project-entry" id="${projectId}" aria-labelledby="${projectId}-title">
                            <h4 id="${projectId}-title"></h4>
                            <p></p>
                          </section>`).join('')}
                      </section>` : ''}
                  </div>
                </div>
              </article>
            </div>
          </section>`).join('')}
      </div>
      <div class="island" id="port">
        <canvas class="island-art" aria-hidden="true"></canvas>
        <section class="harbor">
          <h2 data-text="port"></h2>
          <p class="ending" role="status"></p>
          <a id="missed" class="button" data-text="missed" hidden></a>
        </section>
        <footer class="contact" id="contact">
          <h2 data-text="contact"></h2>
          <form novalidate>
            <label><span data-text="reply"></span><input name="reply" type="email" required maxlength="254"></label>
            <label><span data-text="message"></span><textarea name="message" rows="4" required maxlength="1200"></textarea></label>
            <button class="button" data-text="send"></button>
            <p class="form-status" role="status"></p>
          </form>
          <p class="privacy" data-text="privacy"></p>
        </footer>
      </div>
    </main>`;

  const sections = stops.map(id => root.querySelector('#' + id));
  const stopArt = sections.map(section => ({
    id: section.id, side: section.dataset.side, canvas: section.querySelector('.stop-art')
  }));
  const unmountStopIslands = mountStopIslands(stopArt);
  const island = root.querySelector('#port');
  const harbor = island.querySelector('.harbor');
  const unmountIsland = mountIsland(island.querySelector('.island-art'));
  const missed = root.querySelector('#missed');
  const canvas = root.querySelector('.scene');
  const scene = makeScene(canvas, root.querySelector('.effects'));
  const drawOcean = makeOceanScenery(root.querySelector('.ocean-objects'));
  const graphicAvailable = Boolean(scene);
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const unmountWater = mountWater(root.querySelector('.water'), media);
  const reviewed = new Set();
  const form = root.querySelector('form');
  const contact = globalThis.VOYAGE_CONTACT || '';
  const configured = Boolean(composeUrl(contact, '', '', ''));
  let locale = locales.en;
  let frame = 0;
  const shots = new Map();
  const fleet = new Map();
  let pose;
  let lastDraw;
  let lossStarted;
  let formState = configured ? '' : 'disabled';

  function renderLanguage(code) {
    locale = locales[code];
    document.documentElement.lang = code;
    document.title = locale.title;
    document.querySelector('meta[name="description"]').content = locale.description;
    root.querySelectorAll('[data-text]').forEach(element => {
      element.textContent = locale[element.dataset.text];
    });
    root.querySelector('[data-label]').setAttribute('aria-label', locale.language);
    root.querySelectorAll('[data-lang]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.lang === code));
    });
    sections.forEach(section => {
      const [title, summary, details] = locale.sections[section.id];
      section.querySelector('h2').textContent = title;
      section.querySelector('.summary').textContent = summary;
      section.querySelector('.detail-copy').textContent = details;
      labelChain(section);
    });
    projectIds.forEach(id => {
      const [title, summary] = locale.projects[id];
      const project = root.querySelector('#' + id);
      project.querySelector('h4').textContent = title;
      project.querySelector('p').textContent = summary;
    });
    form.querySelector('.form-status').textContent = locale[formState] || '';
    scheduleDraw();
  }

  function labelChain(section) {
    const button = section.querySelector('.chain');
    const key = media.matches || !graphicAvailable ? 'more' : 'unlock';
    button.querySelector('.chain-label').textContent = locale[key];
  }

  function draw(now = performance.now()) {
    frame = 0;
    const width = document.documentElement.clientWidth;
    const height = window.innerHeight;
    const mobile = width <= 720;
    const anchor = height * (mobile ? .34 : .46);
    const islandBounds = island.getBoundingClientRect();
    const portTop = islandBounds.top;
    const atPort = portTop <= anchor;
    const rects = sections.map(section => section.getBoundingClientRect());
    const passed = atPort ? stops.length : rects.filter(rect => rect.bottom < anchor).length;
    const { enemies, threats, ending } = voyageStatus(reviewed, passed, atPort);
    if (ending === 'lost') lossStarted ??= now;
    else lossStarted = undefined;
    const lossDuration = sinkingMs + (threats.includes('plans') ? shotFlightMs : 0);
    const losing = lossStarted !== undefined && now - lossStarted < lossDuration;
    const outcome = root.querySelector('.ending');
    const displayedEnding = losing && !media.matches && graphicAvailable ? 'sailing' : ending;
    if (outcome.textContent !== locale[displayedEnding]) outcome.textContent = locale[displayedEnding];
    harbor.dataset.ending = displayedEnding;
    missed.hidden = displayedEnding !== 'lost';
    if (threats.length) missed.href = '#' + stopForEnemy(threats[0]);

    const plots = stopArt.map(({ canvas, side }) => {
      const bounds = canvas.getBoundingClientRect();
      return {
        side: mobile ? 'right' : side,
        top: bounds.top + bounds.height*.015,
        bottom: bounds.bottom,
        left: bounds.left,
        right: bounds.right
      };
    });
    drawOcean({ width, height, plots, portTop, mobile, scrollY: window.scrollY });

    if (!media.matches && graphicAvailable) {
      const points = rects.map((rect, index) => ({
        y: rect.top + Math.min(rect.height*.38, 150),
        x: width * (mobile ? .15 : index % 2 ? .41 : .59)
      }));
      points.unshift({ x: width*(mobile ? .50 : .76), y: height*.46-window.scrollY });
      const dockX = width*.205-(mobile ? 15 : 23);
      points.push({ x: dockX, y: portTop });
      const scale = mobile ? .48 : (1.10 + .48*unit(1-window.scrollY/height));
      const target = keepAfloat(keepInChannel({
        ...routePosition(points, anchor),
        y: ending === 'docked' ? portTop + islandBounds.height*.29 : anchor,
        scale
      }, plots, scale, 35), islandBounds, scale);
      const elapsed = Math.min(80, now - (lastDraw ?? now));
      lastDraw = now;
      pose ??= target;
      const moving = Object.keys(target).some(key => Math.abs(target[key]-pose[key]) > .002);
      pose = Object.fromEntries(Object.entries(target).map(([key, value]) => [
        key, moving ? follow(pose[key], value, elapsed || 16) : value
      ]));

      pose = keepAfloat(keepInChannel(pose, plots, pose.scale), islandBounds, pose.scale);

      const projectiles = [];
      for (const [button, shot] of shots) {
        const elapsedShot = now - shot.started;
        const joint = button.querySelector('.chain-joint').getBoundingClientRect();
        const end = { x: joint.left + joint.width/2, y: joint.top + joint.height/2 };
        if (elapsedShot >= shotFlightMs && !shot.hit) {
          shot.hit = true;
          button.dataset.chain = 'broken';
          button.classList.add('impact');
        }
        if (elapsedShot >= shotFlightMs + shotImpactMs) {
          button.classList.remove('impact');
          button.removeAttribute('aria-busy');
          shot.reveal();
          shots.delete(button);
        } else {
          projectiles.push({ start: shot.start, end, elapsed: elapsedShot });
        }
      }
      const lossElapsed = lossStarted === undefined ? 0 : now-lossStarted;
      const stationFires = threats.includes('plans');
      const sinkingDelay = stationFires ? shotFlightMs : 0;
      const sinking = unit((lossElapsed-sinkingDelay)/sinkingMs);
      const reef = { x: width*(mobile ? .09 : .28), y: plots[0].bottom+(mobile ? 62 : 100) };
      const station = { x: width*(mobile ? .25 : .40), y: rects.at(-1).bottom-52 };
      const pursuit = pursuitFrame(fleet, {
        ids: enemies, route: points, leadX: pose.x, leadY: pose.y, width, height,
        mobile, now, elapsed: elapsed || 16, reef, station, island: islandBounds, plots, scrollY: window.scrollY
      });
      const gunship = pursuit.ships.find(ship => ship.id === 'plans');
      if (gunship && stationFires && ending === 'lost' && lossElapsed < shotFlightMs + shotImpactMs) {
        projectiles.push({
          hostile: true,
          start: { x: gunship.x, y: gunship.y },
          end: { x: pose.x, y: pose.y },
          elapsed: lossElapsed
        });
      }
      projectiles.push(...pursuit.projectiles);
      scene({ width, height, ...pose, mobile, reef, pursuers: pursuit.ships, ending, sinking, projectiles });
      if (moving || pursuit.moving || shots.size || losing) scheduleDraw();
    }
  }

  function scheduleDraw() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  const events = new AbortController();
  const { signal } = events;
  sections.forEach(section => {
    const button = section.querySelector('.chain');
    const details = section.querySelector('.details');
    details.addEventListener('transitionend', scheduleDraw, { signal });
    button.addEventListener('click', () => {
      if (shots.has(button)) return;
      const reveal = () => {
        reviewed.add(section.id);
        button.dataset.chain = 'broken';
        button.setAttribute('aria-expanded', 'true');
        details.setAttribute('aria-hidden', 'false');
        details.inert = false;
        if (document.activeElement === button) details.focus({ preventScroll: true });
        button.disabled = true;
        button.setAttribute('aria-hidden', 'true');
      };
      if (!reviewed.has(section.id) && pose && graphicAvailable && !media.matches) {
        const joint = button.querySelector('.chain-joint').getBoundingClientRect();
        const side = joint.left + joint.width/2 < pose.x ? -1 : 1;
        button.setAttribute('aria-busy', 'true');
        shots.set(button, {
          start: { x: pose.x + side * 17 * pose.scale, y: pose.y + 3 },
          started: performance.now(),
          reveal
        });
      } else {
        reveal();
      }
      scheduleDraw();
    }, { signal });
  });

  root.querySelectorAll('[data-lang]').forEach(button => {
    button.addEventListener('click', () => renderLanguage(button.dataset.lang), { signal });
  });
  form.querySelector('button').disabled = !configured;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const email = form.elements.reply;
    const message = form.elements.message;
    if (!email.validity.valid || !message.validity.valid || !message.value.trim()) {
      formState = 'invalid';
      form.querySelector('.form-status').textContent = locale.invalid;
      (!email.validity.valid ? email : message).focus();
      return;
    }
    const url = composeUrl(contact, email.value, message.value.trim(), locale.contact);
    if (url) window.location.assign(url);
  }, { signal });

  window.addEventListener('scroll', scheduleDraw, { passive: true, signal });
  window.addEventListener('resize', scheduleDraw, { signal });
  media.addEventListener('change', () => {
    if (media.matches) {
      for (const [button, shot] of shots) {
        shot.reveal();
        button.classList.remove('impact');
        button.removeAttribute('aria-busy');
      }
      shots.clear();
      fleet.clear();
      pose = undefined;
      lastDraw = undefined;
    }
    sections.forEach(labelChain);
    scheduleDraw();
  }, { signal });
  const observer = typeof IntersectionObserver === 'function' ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('arrived');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .12 }) : null;
  sections.forEach(section => observer?.observe(section));
  renderLanguage('en');

  return () => {
    events.abort();
    unmountWater();
    unmountIsland();
    unmountStopIslands();
    observer?.disconnect();
    cancelAnimationFrame(frame);
  };
}
