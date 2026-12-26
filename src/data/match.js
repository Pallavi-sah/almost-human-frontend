// questions, answers, scoring and results of the "Are we a match?" quiz
export const questions = [
    { id: 'stage', kicker: '01 · The starting line', title: 'Where are you today?', sub: 'No wrong answers. Only honest ones.', type: 'single', options: [
      ['idea', 'Just an idea (and a lot of conviction)', 'Best stage. Also the scariest. We love it.'],
      ['building', 'Building the first version', 'The messy middle. Our natural habitat.'],
      ['traction', 'We have traction', 'Congrats. Now the fun problems start.'],
      ['scaling', 'Scaling, and feeling it', 'Growing pains are still pains. Noted.'],
      ['corp', 'Inside a large company', 'Startup energy, corporate calendar. We speak both.']] },
    { id: 'pains', kicker: '02 · The honest part', title: 'What’s keeping you up at night?', sub: 'Pick up to three. We won’t tell anyone.', type: 'multi', options: [
      ['worth', 'We don’t know if it’s worth building'], ['ideas', 'Too many ideas, no clear priority'], ['slow', 'We ship slowly and nobody knows why'],
      ['process', 'The product works. The process doesn’t.'], ['ai', 'Everyone says AI. Nobody knows where.'], ['team', 'We need a team, not another freelancer'],
      ['investors', 'Investors want a plan we don’t have yet'], ['roadmap', 'Our roadmap is basically a wish list']] },
    { id: 'win', kicker: '03 · Fast-forward', title: 'Six months from now. What does winning look like?', sub: 'Dream a little. Then be specific.', type: 'single', options: [
      ['validated', 'A validated idea and a prototype people want', 'Proof before spend. A person of taste.'],
      ['mvp', 'An MVP live with real users', 'Real users, real feedback, real fun.'],
      ['faster', 'Faster, calmer delivery', 'Calm is underrated. We are big fans.'],
      ['aiteam', 'A team that actually builds with AI', 'Beyond the demo, into the daily work. Good.'],
      ['strategy', 'A strategy the board signs on the first try', 'Bold. We like bold.']] },
    { id: 'team', kicker: '04 · The crew', title: 'Who’s in the room with you?', sub: 'Roughly. The coffee machine counts.', type: 'single', options: [
      ['solo', 'Just me (and a lot of coffee)', 'Solo founders are our favourite kind of brave.'],
      ['small', 'A small team, no senior product lead', 'Great people, missing a compass. Fixable.'],
      ['full', 'A full team that needs direction', 'All engine, no steering wheel. We bring the wheel.'],
      ['big', 'A big organisation, many stakeholders', 'We come with a stakeholder map. And patience.']] },
    { id: 'when', kicker: '05 · The clock', title: 'How soon do you need this?', sub: 'Be honest. Everyone says yesterday.', type: 'single', options: [
      ['yesterday', 'Yesterday, ideally', 'We can’t time-travel. We can start Monday.'],
      ['month', 'This month', 'Doable. Let’s not waste the momentum.'],
      ['quarter', 'This quarter', 'Planning ahead. Rare. Beautiful.'],
      ['exploring', 'Just exploring. Promise.', 'Exploring is how every good thing starts.']] },
    { id: 'budget', kicker: '06 · The awkward one', title: 'Let’s talk money.', sub: 'No judgement. It helps us suggest the right door, not the priciest one.', type: 'single', options: [
      ['lt10', 'Under €10k', 'Tight budgets make sharp decisions.'], ['10to30', '€10k to €30k', 'Enough to find out something real.'],
      ['30to100', '€30k to €100k', 'Enough to build something real.'], ['gt100', '€100k and up', 'Big bet. Let’s make it a smart one.'],
      ['talk', 'Let’s talk first', 'Fair. Money talk goes better with a face.']] },
    { id: 'brief', kicker: '07 · Last one, promise', title: 'Now the brief. The fun version.', sub: 'Fill in the blanks. Rough is perfect. We’ll save the smart follow-up questions for the call.', type: 'text', options: [] }
  ];

export const results = {
    sprint: { head: 'It was meant to happen.', sub: 'You have an idea and an itch to find out if it’s real. That happens to be our favourite week of the year. Every week.', chem: 'Chemistry: suspiciously high', door: 'Vision Sprint', meta: '12 MD · 1 week + prep · from €8,000', desc: 'Five days from idea to a tested prototype, a vision, and the business docs to back it up.', p: 'Book a free strategy call', s: 'See how the Sprint works' },
    compass: { head: 'There are no coincidences.', sub: 'You are standing at a crossroads with a map nobody has drawn yet. Drawing maps is our thing.', chem: 'Chemistry: written in the stars, and the data', door: 'Opportunity Compass', meta: '15 MD · 3–4 weeks', desc: 'Interviews, a market scan and real validation, ending in one clear bet and a go, pivot or stop call.', p: 'Book a free strategy call', s: 'See how the Compass works' },
    delivery: { head: 'We’ve seen this movie. It ends well.', sub: 'Good people, slow machine. We fix the machine, then teach it to work with AI.', chem: 'Chemistry: strong, like a good retro', door: 'Delivery & AI adoption', meta: '10–20 MD · 2–4 weeks', desc: 'An audit, a leak map, a redesigned process, one pilot team and hands-on AI training.', p: 'Book a free strategy call', s: 'See how the audit works' },
    build: { head: 'Say less. Let’s build.', sub: 'You know what you want. We know how to ship it, securely and without the drama.', chem: 'Chemistry: ready to ship', door: 'Build', meta: '2–3+ weeks to MVP', desc: 'A senior pod shaped to your scope, two-week cycles and a demo every week.', p: 'Book a free strategy call', s: 'See how we build' },
    playbook: { head: 'Not yet. But soon.', sub: 'Honestly? You don’t need to pay us right now. Start with the free playbook, and call us when it gets real.', chem: 'Chemistry: slow burn', door: 'The 5-day playbook', meta: 'Free · 5 emails · 15 minutes a day', desc: 'The five questions we ask before anyone writes a single line of code.', p: 'Send me the playbook', s: 'Book a call anyway' },
    deeper: { head: 'Let’s dig deeper.', sub: 'Your answers are interesting, which means your problem is too. Thirty minutes on a call beats seven more questions.', chem: 'Chemistry: intriguing', door: 'A strategy call', meta: 'Free · 30 minutes · no pitch deck', desc: 'We listen, ask the annoying questions, and tell you honestly where we’d start.', p: 'Book a free strategy call', s: 'Get the 5-day playbook' }
  };

export const echoes = { worth: 'Nobody knows until they test it. We test it, fast.', ideas: 'A good problem. We rank them on risk, cost and upside.', slow: 'Someone knows. Usually it is the process. We find it.', process: 'Classic. Also very fixable.', ai: 'We find where it pays off, and where it’s just a demo.', team: 'A composable team, one contract. Done.', investors: 'We write plans that survive due diligence.', roadmap: 'Wish lists become bets, with evidence and kill criteria.' };

export function pickResult(S) {
    const a = S.a
  const s = { sprint: 0, compass: 0, delivery: 0, build: 0, playbook: 0 };
    const add = (o) => { for (const k in o) s[k] += o[k]; };
    const W = {
      stage: { idea: { sprint: 3, compass: 1 }, building: { build: 2, sprint: 1 }, traction: { build: 2, delivery: 1 }, scaling: { delivery: 3, compass: 1 }, corp: { compass: 3, delivery: 2 } },
      win: { validated: { sprint: 3 }, mvp: { build: 3 }, faster: { delivery: 3 }, aiteam: { delivery: 2 }, strategy: { compass: 3 } },
      team: { solo: { sprint: 1, build: 1 }, small: { build: 1 }, full: { delivery: 1, compass: 1 }, big: { compass: 1, delivery: 1 } },
      when: { exploring: { playbook: 3 } },
      budget: { lt10: { playbook: 2, sprint: 1 }, '10to30': { sprint: 2, compass: 1 }, '30to100': { compass: 1, delivery: 1, build: 1 }, gt100: { build: 2, delivery: 1 } }
    };
    const P = { worth: { sprint: 2, compass: 1 }, ideas: { compass: 2 }, slow: { delivery: 2 }, process: { delivery: 2 }, ai: { delivery: 2, compass: 1 }, team: { build: 2 }, investors: { sprint: 1, compass: 1 }, roadmap: { compass: 2 } };
    for (const q in W) if (a[q] && W[q][a[q]]) add(W[q][a[q]]);
    S.pains.forEach((p) => add(P[p] || {}));
    const r = Object.keys(s).sort((x, y) => s[y] - s[x]);
    return s[r[0]] === s[r[1]] ? 'deeper' : r[0]

}
