import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CONTACT_LINKS,
  CPF_ABOUT_VIMEO_EMBED_URL,
  CPF_CAMPAIGN_VIMEO_EMBED_URL,
  CPF_PROJECT_PATH,
  CPF_PROJECT_SECTIONS,
  NDP_CHAPTER2_VIMEO_EMBED_URL,
  NDP_CUBOID_VIMEO_EMBED_URL,
  NDP_FASCIA_VIMEO_EMBED_URL,
  NDP_MOCKUP_VIMEO_EMBED_URL,
  NDP_PROJECT_PATH,
  NDP_PROJECT_SECTIONS,
  PEAK_PROJECT_PATH,
  PEAK_PROJECT_SECTIONS,
  SA_TOURS_PROJECT_PATH,
  SA_TOURS_PROJECT_SECTIONS,
  SENG_PROJECT_PATH,
  SENG_PROJECT_SECTIONS,
  SENG_VIMEO_EMBED_URL,
  TIGER_BALM_FLIPBOOK_EMBED_URL,
  TIGER_BALM_PROJECT_PATH,
  TIGER_BALM_PROJECT_SECTIONS,
  isNavbarScrolled,
  parseLocationState,
  resolveNavAction,
} from './navigation';

test('isNavbarScrolled enables glass background only after scrolling down', () => {
  assert.equal(isNavbarScrolled(0), false);
  assert.equal(isNavbarScrolled(8), false);
  assert.equal(isNavbarScrolled(9), true);
  assert.equal(isNavbarScrolled(420), true);
});

test('parseLocationState resolves home, all-projects, peak, sa-tours, seng, and cpf subpage routes', () => {
  assert.deepEqual(parseLocationState('/', ''), { page: 'home', section: null });
  assert.deepEqual(parseLocationState('/', '#about'), { page: 'home', section: 'about' });
  assert.deepEqual(parseLocationState('/', '#contact'), { page: 'home', section: 'contact' });
  assert.deepEqual(parseLocationState('/projects', ''), { page: 'projects', section: null });
  assert.deepEqual(parseLocationState('/projects/', ''), { page: 'projects', section: null });
  assert.deepEqual(parseLocationState('/', '#projects'), { page: 'projects', section: null });
  assert.deepEqual(parseLocationState(PEAK_PROJECT_PATH, ''), { page: 'peak', section: null });
  assert.deepEqual(parseLocationState(SA_TOURS_PROJECT_PATH, ''), { page: 'sa-tours', section: null });
  assert.deepEqual(parseLocationState(SENG_PROJECT_PATH, ''), { page: 'seng', section: null });
  assert.deepEqual(parseLocationState(CPF_PROJECT_PATH, ''), { page: 'cpf', section: null });
  assert.deepEqual(parseLocationState(`${CPF_PROJECT_PATH}/`, ''), { page: 'cpf', section: null });
  assert.deepEqual(parseLocationState(TIGER_BALM_PROJECT_PATH, ''), { page: 'tiger-balm', section: null });
  assert.deepEqual(parseLocationState(`${TIGER_BALM_PROJECT_PATH}/`, ''), { page: 'tiger-balm', section: null });
  assert.deepEqual(parseLocationState(NDP_PROJECT_PATH, ''), { page: 'ndp', section: null });
  assert.deepEqual(parseLocationState(`${NDP_PROJECT_PATH}/`, ''), { page: 'ndp', section: null });
});

test('resolveNavAction handles Home and subpage navigation including CPF, Tiger Balm, and NDP subpages', () => {
  assert.deepEqual(resolveNavAction('home', 'projects'), {
    nextPage: 'projects',
    targetSection: null,
    shouldScrollTop: true,
    nextUrl: '/projects',
  });
  assert.deepEqual(resolveNavAction('cpf', 'projects'), {
    nextPage: 'projects',
    targetSection: null,
    shouldScrollTop: true,
    nextUrl: '/projects',
  });
  assert.deepEqual(resolveNavAction('tiger-balm', 'projects'), {
    nextPage: 'projects',
    targetSection: null,
    shouldScrollTop: true,
    nextUrl: '/projects',
  });
  assert.deepEqual(resolveNavAction('ndp', 'projects'), {
    nextPage: 'projects',
    targetSection: null,
    shouldScrollTop: true,
    nextUrl: '/projects',
  });
  assert.deepEqual(resolveNavAction('ndp', 'about'), {
    nextPage: 'home',
    targetSection: 'about',
    shouldScrollTop: false,
    nextUrl: '/#about',
  });
  assert.deepEqual(resolveNavAction('ndp', 'contact'), {
    nextPage: 'home',
    targetSection: 'contact',
    shouldScrollTop: false,
    nextUrl: '/#contact',
  });
});

test('PEAK_PROJECT_SECTIONS preserves the exact 5-image order', () => {
  assert.deepEqual(
    PEAK_PROJECT_SECTIONS.map((s) => s.src),
    [
      '/assets/aistudio/peak_landing_page_31cf4802.png',
      '/assets/aistudio/peak_about_5f5cf92a.png',
      '/assets/aistudio/peak_mockups_9e885154.png',
      '/assets/aistudio/peak_process_83a7c670.png',
      '/assets/aistudio/peak_footer_fdcf938b.png',
    ]
  );
});

test('TIGER_BALM_PROJECT_SECTIONS places flipbook embed between landing and about', () => {
  assert.deepEqual(
    TIGER_BALM_PROJECT_SECTIONS.map((s) => ({ type: s.type, src: s.src })),
    [
      { type: 'image', src: '/assets/aistudio/sphoto_landing_page_eeb00f94.png' },
      { type: 'iframe', src: TIGER_BALM_FLIPBOOK_EMBED_URL },
      { type: 'image', src: '/assets/aistudio/sphoto_about_607e89f7.png' },
      { type: 'image', src: '/assets/aistudio/sphoto_pics_c8bfbf1b.png' },
      { type: 'image', src: '/assets/aistudio/sphoto_mockups_b706c306.png' },
      { type: 'image', src: '/assets/aistudio/sphoto_footer_02e2d768.png' },
    ]
  );
});

test('NDP_PROJECT_SECTIONS preserves the exact 12-section order and video modes', () => {
  assert.deepEqual(
    NDP_PROJECT_SECTIONS.map((s) => ({
      type: s.type,
      src: s.src,
      paddingClass: s.type === 'vimeo' ? s.paddingClass : null,
      mode: s.type === 'vimeo' ? s.mode : null,
    })),
    [
      { type: 'image', src: '/assets/aistudio/ndp_landing_page_ab2da112.png', paddingClass: null, mode: null },
      { type: 'image', src: '/assets/aistudio/ndp_about_d4784ab9.png', paddingClass: null, mode: null },
      { type: 'image', src: '/assets/aistudio/ndp_moodboard_02adbbf1.png', paddingClass: null, mode: null },
      { type: 'image', src: '/assets/aistudio/ndp_concept_43ffdba5.png', paddingClass: null, mode: null },
      { type: 'vimeo', src: NDP_MOCKUP_VIMEO_EMBED_URL, paddingClass: 'pt-[40.52%]', mode: 'scroll-muted' },
      { type: 'vimeo', src: NDP_CUBOID_VIMEO_EMBED_URL, paddingClass: 'pt-[15.56%]', mode: 'autoplay-muted' },
      { type: 'vimeo', src: NDP_FASCIA_VIMEO_EMBED_URL, paddingClass: 'pt-[6.58%]', mode: 'autoplay-muted' },
      { type: 'image', src: '/assets/aistudio/ndp_final_iterations_a23c62bc.png', paddingClass: null, mode: null },
      { type: 'image', src: '/assets/aistudio/ndp_phototaking_aa994d8f.png', paddingClass: null, mode: null },
      { type: 'image', src: '/assets/aistudio/ndp_photos_3a6010f3.png', paddingClass: null, mode: null },
      { type: 'vimeo', src: NDP_CHAPTER2_VIMEO_EMBED_URL, paddingClass: 'pt-[56.25%]', mode: 'scroll-audio' },
      { type: 'image', src: '/assets/aistudio/ndp_footer_5faf88fb.png', paddingClass: null, mode: null },
    ]
  );
  assert.match(NDP_MOCKUP_VIMEO_EMBED_URL, /autoplay=0/);
  assert.match(NDP_MOCKUP_VIMEO_EMBED_URL, /muted=1/);
  assert.match(NDP_CUBOID_VIMEO_EMBED_URL, /autoplay=1/);
  assert.match(NDP_CUBOID_VIMEO_EMBED_URL, /muted=1/);
  assert.match(NDP_FASCIA_VIMEO_EMBED_URL, /autoplay=1/);
  assert.match(NDP_FASCIA_VIMEO_EMBED_URL, /muted=1/);
  assert.match(NDP_CHAPTER2_VIMEO_EMBED_URL, /autoplay=0/);
  assert.match(NDP_CHAPTER2_VIMEO_EMBED_URL, /loop=1/);
});

test('SA_TOURS_PROJECT_SECTIONS preserves the exact 5-section order with looping stories video', () => {
  assert.deepEqual(
    SA_TOURS_PROJECT_SECTIONS.map((s) => ({ type: s.type, src: s.src })),
    [
      { type: 'image', src: '/assets/aistudio/sa_tours_landing_page_0c0f6b27.png' },
      { type: 'image', src: '/assets/aistudio/sa_about_910c507d.png' },
      { type: 'image', src: '/assets/aistudio/sm_blindboxes_393e66e2.png' },
      { type: 'video', src: '/assets/aistudio/sa_tours_stories_b44c68e0.mp4' },
      { type: 'image', src: '/assets/aistudio/sa_footer_48140097.png' },
    ]
  );
});

test('SENG_PROJECT_SECTIONS places the Vimeo walkthrough between layout and footer', () => {
  assert.deepEqual(
    SENG_PROJECT_SECTIONS.map((s) => ({ type: s.type, src: s.src })),
    [
      { type: 'image', src: '/assets/aistudio/intern_landing_page_2444c9c5.png' },
      { type: 'image', src: '/assets/aistudio/seng_about_cfcc9aae.png' },
      { type: 'image', src: '/assets/aistudio/seng_layout_0d5c2174.png' },
      { type: 'vimeo', src: SENG_VIMEO_EMBED_URL },
      { type: 'image', src: '/assets/aistudio/seng_footer_489f9f68.png' },
    ]
  );
});

test('CPF_PROJECT_SECTIONS places the two scroll-triggered looping videos in exact order', () => {
  assert.deepEqual(
    CPF_PROJECT_SECTIONS.map((s) => ({
      type: s.type,
      src: s.src,
      paddingClass: s.type === 'vimeo' ? s.paddingClass : null,
    })),
    [
      { type: 'image', src: '/assets/aistudio/cpf_landing_page_56cdf130.png', paddingClass: null },
      { type: 'vimeo', src: CPF_ABOUT_VIMEO_EMBED_URL, paddingClass: 'pt-[50.31%]' },
      { type: 'image', src: '/assets/aistudio/cpf_character_sheet_2cf3ec6e.png', paddingClass: null },
      { type: 'vimeo', src: CPF_CAMPAIGN_VIMEO_EMBED_URL, paddingClass: 'pt-[56.25%]' },
      { type: 'image', src: '/assets/aistudio/mockups_35ca0104.png', paddingClass: null },
      { type: 'image', src: '/assets/aistudio/cpf_footer_9e5bb5ee.png', paddingClass: null },
    ]
  );
  assert.match(CPF_ABOUT_VIMEO_EMBED_URL, /autoplay=0/);
  assert.match(CPF_ABOUT_VIMEO_EMBED_URL, /loop=1/);
  assert.match(CPF_CAMPAIGN_VIMEO_EMBED_URL, /autoplay=0/);
  assert.match(CPF_CAMPAIGN_VIMEO_EMBED_URL, /loop=1/);
});

test('CONTACT_LINKS includes exact required social URLs', () => {
  const byId = Object.fromEntries(CONTACT_LINKS.map((item) => [item.id, item]));
  assert.equal(byId.linkedin.href, 'https://www.linkedin.com/in/elittlebird/');
  assert.equal(byId.behance.href, 'https://www.behance.net/elittlebird');
  assert.equal(byId.linktree.href, 'https://linktr.ee/elittlebird');
  assert.equal(byId.email.href, 'mailto:elittlebird.tong@gmail.com');
  assert.equal(byId.linkedin.external, true);
  assert.equal(byId.behance.external, true);
  assert.equal(byId.linktree.external, true);
});
