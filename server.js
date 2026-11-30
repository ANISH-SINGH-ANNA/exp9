const express=require('express'),bcrypt=require('bcryptjs'),jwt=require('jsonwebtoken');
const app=express();app.use(express.json());const users=new Map();
const secret=process.env.JWT_SECRET;if(!secret){console.error('Set JWT_SECRET before starting.');process.exit(1);}
app.post('/register',async(req,res)=>{
 const {username,password}=req.body||{};
 if(typeof username!=='string'||username.trim().length<3||typeof password!=='string'||password.length<10)return res.status(400).json({error:'Use a username of at least 3 characters and a password of at least 10 characters.'});
 const key=username.trim().toLowerCase();if(users.has(key))return res.status(409).json({error:'Username already exists.'});
 users.set(key,{username:username.trim(),hash:await bcrypt.hash(password,12)});res.status(201).json({message:'Account created.'});
});
app.post('/login',async(req,res)=>{
 const {username,password}=req.body||{},user=typeof username==='string'?users.get(username.trim().toLowerCase()):null;
 if(!user||typeof password!=='string'||!await bcrypt.compare(password,user.hash))return res.status(401).json({error:'Invalid username or password.'});
 res.json({token:jwt.sign({username:user.username},secret,{expiresIn:'1h'})});
});
app.get('/profile',(req,res)=>{
 const header=req.headers.authorization||'',token=header.startsWith('Bearer ')?header.slice(7):'';
 try{const payload=jwt.verify(token,secret);res.json({username:payload.username});}
 catch{res.status(401).json({error:'Valid bearer token required.'});}
});
app.listen(process.env.PORT||3001,()=>console.log('Auth demo running on port 3001'));