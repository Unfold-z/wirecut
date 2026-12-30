const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path')
const html=fs.readFileSync(process.argv[2]||path.resolve("index.html"),'utf8')
const stub=()=>{}
function element(){return new Proxy({width:900,height:600,parentElement:{},style:{},children:[],append(...a){this.children.push(...a)},replaceChildren(){this.children=[]},classList:{remove:stub,toggle:stub,contains:()=>true},options:Array.from({length:9},()=>({text:'test'})),checked:false,value:2,getContext:element},{get:(a,k)=>a[k]??stub})}
for(let m of html.matchAll(/ id="?(\w+)/g))global[m[1]]=element()
global.document={createElement:element,getElementById:id=>global[id]};global.window={};global.ResizeObserver=class{observe(){}};global.setInterval=stub;global.confirm=()=>true;global.localStorage={getItem:()=>''}
function appTests(){
tol.value=.005;minSeg.value=minRad.value=.2;frameLines.checked=false
$('lengthMode').value='auto';circleLead.value='center';ruler.classList.contains=()=>false
const close=(a,b)=>assert(Math.abs(a-b)<1e-6, a+' != '+b)
function records(data){
let lines=data.trim().split(/\r?\n/),rows=[]
for(let i=0;i<lines.length;i+=2){
let k=+lines[i],v=lines[i+1]
if(!k)rows.push({type:v})
let r=rows.at(-1);if(!(k in r))r[k]=v}
return rows}
function validate(){
let enabled=parts.filter(q=>!q.off)
assert(enabled.length&&!save.disabled)
let file=machiningDXF(),rows=records(file),type=k=>rows.filter(r=>r.type===k)
let paths=type('LWPOLYLINE'),leads=type('LINE'),points=type('POINT'),labels=type('TEXT')
for(let list of [paths,leads,points,labels])assert.equal(list.length,enabled.length)
let data=file.split(/\r?\n/),pairs=[]
for(let j=0;j<data.length;j+=2)pairs.push([+data[j],data[j+1]])
let poly=[],vertices
for(let [k,v] of pairs){
if(k===0){vertices=null;if(v==='LWPOLYLINE'){vertices=[];poly.push(vertices)}}
if(vertices&&k===10)vertices.push([+v])
if(vertices&&k===20)vertices.at(-1).push(+v)
if(vertices&&k===42)vertices.at(-1).push(+v)}
for(let [i,q] of enabled.entries()){
let line=leads[i],point=points[i],p=poly[i]
assert.equal(paths[i][8],'CUT_'+(i+1));assert.equal(+labels[i][1],i+1);assert.equal(+paths[i][70],1)
assert.equal(line[8],'LEAD');assert.equal(point[8],'THREAD');assert.equal(labels[i][8],'ORDER')
for(let j=0;j<2;j++){close(+line[10+10*j],q.start[j]);close(+point[10+10*j],q.start[j]);close(+line[11+10*j],q.path[1][j]);close(p[0][j],q.path[1][j])}
let length=0,area=0
for(let j=0;j<p.length;j++){
let a=p[j],b=p[(j+1)%p.length],d=Math.hypot(a[0]-b[0],a[1]-b[1]),angle=4*Math.atan(a[2]),r=angle?d/(2*Math.sin(Math.abs(angle)/2)):0
length+=angle?r*Math.abs(angle):d;area+=a[0]*b[1]-a[1]*b[0]+r*r*(angle-Math.sin(angle))}
close(length,q.size);assert.equal(Math.sign(area),Math.sign(winding(q.p)))
}
return file}
function smoke(){
loadData([{p:box(0,0,60,60),l:'X'},{p:arc(12,12,6),l:'X'},{p:box(22,24,20,4),l:'X'}],'sample')
setScope('inner');assert.equal(cleanSet().length,3);validate()
cleanSelected.checked=true;assert.equal(cleanSet().length,2);cleanSelected.checked=false
let seq=parts.filter(q=>!q.off).reverse();seqBtn.onclick();for(let q of seq)tapPart(q)
assert(seq.every((q,i)=>q.id===i+1));validate()
for(let q of seq){sel=q;reverse.onclick();validate()}
setScope('none');assert(save.disabled&&!joinSave.disabled)
for(let gap of [.005,.0051]){
loadData([{p:[[0,0],[10,0],[10,10],[0,10],[0,gap]],l:'T'}],'gap')
assert.equal(parts.length,gap<=.005?1:0)}
diffDemo.onclick();assert.equal(diffResult.length,2)
console.log('PASS synthetic')}
smoke()
}
eval(html.split('<script>')[1].split('</script>')[0]+'\n;('+appTests.toString()+')()')
