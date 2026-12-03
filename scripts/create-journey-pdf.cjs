const fs=require('node:fs'),path=require('node:path'),PDFDocument=require('pdfkit');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'journey.html'),'utf8');
const article=html.match(/<article class="journey-story"[\s\S]*?<\/article>/)?.[0];
if(!article)throw Error('Journey story not found');
const paragraphs=[...article.matchAll(/<p>([\s\S]*?)<\/p>/g)].map(m=>m[1].replace(/<\/?strong>/g,'**').replace(/<[^>]+>/g,'').trim());
if(paragraphs.length!==7)throw Error('Expected seven complete narrative paragraphs');
const title='Our Journey with Local Accountability',subtitle='A Journey of Continuous Improvement, Innovation, and Learning';
const doc=new PDFDocument({size:'LETTER',margin:0,autoFirstPage:false,info:{Title:title,Author:'Fleming County Schools',Subject:subtitle}});
doc.registerFont('Body','/System/Library/Fonts/Supplemental/Arial.ttf');doc.registerFont('Strong','/System/Library/Fonts/Supplemental/Arial Bold.ttf');
const INK='#1c292b',MUTED='#51605e',GOLD='#ad9440',width=548,left=32;
const chunks=[];doc.on('data',c=>chunks.push(c));doc.on('end',()=>{const b=Buffer.concat(chunks),out=path.join(root,'output/pdf/our-journey-with-local-accountability.pdf');fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,b);fs.writeFileSync(path.join(root,'our-journey-with-local-accountability.pdf'),b);console.log(JSON.stringify({output:out,pages:1,paragraphs:paragraphs.length,bytes:b.length}));});
function text(value,x,y,w,size=10.5,bold=false,color=INK,opts={}){doc.font(bold?'Strong':'Body').fontSize(size).fillColor(color);const options={width:w,lineGap:1.2,...opts};const h=doc.heightOfString(value,options);doc.text(value,x,y,options);return y+h;}
function line(x,y,w,color='#c3cbc5',weight=.5){doc.save().strokeColor(color).lineWidth(weight).moveTo(x,y).lineTo(x+w,y).stroke().restore();}
function rich(value,y,size=11){
 let bold=false,word=[],words=[];const flush=()=>{if(word.length){words.push(word);word=[];}};
 for(const token of value.match(/\*\*|\s+|[^\s*]+/g)||[]){if(token==='**'){bold=!bold;continue;}if(/^\s+$/.test(token)){flush();continue;}doc.font(bold?'Strong':'Body').fontSize(size);word.push({text:token,bold,width:doc.widthOfString(token)});}
 flush();if(bold)throw Error('Unbalanced emphasis');doc.font('Body').fontSize(size);const space=doc.widthOfString(' '),leading=size*1.17+2;let x=left,lineWidth=0;
 for(const parts of words){const w=parts.reduce((s,p)=>s+p.width,0);if(lineWidth&&lineWidth+space+w>width){y+=leading;x=left;lineWidth=0;}if(lineWidth){x+=space;lineWidth+=space;}for(const p of parts){doc.font(p.bold?'Strong':'Body').fontSize(size).fillColor(INK).text(p.text,x,y,{lineBreak:false});x+=p.width;lineWidth+=p.width;}}
 return y+leading;
}
doc.addPage();doc.save().rect(32,21,48,48).clip();const scale=48/2355;doc.image(path.join(root,'assets/fcs-district-report-logo.png'),32-1770*scale,21-510*scale,{width:6000*scale});doc.restore();
text('VIBRANCY',92,26,280,20,true);text('FLEMING COUNTY SCHOOLS',92,51,280,9);
text('OUR JOURNEY\nLocal Accountability\nContinuous improvement',375,28,205,8,false,MUTED,{align:'right'});line(32,71,548,GOLD,2);
doc.save().fillColor('#f8f4e4').roundedRect(32,84,548,68,12).fill().restore();text(title,46,97,520,21,true);text(subtitle,46,126,520,10.3,false,MUTED);
const milestones=[['2021','The first step','#f8f4e4'],['January 2022','Measures of Quality','#e9eef2'],['Today','Bringing our system together','#eaf2ec']];
milestones.forEach(([date,label,color],i)=>{const x=32+i*186;doc.save().fillColor(color).roundedRect(x,164,176,44,8).fill().restore();text(date,x+10,172,156,9,true);text(label,x+10,187,156,8.5);});
let y=222;for(const paragraph of paragraphs)y=rich(paragraph,y,11)+7;
if(y>681)throw Error('Narrative exceeds one-page layout: '+y);
doc.save().fillColor('#f8f4e4').roundedRect(32,y+3,548,34,8).fill().restore();text('One Vision. One System. Every Learner Thriving.',44,y+13,524,12,true,INK,{align:'center'});
line(32,741,548,'#aab5aa');text(title,32,749,465,7,false,MUTED);text('1 of 1',530,749,50,7,false,MUTED,{align:'right'});
text('One Vision. One System. Every Learner Thriving!',32,762,548,7,true,MUTED,{align:'center'});text('Vibrancy | Fleming County Schools | A Member of the Learner Success Network',32,774,548,7,false,MUTED,{align:'center'});
doc.end();
