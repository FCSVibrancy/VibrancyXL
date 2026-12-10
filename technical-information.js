'use strict';
(function(){
 const select=document.querySelector('#technical-indicator'),target=document.querySelector('#technical-rubric');
 if(!select||!target)return;
 const titles=typeof VibrancyLearningIndicatorTitles==='object'?VibrancyLearningIndicatorTitles:{
  "curriculum": "Students Learn What Matters Most",
  "standards": "Students Understand What They Are Learning and Why",
  "scales": "Students Recognize What Successful Learning Looks Like",
  "expectations": "Students Engage in Grade-Level Learning",
  "thinking-1": "Students Apply Learning to Real-World Problems",
  "thinking-2": "Students Connect Learning Across Subjects",
  "thinking-3": "Students Experience Learning Shaped by Community Partnerships",
  "voice-1": "Students Influence Learning Decisions",
  "voice-2": "Students Make Meaningful Learning Choices",
  "voice-3": "Students Connect Learning to Their Interests and Aspirations",
  "voice-4": "Students Explore Questions and Discover Ideas",
  "work-1": "Students Use Writing to Develop and Show Learning",
  "work-2": "Students Demonstrate Learning Through Performance",
  "work-3": "Students Explain Learning Through Portfolios and Presentations",
  "work-4": "Students Apply Learning Through Projects",
  "work-5": "Students Connect Learning to BPI Competencies",
  "work-6": "Students Document Learning on Their BPI Websites",
  "work-7": "Students Demonstrate Individual Learning in Collaborative Work",
  "scales-self-check": "Students Check Their Work and Identify Next Steps",
  "feedback-3": "Students Receive Timely Feedback Aligned to Mastery",
  "feedback-4": "Students Use Feedback to Improve Their Work",
  "feedback-5": "Students Receive Consistent Judgments of Their Learning",
  "support-1": "Students Receive Timely Support and Extension",
  "support-2": "Students Learn With and From One Another",
  "support-3": "Students Reflect and Plan Their Next Steps",
  "support-4": "Students Receive Targeted, Systematic Support",
  "support-5": "Students Apply Learning With Responsive Workshop Support",
  "support-6": "Students Receive Support Reviewed for Learning Progress",
  "thriving-1": "Students Grow Across Grades and Content Areas",
  "thriving-2": "Students Demonstrate Mastery Across Grades and Content Areas",
  "thriving-3": "Students Prepare for Their Next Steps Across Grades and Content Areas",
  "thriving-agency": "Students Take Ownership of Their Learning",
  "thriving-4": "Students Experience Safety, Belonging, and Support"
};
 for(const [id,rubric] of Object.entries(VibrancyMaturity.rubrics)){const option=document.createElement('option');option.value=id;option.textContent=titles[id]||rubric.title||id;select.append(option);}
 function render(){const rubric=VibrancyMaturity.rubrics[select.value];target.replaceChildren();const list=document.createElement('ol');list.className='technical-stage-list';rubric.stages.forEach((text,i)=>{const item=document.createElement('li'),title=document.createElement('h3'),p=document.createElement('p');title.textContent=VibrancyMaturity.stages[i];p.textContent=text.replace(/\*\*/g,'');item.append(title,p);list.append(item);});target.append(list);}
 select.addEventListener('change',render);render();
})();
