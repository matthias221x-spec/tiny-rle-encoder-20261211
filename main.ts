import fs from'fs'
let e=process.env,i=e.MAKEFUN_INPUT_DIR||'/input',o=e.MAKEFUN_OUTPUT_DIR||'/output',f=fs.readdirSync(i)[0],s=fs.readFileSync(i+'/'+f,'utf8').split('\n'),r=''
for(let k=1;k<=+s[0];k++)r+=s[k].replace(/(.)\1*/g,(m,c)=>m.length+c)+'\n'
fs.writeFileSync(o+'/'+f.slice(0,-3)+'.out',r)
