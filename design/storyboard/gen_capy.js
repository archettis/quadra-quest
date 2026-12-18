const fs=require('fs');eval(fs.readFileSync('../../index.html','utf8').match(/\/\* ===================== CAPYBARA[\s\S]*?\nconst FACTS/)[0].replace(/\nconst FACTS$/,''));
const out={
 baby:capySVG({stage:0,acc:{tete:'yuzu'}}),
 young:capySVG({stage:1,acc:{tete:'yuzu'}}),
 adult:capySVG({stage:2,acc:{tete:'gamer',yeux:'lunettes'}}),
 avatar:capySVG({stage:2,acc:{tete:'gamer'},head:true}),
};
for(const id of ['yuzu','gamer','pilote','mineur','explo','couronne'])out['h_'+id]=capySVG({stage:2,acc:{tete:id},head:true});
for(const s of [0,1,2,3])out['st'+s]=capySVG({stage:s,acc:{}});
for(const k in out)out[k]=out[k].replace(/var\(--accent\)/g,'#ffab2e').replace(/<svg class="[^"]*"/,'<svg aria-hidden="true" style="width:100%;height:auto;display:block"').replace(/ role="img" aria-label="[^"]*"/,'');
fs.writeFileSync('capy.json',JSON.stringify(out));console.log(Object.keys(out).length, out.adult.length);
