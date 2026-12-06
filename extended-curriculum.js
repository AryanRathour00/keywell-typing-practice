// Keywell original extended curriculum, guided by the publicly published Grade 5 topic sequence.
// Stages 01-06 stay in place so existing stars, saved progress, and practice controls are preserved.
(() => {
  const totalTarget = 1256;
  const addCount = totalTarget - lessons.length;
  if (addCount <= 0) return;
  const plans = [
    {title:'Number row lab',goal:20,desc:'Build number-row fluency with sequences, practical values, codes, and shifted symbols.',units:[['Number sequences','number patterns','digit groups'],['Dates and schedules','calendar entries','time plans'],['Prices and percentages','purchase totals','discount examples'],['Codes and identifiers','reference codes','short IDs']]},
    {title:'Words and common patterns',goal:25,desc:'Strengthen word recognition, spelling patterns, and accurate repeated typing.',units:[['Letter patterns','common letter pairs','word families'],['Word recognition','everyday words','short phrases'],['Roots and word parts','prefix examples','word roots'],['Fluency reviews','mixed spelling patterns','steady rhythm']]},
    {title:'Language arts',goal:30,desc:'Practice punctuation, grammar, dialogue, and clear sentence editing.',units:[['Sentence building','complete sentences','clear ideas'],['Grammar in use','verbs and subjects','sentence choices'],['Dialogue and quotations','spoken words','conversation marks'],['Editing for accuracy','revised sentences','careful corrections']]},
    {title:'Math and data',goal:38,desc:'Type original grade-level math language, decimals, measurements, and data.',units:[['Place value and decimals','place values','decimal examples'],['Operations and expressions','number expressions','operation steps'],['Money and percentages','budget totals','percent changes'],['Tables and coordinates','data points','chart values']]},
    {title:'Science in context',goal:46,desc:'Build fluency with original passages about living systems, Earth, and space.',units:[['Life science','habitats','organism observations'],['Earth and geology','rock layers','land and water'],['Space and seasons','planet observations','seasonal patterns'],['Scientific explanations','evidence notes','class observations']]},
    {title:'People, places, and history',goal:54,desc:'Practice names, locations, timelines, and civic ideas in mixed text.',units:[['Geography and landmarks','maps and regions','landmark notes'],['Communities and civics','community roles','civic choices'],['Timelines and history','historical timelines','past and present'],['People and cultures','cultural traditions','community stories']]},
    {title:'Digital life and communication',goal:64,desc:'Type useful messages, links, file names, and safe digital habits.',units:[['Digital citizenship','safe online choices','privacy reminders'],['Messages and documents','email drafts','file notes'],['Research and sources','research questions','source checks'],['Clean edits and shortcuts','editing habits','keyboard practice']]},
    {title:'Reading and expression',goal:76,desc:'Improve sustained typing with poetry, explanations, and original stories.',units:[['Poetry and rhythm','poem lines','rhythm patterns'],['Compare and explain','comparison notes','reasoned answers'],['Informational paragraphs','short reports','clear explanations'],['Stories and clues','mystery clues','story details']]},
    {title:'Mixed fluency and benchmark',goal:100,desc:'Combine capitals, numbers, punctuation, symbols, and longer real-world passages.',units:[['Daily mixed writing','daily notes','practical messages'],['Number and symbol endurance','mixed symbols','numeric details'],['Accuracy under pressure','careful timed passages','precision checks'],['100 WPM mixed benchmark','benchmark passages','mixed-content goals']]}
  ];
  const people=['Maya','Jordan','Priya','Alex','Sam','Riley','Avery','Nina','Omar','Taylor','Casey','Noah'];
  const places=['Cedar Park','Lakeview','North Harbor','Maple Hill','Riverbend','Pine Grove','Westfield','Brighton'];
  const verbs=['recorded','compared','reviewed','organized','measured','explained','checked','updated'];
  const endings=['Check each detail before sharing the final note.','A clear answer includes evidence and careful punctuation.','Use a steady rhythm, then review the result for accuracy.','The group saved the final version for the next lesson.'];
  const pad=(n,size)=>String(n).padStart(size||4,'0');
  const makeText=(unit,stageNo,lessonNo,globalNo)=>{
    const person=people[(globalNo*7+stageNo)%people.length], place=places[(globalNo*5+lessonNo)%places.length];
    const verb=verbs[(globalNo+stageNo*3)%verbs.length], a=(globalNo*37+lessonNo*11+stageNo*19)%997+3;
    const b=(globalNo*17+lessonNo*23+stageNo*7)%89+11, pct=(globalNo*13+lessonNo*9)%41+10;
    const hour=(globalNo*3+lessonNo)%12+1, minute=String((globalNo*7+lessonNo*11)%60).padStart(2,'0');
    const price=(((globalNo*13+lessonNo*7)%900+100)/100).toFixed(2), code='KW-'+pad(globalNo)+'-'+String.fromCharCode(65+(globalNo%26))+String((lessonNo%9)+1);
    const forms=[
      person+' '+verb+' '+a+' '+unit[1]+' in '+place+'; the next check is at '+hour+':'+minute+'.',
      'For '+unit[2]+', compare '+a+' with '+b+'. The difference is '+Math.abs(a-b)+', and the note is marked '+pct+'% complete.',
      '"Keep the '+unit[1]+' clear," '+person+' wrote. Reference: '+code+'; estimated cost: $'+price+'.',
      'The class reviewed '+a+' '+unit[2]+' on May '+((globalNo%28)+1)+', 2026, then explained what changed.'
    ];
    let text=forms[(lessonNo+stageNo)%forms.length]+' '+endings[(globalNo+stageNo)%endings.length];
    if(stageNo>=15) text+=' Ref '+code+': '+person+' checked '+pct+'% of the '+unit[1]+' before 5:'+minute+' PM.';
    return text;
  };
  const first=lessons.length, perStage=Math.floor(addCount/plans.length), extra=addCount%plans.length;
  let globalNo=first;
  plans.forEach((plan,s)=>{
    const stageNo=s+7, stageId=String(stageNo).padStart(2,'0'), count=perStage+(s<extra?1:0), names=[];
    let local=0;
    plan.units.forEach((unit,u)=>{
      const unitCount=Math.floor(count/plan.units.length)+(u<count%plan.units.length?1:0);
      for(let j=0;j<unitCount;j++){
        local++; globalNo++;
        const title=unit[0]+' '+String(j+1).padStart(2,'0');
        names.push(title);
        lessons.push({id:stageId,name:plan.title,desc:plan.desc,title:title,text:makeText(unit,stageNo,local,globalNo),goalWpm:plan.goal,unit:unit[0]});
      }
    });
    stages.push([stageId,plan.title,plan.desc,names]);
  });
  if(lessons.length!==totalTarget) throw new Error('Extended curriculum count mismatch: '+lessons.length);
  const starData=data.stars||{};
  data.done=lessons.filter(lesson=>(starData[lesson.title]||0)>=(Number(lesson.id)<=6?3:5)).map(lesson=>lesson.title);
  completed.clear(); data.done.forEach(title=>completed.add(title));
  const currentRender=window.render;
  window.render=function(){
    currentRender(); const firstUnmastered = lessons.find(l => Number(l.id) <= 6 && (starData[l.title] || 0) < 5); const heroTag = document.querySelector('#hero .hero-tag'); if (firstUnmastered && heroTag && Number(heroTag.textContent.slice(0, 2)) > 6) { document.querySelector('#hero h2').textContent = firstUnmastered.title; document.querySelector('#hero p').textContent = 'Earn 5 stars on every lesson in stages 01–06 before stage 07 unlocks.'; heroTag.textContent = 'FOUNDATION MASTERY REVIEW'; const button = document.querySelector('#hero button'); button.textContent = 'Review lesson →'; button.onclick = () => window.startLesson(lessons.indexOf(firstUnmastered)); }
    const heading=document.querySelector('#learn .eyebrow');
    if(heading) heading.textContent=lessons.length+' LESSONS · '+stages.length+' STAGES';
    const note=document.querySelector('#home .metric:nth-child(4) small');
    if(note) note.textContent='of '+lessons.length+' in your path';
    const host=document.getElementById('alllessons');
    if(!host) return;
    const parts=[...host.children]; host.innerHTML='';
    for(let i=0;i<parts.length;i+=2){
      const title=parts[i], grid=parts[i+1]; if(!title||!grid) continue;
      const details=document.createElement('details'); details.className='curriculum-stage';
      const summary=document.createElement('summary');
      summary.innerHTML='<span>'+title.querySelector('h3').textContent+'</span><small>'+title.querySelector('.today').textContent+'</small>';
      details.append(summary,grid); if(i===0) details.open=true; host.append(details);
    }
  };
  const style=document.createElement('style');
  style.textContent='.curriculum-stage{margin:12px 0;border:1px solid var(--line);border-radius:14px;background:#fff;overflow:hidden}.curriculum-stage>summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;padding:17px 18px;font-weight:700;color:var(--deep)}.curriculum-stage>summary::-webkit-details-marker{display:none}.curriculum-stage>summary:after{content:"＋";font-size:16px}.curriculum-stage[open]>summary:after{content:"−"}.curriculum-stage>summary small{font-weight:500;color:var(--muted);margin-left:12px}.curriculum-stage>.lesson-grid{padding:0 12px 14px;max-height:65vh;overflow:auto}.curriculum-stage:focus-within{outline:2px solid #9ac779}';
  document.head.append(style); window.render();
})();

render=window.render;
