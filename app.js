const words=[
{w:"personal",p:"/ˈpɜːsənl/",m:"私人的",f:310},{w:"tie",p:"/taɪ/",m:"系；联系",f:289},{w:"still",p:"/stɪl/",m:"静止的；甚至；仍然",f:237},{w:"offer",p:"/ˈɒfə(r)/",m:"提供",f:228},{w:"addition",p:"/əˈdɪʃn/",m:"增加",f:202},{w:"success",p:"/səkˈses/",m:"成功",f:188},{w:"produce",p:"/prəˈdjuːs/",m:"生产；引起",f:187},{w:"expect",p:"/ɪkˈspekt/",m:"预料；期待",f:185},{w:"cause",p:"/kɔːz/",m:"引起；原因；事业",f:178},{w:"state",p:"/steɪt/",m:"情形；状态；声明",f:177},{w:"manage",p:"/ˈmænɪdʒ/",m:"管理；设法（to）",f:169},{w:"directly",p:"/dəˈrektli/",m:"直接地",f:166},{w:"improve",p:"/ɪmˈpruːv/",m:"改善；提高",f:165},{w:"wonder",p:"/ˈwʌndə(r)/",m:"奇迹；想知道",f:162},{w:"present",p:"/ˈpreznt/",m:"当前的；出席的；呈现；礼物",f:160},{w:"underline",p:"/ˌʌndəˈlaɪn/",m:"在……下面划线；强调",f:160},{w:"mislead",p:"/ˌmɪsˈliːd/",m:"误导",f:159},{w:"complete",p:"/kəmˈpliːt/",m:"完成；完成的；导致（to）",f:157},{w:"lead",p:"/liːd/",m:"过（……的生活）；领头；领先",f:154},{w:"sensitive",p:"/ˈsensətɪv/",m:"敏感的",f:153},{w:"valuable",p:"/ˈvæljuəbl/",m:"宝贵的",f:147},{w:"courageous",p:"/kəˈreɪdʒəs/",m:"勇敢的",f:146},{w:"tend",p:"/tend/",m:"趋向；照顾（to）",f:144},{w:"matter",p:"/ˈmætə(r)/",m:"事情；要紧",f:141},{w:"realise",p:"/ˈriːəlaɪz/",m:"意识到；实现（梦想）",f:136},{w:"acceptable",p:"/əkˈseptəbl/",m:"可接受的",f:131},{w:"consider",p:"/kənˈsɪdə(r)/",m:"考虑；认为",f:131},{w:"support",p:"/səˈpɔːt/",m:"支持",f:126},{w:"fit",p:"/fɪt/",m:"适宜的；健康的；安装（in）",f:125},{w:"hang",p:"/hæŋ/",m:"悬挂",f:124}
,
{w:"protect",p:"",m:"保护",f:31},
{w:"professional",p:"",m:"专业的；职业；专业",f:32},
{w:"widen",p:"",m:"使变宽",f:33},
{w:"require",p:"",m:"要求",f:34},
{w:"creative",p:"",m:"有创造性的",f:35},
{w:"deal",p:"",m:"处理；交易",f:36},
{w:"popularity",p:"",m:"普及；流行",f:37},
{w:"attend",p:"",m:"出席；关心；处理",f:38},
{w:"prefer",p:"",m:"更喜欢",f:39},
{w:"wild",p:"",m:"野生的",f:40},
{w:"quality",p:"",m:"质量；品质",f:41},
{w:"perform",p:"",m:"执行；表演",f:42},
{w:"promise",p:"",m:"诺言；允诺；答应",f:43},
{w:"necessarily",p:"",m:"必然地",f:44},
{w:"store",p:"",m:"储存；商店",f:45},
{w:"general",p:"",m:"普遍的",f:46},
{w:"condition",p:"",m:"情况；条件",f:47},
{w:"vary",p:"",m:"改变；不同",f:48},
{w:"suffer",p:"",m:"遭受",f:49},
{w:"speech",p:"",m:"演讲",f:50},
{w:"respect",p:"",m:"尊敬；尊重",f:51},
{w:"disappoint",p:"",m:"使失望",f:52},
{w:"simplify",p:"",m:"简化；使简单",f:53},
{w:"raise",p:"",m:"举起；筹集；提出",f:54},
{w:"refer",p:"",m:"涉及；提到；查阅",f:55},
{w:"achievement",p:"",m:"成就",f:56},
{w:"particular",p:"",m:"特别的",f:57},
{w:"prevent",p:"",m:"阻止",f:58},
{w:"regular",p:"",m:"有规律的；定期的",f:59}
,
{w:"treatment",p:"/ˈtriːtmənt/",m:"对待；治疗",f:221},
{w:"aware",p:"/əˈweə(r)/",m:"意识到的（on）",f:222},
{w:"narrow",p:"/ˈnærəʊ/",m:"（使）变窄；狭窄的",f:223},
{w:"hire",p:"/ˈhaɪə(r)/",m:"雇请",f:224},
{w:"shoulder",p:"/ˈʃəʊldə(r)/",m:"肩膀；肩负",f:225},
{w:"content",p:"/ˈkɒntent; kənˈtent/",m:"内容；目录；满意的（with）",f:226},
{w:"contribute",p:"/kənˈtrɪbjuːt/",m:"贡献；致力于（to）",f:227},
{w:"concept",p:"/ˈkɒnsept/",m:"概念",f:228},
{w:"concert",p:"/ˈkɒnsət/",m:"音乐会",f:229},
{w:"conflict",p:"/ˈkɒnflɪkt/",m:"冲突",f:230},
{w:"decade",p:"/ˈdekeɪd/",m:"十年",f:231},
{w:"sincere",p:"/sɪnˈsɪə(r)/",m:"真诚的",f:232},
{w:"release",p:"/rɪˈliːs/",m:"释放",f:233},
{w:"constant",p:"/ˈkɒnstənt/",m:"持续不断的",f:234},
{w:"conduct",p:"/kənˈdʌkt/",m:"实施",f:235},
{w:"overcome",p:"/ˌəʊvəˈkʌm/",m:"战胜；克服",f:236},
{w:"recycle",p:"/ˌriːˈsaɪkl/",m:"循环",f:237},
{w:"translate",p:"/trænsˈleɪt/",m:"翻译",f:238},
{w:"fond",p:"/fɒnd/",m:"喜欢的（of）",f:239},
{w:"grateful",p:"/ˈɡreɪtfl/",m:"感激的（to）",f:240},
{w:"guard",p:"/ɡɑːd/",m:"保卫；看守",f:241},
{w:"motivate",p:"/ˈməʊtɪveɪt/",m:"激发",f:242},
{w:"pause",p:"/pɔːz/",m:"停顿；暂停",f:243},
{w:"celebrate",p:"/ˈselɪbreɪt/",m:"庆祝",f:244},
{w:"trick",p:"/trɪk/",m:"欺骗；诡计",f:245},
{w:"anxiety",p:"/æŋˈzaɪəti/",m:"焦虑",f:246},
{w:"debate",p:"/dɪˈbeɪt/",m:"辩论",f:247},
{w:"delay",p:"/dɪˈleɪ/",m:"推迟；耽搁",f:248},
{w:"deserve",p:"/dɪˈzɜːv/",m:"值得",f:249},
{w:"schedule",p:"/ˈʃedjuːl/",m:"时间表；安排；预定",f:250},
{w:"specific",p:"/spəˈsɪfɪk/",m:"特定的；具体的",f:251},
{w:"concentrate",p:"/ˈkɒnsntreɪt/",m:"专心；集中（on）",f:252}
];
const $=id=>document.getElementById(id);let mode="choice",current=null,locked=false,session=0;
let stats=JSON.parse(localStorage.getItem("es_stats")||'{"total":0,"correct":0,"wrong":[]}');
function save(){localStorage.setItem("es_stats",JSON.stringify(stats));$("total").textContent=stats.total;$("correct").textContent=stats.correct;$("rate").textContent=stats.total?Math.round(stats.correct/stats.total*100)+"%":"0%";$("wrongCount").textContent=stats.wrong.length}
function shuffle(a){return [...a].sort(()=>Math.random()-.5)}
function optionsFor(w,reverse){let pool=shuffle(words.filter(x=>x!==w)).slice(0,3);return shuffle([w,...pool]).map(x=>reverse?x.w:x.m)}
function setMode(m){mode=m;document.querySelectorAll(".mode").forEach(b=>b.classList.toggle("active",b.dataset.mode===m));$("modeLabel").textContent=({choice:"英译中 · 选择题",reverse:"中译英 · 选择题",spell:"拼写挑战",wrong:"错题复习"})[m];nextQuestion()}
function nextQuestion(){let pool=mode==="wrong"?stats.wrong.map(w=>words.find(x=>x.w===w)).filter(Boolean):words;if(!pool.length){$("word").textContent="错题本空空如也";$("phonetic").textContent="继续保持！";$("choices").innerHTML="";$("feedback").textContent="目前没有需要复习的错词。";$("next").disabled=true;return}
current=pool[Math.floor(Math.random()*pool.length)];locked=false;session++;$("progress").textContent="本轮第 "+session+" 题";$("word").textContent=mode==="reverse"?current.m:current.w;$("phonetic").textContent=mode==="reverse"?"根据中文回忆英文":current.p;$("hint").textContent=mode==="spell"?"请根据中文释义拼写单词":mode==="reverse"?"请选择对应的英文单词":"请选择正确的中文意思";$("feedback").textContent="";$("feedback").className="feedback";$("next").disabled=true;$("showAnswer").textContent="查看释义";
const spell=mode==="spell";$("spellArea").classList.toggle("hidden",!spell);$("choices").classList.toggle("hidden",spell);$("answerInput").value="";
if(!spell){let opts=optionsFor(current,mode==="reverse");$("choices").innerHTML="";opts.forEach(v=>{let b=document.createElement("button");b.className="choice";b.textContent=v;b.onclick=()=>check(v,mode==="reverse"?current.w:current.m,b);$("choices").append(b)})}}
function check(value,expected,button){if(locked)return;locked=true;let ok=value===expected;stats.total++;if(ok){stats.correct++;$("feedback").textContent="回答正确！继续保持。";$("feedback").className="feedback good";if(mode==="wrong")stats.wrong=stats.wrong.filter(x=>x!==current.w)}else{$("feedback").textContent="再记一下："+current.w+" — "+current.m;$("feedback").className="feedback bad";if(!stats.wrong.includes(current.w))stats.wrong.push(current.w)}document.querySelectorAll(".choice").forEach(b=>{b.disabled=true;if(b.textContent===expected)b.classList.add("correct")});if(button&&!ok)button.classList.add("incorrect");$("next").disabled=false;save()}
function submit(){let v=$("answerInput").value.trim().toLowerCase();check(v,current.w,null)}
document.querySelectorAll(".mode").forEach(b=>b.onclick=()=>setMode(b.dataset.mode));$("next").onclick=nextQuestion;$("submitAnswer").onclick=submit;$("answerInput").addEventListener("keydown",e=>{if(e.key==="Enter")submit()});$("showAnswer").onclick=()=>{$("feedback").textContent=current.w+"  /  "+current.p+"  /  "+current.m;$("feedback").className="feedback";};$("reset").onclick=()=>{if(confirm("确定清空本机的学习统计和错题记录吗？")){stats={total:0,correct:0,wrong:[]};save();nextQuestion()}};$("export").onclick=()=>{let blob=new Blob([JSON.stringify({stats,words},null,2)],{type:"application/json"});let a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="english-study-record.json";a.click();URL.revokeObjectURL(a.href)};save();nextQuestion();