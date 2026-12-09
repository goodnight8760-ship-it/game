const fs=require('fs'),vm=require('vm');
const src=fs.readFileSync(__dirname+'/src/data.js','utf8')+'\n'+fs.readFileSync(__dirname+'/src/engine.js','utf8')+'\n'+fs.readFileSync(__dirname+'/simbot.js','utf8');
const ctx={console,Math,Date,Set,Object,JSON};vm.createContext(ctx);vm.runInContext(src,ctx);
const hero=process.argv[2]||'W',N=+process.argv[3]||40,A=+process.argv[4]||0;
const res=ctx.simRuns(hero,N,A);console.log(hero,'asc',A,JSON.stringify(res));
