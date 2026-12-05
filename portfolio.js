import { copy, meta, projectsForPage } from './content.js?v=20261205b';
import { profile } from './profile-data.js?v=20261203a';
import { preferences } from './preferences.js?v=20261205a';

const projects = await projectsForPage();

const byId = (id) => document.getElementById(id);
const cards = byId('project-cards');
const filters = byId('project-filters');
const filterOptions = [
  { id: 'all', label: copy.filterAll },
  { id: 'data-ai', label: copy.filterData },
  { id: 'other', label: copy.filterOther },
];
let selectedFilter = 'all';
const detail = byId('project-dialog');
const zoom = byId('zoom-dialog');
const gallery = byId('gallery');
const stage = byId('enlarge-trigger');
const galleryImage = byId('gallery-image');
const galleryVideo = byId('gallery-video');
const enlargeCaption = byId('enlarge-caption');
const zoomImage = byId('zoom-image');
const zoomSize = byId('zoom-size');
const zoomStage = zoom.querySelector('.zoom-stage');
const detailScroll = detail.querySelector('.detail-scroll');
let language = 'tr';
let project = null;
let shotIndex = 0;
let projectOpener;
let zoomOpener;
let pointer;
let swipeEnded = -Infinity;

function t(pair) {
  return pair[language];
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function status(project) {
  return t(project.status ?? (project.completed ? copy.done : copy.ongoing));
}

function techList(technologies) {
  const list = element('ul', 'technologies');
  for (const technology of technologies) list.append(element('li', 'tech', technology));
  return list;
}

function matchesFilter(entry, filter) {
  return filter === 'all' || (filter === 'data-ai' ? entry.focus === 'data-ai' : entry.focus !== 'data-ai');
}

function renderFilters() {
  filters.setAttribute('aria-label', t(copy.filterLabel));
  for (const option of filterOptions) {
    let button = filters.querySelector(`[data-filter="${option.id}"]`);
    if (!button) {
      button = element('button', 'project-filter');
      button.type = 'button';
      button.dataset.filter = option.id;
      button.addEventListener('click', () => {
        selectedFilter = option.id;
        renderFilters();
        renderCards();
      });
      filters.append(button);
    }
    const count = projects.filter((entry) => matchesFilter(entry, option.id)).length;
    button.textContent = `${t(option.label)} (${count})`;
    button.setAttribute('aria-pressed', String(selectedFilter === option.id));
  }
}

function projectURL(entry) {
  const url = new URL(location.pathname, location.origin);
  url.searchParams.set('lang', language);
  url.searchParams.set('project', entry.id);
  return url;
}

function renderCards() {
  const visible = projects.filter((entry) => matchesFilter(entry, selectedFilter));
  byId('filter-result').textContent = `${visible.length} ${t(copy.filterResult)}`;
  const nodes = visible.flatMap((entry) => {
    const card = element('article', `project-card ${entry.id}`);
    if (entry.shots.length) {
      const cover = element('div', 'cover');
      const primary = element('img', 'cover-primary');
      primary.src = entry.shots[0].src;
      primary.alt = t(entry.shots[0].caption);
      cover.append(primary);

      const companion = entry.shots[entry.coverCompanion];
      if (companion) {
        const mobile = element('img', 'cover-companion');
        mobile.src = companion.src;
        mobile.alt = t(companion.caption);
        cover.classList.add('has-companion');
        cover.append(mobile);
      }
      card.append(cover);
    }

    const content = element('div', 'card-body');
    const meta = element('div', 'card-meta');
    meta.append(element('p', 'category', t(entry.category)), element('span', `status ${entry.completed ? 'complete' : 'ongoing'}`, status(entry)));
    const heading = element('h3', 'card-title');
    const trigger = element('a', 'card-trigger', entry.displayTitle ? t(entry.displayTitle) : entry.title);
    trigger.href = projectURL(entry).href;
    trigger.dataset.project = entry.id;
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.addEventListener('click', (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      openProject(entry, trigger);
    });
    heading.append(trigger);

    const footer = element('div', 'card-footer');
    if (entry.technologies) footer.append(techList(entry.cardTechnologies ?? entry.technologies.slice(0, 3)));
    footer.append(element('span', 'card-action', t(copy.detail)));
    content.append(meta, heading, element('p', 'summary', t(entry.summary)));
    if (entry.galleryNote) content.append(element('p', 'card-gallery-note category', t(entry.galleryNote)));
    if (entry.process) {
      const diagram = element('figure', 'project-process');
      const steps = element('ol', 'process-steps');
      for (const step of entry.process.steps) steps.append(element('li', '', t(step)));
      diagram.append(element('figcaption', '', t(entry.process.label)), steps);
      content.append(diagram);
    }
    content.append(footer);
    card.append(content);
    if (!entry.groupLabel || selectedFilter !== 'all') return [card];
    return [element('h3', 'group-label', t(entry.groupLabel)), card];
  });
  cards.replaceChildren(...nodes);
}

function section(label, child) {
  const block = element('section', 'detail-section');
  block.append(element('h3', '', t(label)), child);
  return block;
}

function renderDetails() {
  byId('detail-title').textContent = project.displayTitle ? t(project.displayTitle) : project.title;
  const galleryNote = byId('gallery-note');
  galleryNote.textContent = project.galleryNote ? t(project.galleryNote) : '';
  galleryNote.hidden = !project.galleryNote;
  byId('detail-category').textContent = t(project.category);
  const state = byId('detail-status');
  state.className = `status ${project.completed ? 'complete' : 'ongoing'}`;
  state.textContent = status(project);

  const bulletList = (items) => {
    const list = element('ul', 'features');
    for (const item of items) list.append(element('li', '', t(item)));
    return list;
  };
  const parts = [section(copy.about, element('p', 'purpose-text', t(project.about)))];
  if (project.features?.length) parts.push(section(copy.features, bulletList(project.features)));
  if (project.process) {
    const steps = element('ol', 'process-steps');
    for (const stepLabel of project.process.steps) steps.append(element('li', '', t(stepLabel)));
    parts.push(section(project.process.label, steps));
  }
  if (project.decisions?.length) parts.push(section(copy.decisions, bulletList(project.decisions)));
  if (project.technologies?.length) parts.push(section(copy.technology, techList(project.technologies)));
  if (project.credits) parts.push(section(copy.credits, element('p', 'credits-text', t(project.credits))));
  if (project.github || project.demo) {
    const links = element('div', 'detail-links');
    for (const [label, url, className] of [
      ['GitHub', project.github, 'action'],
      [language === 'tr' ? 'Canlı demo' : 'Live demo', project.demo, 'action primary'],
    ]) {
      if (!url) continue;
      const link = element('a', className, label);
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      links.append(link);
    }
    parts.push(links);
  }
  const share = element('div', 'project-share');
  const shareButton = element('button', 'action', t(copy.share));
  shareButton.type = 'button';
  const shareStatus = element('p', 'share-status');
  shareStatus.setAttribute('role', 'status');
  const shareInput = element('input', 'share-input');
  shareInput.type = 'url';
  shareInput.readOnly = true;
  shareInput.hidden = true;
  shareInput.value = projectURL(project).href;
  shareInput.setAttribute('aria-label', t(copy.share));
  shareButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(shareInput.value);
      shareStatus.textContent = t(copy.copied);
    } catch {
      shareInput.hidden = false;
      shareStatus.textContent = t(copy.copyFallback);
      shareInput.select();
      shareInput.focus();
    }
  });
  share.append(shareButton, shareStatus, shareInput);
  parts.push(share);
  if (project.technical?.length) {
    const box = element('details', 'technical-details');
    box.append(element('summary', '', t(copy.technical)), bulletList(project.technical));
    parts.push(box);
  }
  byId('project-details').replaceChildren(...parts);
  gallery.hidden = !project.shots.length;
  byId('detail-body').classList.toggle('text-only', gallery.hidden);
  if (!gallery.hidden) renderShot();
}

function stopVideo() {
  galleryVideo.pause();
  if (galleryVideo.hasAttribute('src')) {
    galleryVideo.removeAttribute('src');
    galleryVideo.load(); // cancels any pending download
  }
}

function renderShot() {
  const shot = project.shots[shotIndex];
  const isVideo = Boolean(shot.video);
  stopVideo();
  stage.hidden = isVideo;
  enlargeCaption.hidden = isVideo;
  galleryVideo.hidden = !isVideo;
  if (isVideo) {
    galleryVideo.poster = shot.src;
    galleryVideo.setAttribute('aria-label', t(shot.caption));
    galleryVideo.src = shot.video; // preload="none": nothing is downloaded until play is pressed
  }
  galleryImage.src = shot.src;
  galleryImage.alt = t(shot.caption);
  byId('shot-caption').textContent = t(shot.caption);
  byId('shot-count').textContent = `${shotIndex + 1} / ${project.shots.length}${isVideo ? ` · ${t(copy.video)}` : ''}`;
}

function step(amount) {
  if (!project?.shots.length) return;
  shotIndex = (shotIndex + amount + project.shots.length) % project.shots.length;
  renderShot();
}

function openProject(entry, opener) {
  project = entry;
  projectOpener = opener;
  shotIndex = 0;
  stopVideo();
  swipeEnded = -Infinity;
  renderDetails();
  detail.showModal();
  detailScroll.scrollTop = 0;
  const url = new URL(location.href);
  url.searchParams.set('lang', language);
  url.searchParams.set('project', entry.id);
  history.replaceState(null, '', url);
}

function setZoom(original) {
  zoomStage.classList.toggle('original', original);
  zoomStage.scrollTo(0, 0);
  zoomSize.setAttribute('aria-pressed', String(original));
  zoomSize.textContent = t(original ? copy.fit : copy.original);
}

function openZoom(opener) {
  const shot = project.shots[shotIndex];
  const caption = t(shot.caption);
  zoomOpener = opener;
  byId('zoom-title').textContent = caption;
  zoomImage.src = shot.src;
  zoomImage.alt = caption;
  zoom.showModal();
  setZoom(false);
}

function renderProfile() {
  const about = document.querySelector('[data-profile-about]');
  if (about) about.textContent = t(profile.about);

  const { institution, program, period } = profile.education;
  document.querySelector('[data-profile-education]')?.replaceChildren(
    element('h3', '', t(institution)),
    element('p', 'profile-entry-meta', t(program)),
    element('p', 'profile-period', t(period)),
  );

  const certificates = profile.certificates.map((entry) => {
    const row = element('article', 'certificate');
    row.append(
      element('h3', '', entry.title),
      element('p', 'profile-entry-meta', t(entry.type)),
      element('p', 'profile-period', t(entry.date)),
    );
    return row;
  });
  document.querySelector('[data-profile-certificates]')?.replaceChildren(...certificates);
}

function renderMeta() {
  document.title = t(meta.title);
  for (const selector of ['meta[name="description"]', 'meta[property="og:description"]']) {
    document.querySelector(selector)?.setAttribute('content', t(meta.description));
  }
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', t(meta.title));
  document.querySelector('meta[property="og:locale"]')?.setAttribute('content', language === 'en' ? 'en_US' : 'tr_TR');
}

preferences((next) => {
  language = next;
  renderMeta();
  renderFilters();
  renderCards();
  renderProfile();
});

byId('previous').addEventListener('click', () => step(-1));
byId('next').addEventListener('click', () => step(1));
detail.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || !project?.shots.length) return;
  if (event.target === galleryVideo) return; // arrow keys seek inside a focused video
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    step(event.key === 'ArrowLeft' ? -1 : 1);
  }
});

stage.addEventListener('pointerdown', (event) => {
  if (event.pointerType === 'touch' && event.isPrimary) {
    pointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
  }
});
stage.addEventListener('pointercancel', () => { pointer = null; });
stage.addEventListener('pointerup', (event) => {
  if (pointer?.id !== event.pointerId) return;
  const horizontal = event.clientX - pointer.x;
  const vertical = event.clientY - pointer.y;
  pointer = null;
  if (Math.abs(horizontal) < 42 || Math.abs(horizontal) <= 1.35 * Math.abs(vertical)) return;
  swipeEnded = performance.now();
  step(horizontal < 0 ? 1 : -1);
});
stage.addEventListener('click', (event) => {
  if (event.detail > 0 && performance.now() - swipeEnded < 400) return;
  openZoom(stage);
});
enlargeCaption.addEventListener('click', () => openZoom(enlargeCaption));
zoomSize.addEventListener('click', () => setZoom(zoomSize.getAttribute('aria-pressed') !== 'true'));

zoom.addEventListener('close', () => zoomOpener?.focus({ preventScroll: true }));
detail.addEventListener('close', () => {
  pointer = null;
  stopVideo();
  const url = new URL(location.href);
  url.searchParams.delete('project');
  history.replaceState(null, '', url);
  projectOpener?.focus({ preventScroll: true });
  project = null;
});

const requestedProject = new URLSearchParams(location.search).get('project');
const entry = projects.find((candidate) => candidate.id === requestedProject);
if (entry) openProject(entry, cards.querySelector(`[data-project="${entry.id}"]`));
