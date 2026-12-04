const fs=require('node:fs');
fs.rmSync('public',{recursive:true,force:true});fs.mkdirSync('public');
for(const file of ['index.html','firebase-config.js','assets','views','vendor'])fs.cpSync(file,'public/'+file,{recursive:true});
