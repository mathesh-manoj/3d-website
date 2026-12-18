const fs=require('fs')
const js=require('esbuild').buildSync({entryPoints:['main.jsx'],bundle:true,minify:true,write:false,loader:{'.png':'dataurl'}}).outputFiles[0].text
const html='<!doctype html><html lang="en"><meta charset=utf-8><meta name="viewport" content="width=device-width,initial-scale=1"><title>Avengers | Doomsday — Fan Experience</title><style>'+fs.readFileSync('style.css','utf8')+'</style><div id="root"></div><script>'+js.replaceAll('</script','<\\/script')+'</script></html>'
fs.writeFileSync('Doomsday.html',html)
if(process.argv[2]==='serve')require('http').createServer((req,res)=>{res.setHeader('Content-Type','text/html');res.end(html)}).listen(5173,'127.0.0.1',()=>console.log('http://127.0.0.1:5173'))


    // this change made for feature branch 