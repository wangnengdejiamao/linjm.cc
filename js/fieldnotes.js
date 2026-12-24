(() => {
  'use strict';
  const find = id => document.getElementById(id);
  const tabs = find('sample-tabs');
  if (tabs) {
    // Published totals from Fig. 1 and Table 2, ApJ 1010, 121. The three partitions are independent.
    const groups = [
      {
        count: '147 / 464', label: 'retained a coherent signal',
        key: [[147, 'Kept in catalog'], [317, 'Outside catalog']],
        note: 'Each dot represents one ranked target. The 147 retained periods span 10.34 to 106.46 minutes. The layout shows counts only.'
      },
      {
        count: '111 / 147', label: 'had no prior compact-binary classification',
        key: [[111, 'No prior classification'], [36, 'Previously classified']],
        note: 'This view counts only catalog candidates. A missing classification leaves the physical nature of the source open.'
      },
      {
        count: '147', label: 'candidates by position in the Gaia color–magnitude diagram',
        key: [[52, 'White-dwarf region'], [69, 'Hot-subdwarf region'], [26, 'Intermediate']],
        note: 'These groups describe where the sources lie in a diagram of color and absolute magnitude. A spectrum can still change the interpretation.'
      }
    ];
    const colors = ['#f1b664', '#92bcd1', '#e38b78'];
    const svg = find('survey-dots');
    function show(active) {
      const group = groups[active];
      Array.from(tabs.children).forEach((tab,i) => tab.setAttribute('aria-pressed',String(i === active)));
      const columns = active === 0 ? 29 : 21, columnsWidth = 580 / columns;
      const rows = active === 0 ? 16 : 7, pitch = active === 0 ? 20 : 33;
      const key = find('sample-key'), dir = document.createDocumentFragment();
      key.replaceChildren();
      let pos = 0;
      group.key.forEach(([amount,desc],g) => {
        const item = document.createElement('span');
        item.textContent = amount + '  ' + desc;
        item.style.setProperty('--dot',colors[g]);
        key.append(item);
        for (let k = 0; k < amount; k++,pos++) {
          const pt = document.createElementNS('http://www.w3.org/2000/svg','circle');
          pt.setAttribute('cx',(pos % columns + .5) * columnsWidth);
          pt.setAttribute('cy',160 + (Math.floor(pos/columns) - (rows-1)/2) * pitch);
          pt.setAttribute('r',active === 0 ? 6.65 : 9.2);
          pt.setAttribute('fill',colors[g]);
          if (active === 0 && g === 1) pt.setAttribute('opacity','.55');
          dir.append(pt);
        }
      });
      svg.replaceChildren(dir);
      svg.setAttribute('aria-label',group.key.map(([n,text]) => n+' '+text).join(', '));
      find('sample-n').textContent=group.count;
      find('sample-label').textContent=group.label;
      find('sample-caption').textContent=group.note+' See Figure 1 and Table 2 in the paper.';
    }
    Array.from(tabs.children).forEach((tab,i)=>tab.addEventListener('click',()=>show(i)));
    tabs.hidden=false;
    svg.removeAttribute('hidden');
    show(0);
  }
  const list=document.querySelector('.cv-pubs, .pub-list');
  if(!list)return;
  const works=Array.from(list.children).map(item => [item,item.querySelector('.pub-role')?.textContent.includes('AI')?'AI manuscripts':'Physics']);
  const group=document.createElement('div');
  group.className='pub-filter';
  group.setAttribute('role','group');
  group.setAttribute('aria-label','Filter selected publications');
  const filters=['All','Physics','AI manuscripts'];
  filters.forEach((name,i)=>{
    const button=document.createElement('button');
    button.type='button';
    button.setAttribute('aria-pressed',String(i===0));
    button.textContent=name;
    button.onclick=()=>{
      Array.from(group.children).forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
      works.forEach(([item,topic])=>item.hidden=i!==0 && topic!==name);
    };
    group.append(button);
  });
  list.before(group);
})();
