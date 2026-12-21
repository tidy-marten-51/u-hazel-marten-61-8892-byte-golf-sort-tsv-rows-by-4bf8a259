let{readdirSync:d,readFileSync:r,writeFileSync:w}=require('fs'),f=d('/input')[0],k=x=>x.split('\t')[1].replace(/\d+/g,m=>m.padStart(99,0))
w('/output/'+f.replace('.in','.out'),(r('/input/'+f)+'').slice(0,-1).split`\n`.sort((a,b)=>k(a)<k(b)?-1:k(a)>k(b)).join`\n`+'\n')
