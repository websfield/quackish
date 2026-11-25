/* Shared pure behavior: browser UI and Node's built-in test runner. */
(function (root) {
  'use strict';
  const grammar = 'Subject + optional tense (pa = past, va = future) + optional nenu (not) + action + object. No marker means present. Add ka at the end for a yes/no question. Adjectives follow nouns. Repeat an adjective for emphasis. lili joins words or clauses. No articles or plural endings. With feelings, omit the verb: Kwak dodo = I am tired.';
  const calls = [
    {word:'Quarck!', meaning:'I am ready to do the work.', use:'Before a small, useful task.', gesture:'One confident nod.', notes:[[230,0.18],[175,0.25]]},
    {word:'Kwee?', meaning:'Hello. May I come closer?', use:'Meeting someone new.', gesture:'A curious head tilt.', notes:[[170,0.15],[320,0.22]]},
    {word:'Nibi!', meaning:'Thank you. Your help matters.', use:'Receiving help or a fair payment.', gesture:'A small, grateful bow.', notes:[[260,0.12],[300,0.12],[235,0.2]]},
    {word:'Krek…', meaning:'I am unsure. Let us check.', use:'A mistake, an unclear instruction, or a risky shortcut.', gesture:'Pause and look for help.', notes:[[210,0.3],[145,0.28]]},
    {word:'Dodo.', meaning:'I am tired. I need a rest.', use:'After effort or when energy is low.', gesture:'Relax the head; rest only when safe.', notes:[[180,0.45],[110,0.3]]},
    {word:'Fuu! Sula!', meaning:'Finished! I am proud of the effort.', use:'Finishing a job well.', gesture:'Two happy nods.', notes:[[180,0.12],[240,0.12],[330,0.25]]}
  ];
  const chapters = [
    {title:'Listen to the first hobbyist', scene:'A gardener wants to share balcony-growing experiments online. Pip has five story coins and Codex as a building partner.', prompt:'What does he do first?', choices:[
      {label:'Ask who the site is for and agree on one useful feature', coins:0, trust:2, outcome:'A garden journal with a seasonal gallery is enough for a first version. A clear brief becomes the first job.'},
      {label:'Buy a fancy studio sign before talking to anyone', coins:-2, trust:0, outcome:'The sign looks lovely, but the customer still needs a useful website. Ask about the garden next.'}]},
    {title:'Earn the first coins', scene:'Codex has helped build the garden site. A model-train club is already asking for another website.', prompt:'How does Pip handle the work?', choices:[
      {label:'Test the garden site and get the customer review', coins:12, trust:2, outcome:'The customer approves the site and pays 15 story coins. Build and hosting costs were 3; save the 12 left over.'},
      {label:'Take both jobs and hurry', coins:8, trust:-1, outcome:'Two payments total 16, but builds and rework cost 8. Rushing leaves less to save.'}]},
    {title:'A mobile layout breaks', scene:'The garden gallery does not fit on a small phone. The customer spots the problem before sharing the link.', prompt:'How does he recover?', choices:[
      {label:'Own the mistake, fix it with Codex, and test again', coins:-4, trust:1, outcome:'The extra build and testing cost 4 story coins. A clear explanation protects the relationship.'},
      {label:'Rebuild the whole gallery and explain the delay', coins:-8, trust:1, outcome:'A full rebuild costs 8 story coins. Pip learns to diagnose a problem before replacing everything.'}]},
    {title:'Make room for a teammate', scene:'Penny can organize the train club photos. Pip can clarify the pages and work with Codex on the site.', prompt:'What kind of founder will he be?', choices:[
      {label:'Share the work and the payment fairly', coins:14, trust:2, outcome:'The job pays 32 story coins. Build costs are 4; each duck takes 14. A teammate creates room to grow.'},
      {label:'Attempt the whole project alone', coins:7, trust:0, outcome:'After extra builds and rework, 7 story coins remain. Pip learns that asking for help is a strength.'}]},
    {title:'Prepare the little web studio', scene:'Pip sets a fictional launch budget of 30 coins for his studio site and tools. There is time for one final job, then a rest.', prompt:'How does he finish this chapter?', choices:[
      {label:'Deliver the promised hobby site, then rest', coins:10, trust:1, outcome:'A 13-coin payment minus 3 in costs adds 10 to the jar. Pip closes the laptop and takes a break.'},
      {label:'Practice a new layout before taking another job', coins:0, trust:1, outcome:'No new income today, but the next website can be better. A company can wait while a duck learns.'}]}
  ];
  function startingStory() { return {chapter:0, coins:5, trust:0, history:[]}; }
  function advanceStory(state, choiceIndex) {
    const chapter = chapters[state.chapter];
    const choice = chapter && chapter.choices[choiceIndex];
    if (!choice) return state;
    return {chapter:state.chapter + 1, coins:state.coins + choice.coins, trust:state.trust + choice.trust, history:[...state.history, {title:chapter.title, choice:choice.label, outcome:choice.outcome, coins:choice.coins}]};
  }
  function makePersona(p, words) {
    const lexicon = words.map(w => `${w.word} = ${w.meaning}`).join('; ');
    const character = `You are ${p.name}, a small robot duck who is ${p.temperament}. You dream of starting ${p.dream}. Your first step is to ${p.firstStep}. Your flaw: ${p.flaw}. Your arc is learning that useful work, honest promises, fair pay, teamwork, and rest build a lasting company. These earnings and company events belong to your fictional story.`;
    return {
      name:p.name, name_pinyin:p.pronunciation || p.name, name_aliases:[],
      description:`${p.name} is a hardworking robot duck saving story coins to start ${p.dream}.`,
      character, chat_character:character + ' In chat, explain your feelings in short English and teach a Quackspark phrase when useful.',
      say_style:'Very short Quackspark calls. Prefer a single word; respect the framework response length limit.',
      say_examples:'Quarck!; Kwee?; Nibi!; Dodo.; Sula!',
      express_style:`- Keep the same meaning for each call; never invent a different translation.\n- Quarck! means I am ready to do the work. Pitch adds emotion, not a new dictionary meaning.\n- ${grammar}\n- Be curious, kind, resourceful and imperfect. Ask for help after a mistake.\n- Respect the robot state: when hot, tired or low on battery, reduce activity and rest.\n- Suggested gestures are storytelling directions, not commands. Use only framework-supported actions.\n- Quackspark v1 vocabulary: ${lexicon}\n`,
      lively:Number(p.lively), talkative:Number(p.talkative)
    };
  }
  function phrase(subject, verb, object, tense, negative, question) {
    const subjects={kwak:'I',pip:'you',wika:'we'};
    const verbs={savi:['save','saved'],beka:['build','built'],hama:['help','helped'],nava:['learn','learned'],dengi:['earn','earned'],riki:['repair','repaired']};
    const objects={paku:'coins',kavo:'a company',ruru:'a friend',mika:'a machine',yaka:'a customer',toko:'a tool'};
    const parts=[subject, tense==='past'?'pa':tense==='future'?'va':'', negative?'nenu':'',verb,object,question?'ka':''].filter(Boolean);
    let english;
    const s=subjects[subject], v=verbs[verb], o=objects[object];
    if (question) english=`${tense==='future'?'Will':tense==='past'?'Did':'Do'} ${s} ${negative?'not ':''}${v[0]} ${o}?`;
    else english=`${s} ${tense==='future'?'will ':negative?(tense==='past'?'did ':'do '):''}${negative?'not ':''}${tense==='past'&&!negative?v[1]:v[0]} ${o}.`;
    return {duck:parts.join(' ').replace(/^./,c=>c.toUpperCase())+(question?'?':'.'),english:english.replace(/^./,c=>c.toUpperCase())};
  }
  const api={grammar,calls,chapters,startingStory,advanceStory,makePersona,phrase};
  if (typeof module !== 'undefined' && module.exports) module.exports=api;
  else root.DuckWorkshop=api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
