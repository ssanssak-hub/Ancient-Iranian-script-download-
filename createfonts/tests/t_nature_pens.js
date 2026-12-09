var FS=require(require('path').join(__dirname,'..','web','js','shapes.js')); var S=FS.shapes||FS; /* run from an unzipped font-studio folder: node tests/t_nature_pens.js */
var kinds=['leaf','blade','twig','root','inkbrush','wave','quill','reed'];
var pts=[];for(var i=0;i<=60;i++){var t=i/60;pts.push({x:t*600,y:150*Math.sin(t*3.1),p:0.5,t:i*10});}
var bad=0;
kinds.forEach(function(k){
  var cs=S.stroke(pts,{kind:k,size:60,smooth:2});
  var ok=cs&&cs.length>0&&cs.every(function(c){return c.length>=3&&c.every(function(p){return isFinite(p.x)&&isFinite(p.y)})});
  var a=0;(cs||[]).forEach(function(c){a+=S.area(c)});
  // width profile sample: bbox height
  console.log(k,ok?'ok':'FAIL','contours',cs.length,'pts',cs.reduce(function(m,c){return m+c.length},0),'area',Math.round(a));
  if(!ok||!(Math.abs(a)>1000))bad++;
  // dot + short stroke
  var d=S.stroke([{x:0,y:0}],{kind:k,size:60,smooth:2}); if(!d||!d.length){console.log(k,'dot FAIL');bad++;}
});
// all registered in tool lists
kinds.forEach(function(k){ if(!(S.NIBS[k]||S.RIBBON_PENS[k])){console.log('unregistered',k);bad++;} });
// regression: old pens still work
['calli','pointed','taper','hollow','inline','swell'].forEach(function(k){var c=S.stroke(pts,{kind:k,size:60,smooth:2});if(!c||!c.length){console.log('regress',k);bad++;}});
console.log(bad?'FAILED '+bad:'ALL PASS');
