const fs=require('node:fs');
fs.rmSync('public',{recursive:true,force:true});fs.mkdirSync('public');
for(const file of ['index.html','firebase-config.js','assets','views','vendor'])fs.cpSync(file,'public/'+file,{recursive:true});
const crypto=require('node:crypto');
let index=fs.readFileSync('public/index.html','utf8');
for(const asset of ['vendor/angularfire-helper.js','assets/scripts/app.js']){
 const hash=crypto.createHash('sha256').update(fs.readFileSync('public/'+asset)).digest('hex').slice(0,12);
 index=index.replace('src="'+asset+'"','src="'+asset+'?v='+hash+'"');
}
fs.writeFileSync('public/index.html',index);

fs.copyFileSync('robots.txt','public/robots.txt');
