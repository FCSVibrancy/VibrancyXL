'use strict';
(function(){
 const select=document.querySelector('#technical-indicator'),target=document.querySelector('#technical-rubric');
 if(!select||!target)return;
 const titles=typeof VibrancyLearningIndicatorTitles==='object'?VibrancyLearningIndicatorTitles:{};
 for(const [id,rubric] of Object.entries(VibrancyMaturity.rubrics)){const option=document.createElement('option');option.value=id;option.textContent=titles[id]||rubric.title||id;select.append(option);}
 function render(){const rubric=VibrancyMaturity.rubrics[select.value];target.replaceChildren();const list=document.createElement('ol');list.className='technical-stage-list';rubric.stages.forEach((text,i)=>{const item=document.createElement('li'),title=document.createElement('h3'),p=document.createElement('p');title.textContent=VibrancyMaturity.stages[i];p.textContent=text.replace(/\*\*/g,'');item.append(title,p);list.append(item);});target.append(list);}
 select.addEventListener('change',render);render();
})();
