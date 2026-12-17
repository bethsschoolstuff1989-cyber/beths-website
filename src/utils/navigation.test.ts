import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CONTACT_LINKS,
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

test('parseLocationState resolves home sections and all-projects route', () => {
  assert.deepEqual(parseLocationState('/', ''), { page: 'home', section: null });
  assert.deepEqual(parseLocationState('/', '#about'), { page: 'home', section: 'about' });
  assert.deepEqual(parseLocationState('/', '#contact'), { page: 'home', section: 'contact' });
  assert.deepEqual(parseLocationState('/projects', ''), { page: 'projects', section: null });
  assert.deepEqual(parseLocationState('/projects/', ''), { page: 'projects', section: null });
  assert.deepEqual(parseLocationState('/', '#projects'), { page: 'projects', section: null });
});

test('resolveNavAction handles Home screen navigation', () => {
  assert.deepEqual(resolveNavAction('home', 'projects'), {
    nextPage: 'projects',
    targetSection: null,
    shouldScrollTop: true,
    nextUrl: '/projects',
  });
  assert.deepEqual(resolveNavAction('home', 'about'), {
    nextPage: 'home',
    targetSection: 'about',
    shouldScrollTop: false,
    nextUrl: '/#about',
  });
  assert.deepEqual(resolveNavAction('home', 'contact'), {
    nextPage: 'home',
    targetSection: 'contact',
    shouldScrollTop: false,
    nextUrl: '/#contact',
  });
  assert.deepEqual(resolveNavAction('home', 'home'), {
    nextPage: 'home',
    targetSection: 'home',
    shouldScrollTop: true,
    nextUrl: '/',
  });
});

test('resolveNavAction handles All Projects screen navigation back to Home sections', () => {
  assert.deepEqual(resolveNavAction('projects', 'home'), {
    nextPage: 'home',
    targetSection: null,
    shouldScrollTop: true,
    nextUrl: '/',
  });
  assert.deepEqual(resolveNavAction('projects', 'about'), {
    nextPage: 'home',
    targetSection: 'about',
    shouldScrollTop: false,
    nextUrl: '/#about',
  });
  assert.deepEqual(resolveNavAction('projects', 'contact'), {
    nextPage: 'home',
    targetSection: 'contact',
    shouldScrollTop: false,
    nextUrl: '/#contact',
  });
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
