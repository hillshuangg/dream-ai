/* Every price, in one place. Used by the homepage and the Pricing page. c: ads in standard quality (30 credits each), s: ads in extra sharp (50 credits each), e: cents an ad */
const PLANS = [
  { n: 'Starter', p: 19, c: 100, s: 60, e: 19, k: 'Enough for about three a day', h: '/account?plan=plan_starter#plans' },
  { n: 'Creator', p: 49, c: 266, s: 160, e: 18, k: 'Shorter wait when it’s busy', h: '/account?plan=plan_creator#plans' },
  { n: 'Dream Max', h: '/account?plan=plan_dream_max#plans', k: 'Shortest wait when it’s busy', sizes: [{ p: 99, c: 550, s: 330, e: 18 }, { p: 199, c: 1100, s: 660, e: 18 }, { p: 299, c: 1500, s: 990, e: 20, k: 'Shortest wait, and up to 50 ads a day' }] },
], PACKS = [{ p: 10, c: 33, s: 20, e: 30, h: '/account?pack=starter#credits', n: 'Small pack' }, { p: 25, c: 91, s: 55, e: 27, h: '/account?pack=creator#credits', n: 'Medium pack' }, { p: 50, c: 200, s: 120, e: 25, h: '/account?pack=pro#credits', n: 'Large pack' }];
const CREDITS = { 10: 1000, 25: 2750, 50: 6000, 19: 3000, 49: 8000, 99: 16500, 199: 33000, 299: 49500 }; // credits for each price above, used in the signed-in app
