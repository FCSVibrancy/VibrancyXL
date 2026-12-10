'use strict';
const controls=require('../thriving-controls.js');
const snapshot=require('../data/thriving-commitments.json');
const {generate}=require('../lib/thriving-report.cjs');
module.exports=async function thrivingReport(req,res){
 res.setHeader('Cache-Control','no-store, max-age=0');res.setHeader('X-Content-Type-Options','nosniff');
 if(req.method!=='GET'){res.setHeader('Allow','GET');return res.status(405).json({error:'Method not allowed.'})}
 try{
  // Fresh live read is required. Never quietly substitute the saved demo snapshot.
  const current=await controls.load(snapshot);
  const report=await generate(current.data,{generatedAt:current.loadedAt});
  res.setHeader('Content-Type','application/pdf');res.setHeader('Content-Disposition','attachment; filename="Thriving_Learner_Dashboard.pdf"');res.setHeader('X-Report-Source','google-sheet');res.setHeader('X-Report-Pages',String(report.pages));res.setHeader('X-Report-Generated-At',report.generatedAt);
  return res.status(200).send(report.buffer);
 }catch(error){console.error('Thriving Learner PDF generation failed:',error.message);return res.status(error.status===422?422:503).json({error:error.status===422?error.message:'The report could not be generated from current Google Sheet data. Please try again. No saved data was substituted.'})}
};
