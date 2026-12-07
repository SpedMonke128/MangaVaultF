/* Real update info, checked by web search on Dec 6, 2026 (version 1.22).
   This is a dated snapshot written into the page, not a live feed: the published page cannot call outside sites.
   Only titles listed here get real alerts. Every other ongoing title in a collection gets a labeled sample alert.
   d = release date (YYYY-MM-DD); when = text shown when no exact date is known; stale = latest chapter found, but it may be old.
   final = the series ended with this chapter (its status becomes Completed). */
const LIVE_ASOF = '2026-12-06';
const LIVE_UPDATES = {
  'one-piece':     {ch:1201, d:'2026-12-06', src:'MANGA Plus release listings (Dexerto, FandomWire)'},
  'sakamoto-days': {ch:284,  d:'2026-11-22', final:true, src:'Siliconera and FandomWire reports of the finale'},
  'witch-watch':   {ch:270,  when:'mid-Nov 2026', final:true, src:'Anime Explained (Weekly Shonen Jump issue 51 announcement)'},
  'blue-box':      {ch:250,  d:'2026-07-12', final:true, src:'Outlook Respawn and ComicShopLocator reports of the finale'},
  'black-clover':  {ch:392,  d:'2026-05-01', final:true, src:'Outlook Respawn (Jump GIGA Spring 2026 finale)'},
  'dandadan':      {ch:256,  d:'2026-09-14', stale:true, src:'SoapCentral release listing (newer chapters likely exist)'},
  'kagurabachi':   {ch:140,  when:'early Dec 2026', src:'Anime Explained chapter 140 preview (exact date not confirmed)'},
  'kingdom':       {ch:882,  d:'2026-07-15', stale:true, src:'Popverse release schedule (newer chapters likely exist)'}
};
