import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const SiteLib = createRequire(import.meta.url)('../js/site.js');

const stubStorage = (value) => ({ getItem: () => value });

test('mailAddress returns the owner address', () => {
  assert.equal(SiteLib.mailAddress(), 'vajdagabor1991@gmail.com');
});

test('mailtoHref encodes reserved characters, accents and newlines', () => {
  assert.equal(
    SiteLib.mailtoHref('a@b.hu', 'Ügyfél & kérdés?', 'Szia!\nÜdv'),
    'mailto:a@b.hu?subject=%C3%9Cgyf%C3%A9l%20%26%20k%C3%A9rd%C3%A9s%3F&body=Szia!%0D%0A%C3%9Cdv'
  );
});

test('isOfferActive is true until the end of 2026 local time', () => {
  assert.equal(SiteLib.isOfferActive(new Date(2026, 11, 31, 23, 59, 59)), true);
  assert.equal(SiteLib.isOfferActive(new Date(2027, 0, 1, 0, 0, 0)), false);
  assert.equal(SiteLib.isOfferActive(new Date(2026, 11, 1)), true);
});

test('normalizeLang accepts only en', () => {
  assert.equal(SiteLib.normalizeLang('en'), 'en');
  for (const v of ['hu', 'fr', '', null, undefined, 'EN']) {
    assert.equal(SiteLib.normalizeLang(v), 'hu');
  }
});

test('readLang falls back to hu when storage is missing, throws or holds junk', () => {
  assert.equal(SiteLib.readLang(null), 'hu');
  assert.equal(SiteLib.readLang({ getItem: () => { throw new Error('blocked'); } }), 'hu');
  assert.equal(SiteLib.readLang(stubStorage('fr')), 'hu');
  assert.equal(SiteLib.readLang(stubStorage('en')), 'en');
});

test('saveLang stores the normalized value and swallows storage errors', () => {
  const calls = [];
  const storage = { setItem: (k, v) => calls.push([k, v]) };
  SiteLib.saveLang(storage, 'en');
  SiteLib.saveLang(storage, 'xx');
  assert.deepEqual(calls, [['lang', 'en'], ['lang', 'hu']]);
  assert.doesNotThrow(() => SiteLib.saveLang({ setItem: () => { throw new Error('blocked'); } }, 'en'));
  assert.doesNotThrow(() => SiteLib.saveLang(null, 'en'));
});

test('legacyTarget maps old sections into /programming/', () => {
  assert.equal(SiteLib.legacyTarget('#portfolio'), 'programming/#portfolio');
  assert.equal(SiteLib.legacyTarget('#support'), 'programming/#support');
  assert.equal(SiteLib.legacyTarget('#contact'), 'programming/#contact');
  assert.equal(SiteLib.legacyTarget('#about'), 'programming/');
  for (const h of ['', '#', '#page-top', '#portfolio-modal-3', '#unknown']) {
    assert.equal(SiteLib.legacyTarget(h), null);
  }
});
