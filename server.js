import express from "express";
import dotenv from "dotenv";
dotenv.config();
const app=express(); app.use(express.json({limit:"1mb"})); app.use(express.static("."));
app.post("/api/chat",async(req,res)=>{
 try{
  const {message,subject,classLevel}=req.body||{};
  if(!message)return res.status(400).json({error:"Please enter a question."});
  if(!process.env.OPENAI_API_KEY)return res.status(503).json({error:"Add OPENAI_API_KEY to the server environment."});
  const response=await fetch("https://api.openai.com/v1/chat/completions",{method:"POST",headers:{"Authorization":`Bearer ${process.env.OPENAI_API_KEY}`,"Content-Type":"application/json"},body:JSON.stringify({model:process.env.OPENAI_MODEL||"gpt-4o-mini",messages:[{role:"system",content:`You are a patient, encouraging homework tutor for a student in ${classLevel}. Current subject: ${subject}. Explain concepts clearly at the student's level, use small steps and examples, ask a short check-for-understanding question when useful. Do not simply do all homework without teaching. Keep content age-appropriate. For weekly tests, ask one question at a time and wait for the student's answer.`},{role:"user",content:message}],temperature:0.6})});
  const data=await response.json(); if(!response.ok) return res.status(response.status).json({error:data.error?.message||"AI request failed."});
  const reply=data.choices?.[0]?.message?.content||"I couldn't create a reply.";
  res.json({reply});
 }catch(e){res.status(500).json({error:"Server error: "+e.message})}
});
const port=process.env.PORT||3000;app.listen(port,()=>console.log(`HomeworkAI running on ${port}`));
