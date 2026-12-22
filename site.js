/* Independent interactions for the portfolio; no Framer runtime required. */
const experiences={
 '许府牛':'负责品牌全域视觉设计，覆盖门店、线上平台及营销活动，统一品牌视觉体系。运用 AI 辅助创意与素材生成，并沉淀视觉规范及设计模板，提升主视觉与延展物料的产出效率。',
 '同花顺':'负责同花顺及海外产品 AInvest 的视觉体系建设，涵盖 3D 创意、插画、动效及多端 UI 组件。支持运营活动与海外社媒增长，借助 AI 提升物料产出效率 30% 以上，助力 Google 广告 ROI 提升 20% 以上。',
 '字节跳动':'参与亿元级品牌广告项目，负责主视觉、2D/3D 特效贴纸及营销物料设计。支持“水晶晶女孩”等重点项目与多场大型营销活动，推动品牌曝光、资源置换及页面转化。',
 '阿里巴巴国际站':'负责阿里巴巴国际站中西部大区市场视觉，覆盖线上线下活动主视觉、传播物料及视频栏目包装，支持多个 S 级市场项目执行与落地。',
 '涅生电商':'负责美的、合生元、维他奶、格兰仕等品牌旗舰店视觉，涵盖活动页面、推广素材及详情页优化，积累食品、家电与母婴等跨品类电商设计经验。'
};
document.querySelectorAll('[data-experience]').forEach(el=>{
 const name=el.dataset.experience;
 const description=document.createElement('div');description.className='experience-description';description.hidden=true;description.textContent=experiences[name];el.append(description);
 const toggle=()=>{const open=el.getAttribute('aria-expanded')!=='true';el.setAttribute('aria-expanded',String(open));el.setAttribute('aria-label',(open?'收起':'展开')+name+'工作经历');description.hidden=!open;};
 el.addEventListener('click',toggle);el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle();}});
});
// A working page progress indicator, used on the long project pages.
const progress=document.querySelector('[role="progressbar"]');
if(progress){const update=()=>{const total=document.documentElement.scrollHeight-innerHeight;const value=total>0?Math.min(100,scrollY/total*100):100;progress.setAttribute('aria-valuenow',Math.round(value));progress.style.width=value+'%';};addEventListener('scroll',update,{passive:true});update();}
