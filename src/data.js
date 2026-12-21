export const services = [
  {id:'web',icon:'↗',name:'Web development',desc:'Modern, responsive websites designed around what your business actually needs.',price:500,unit:'project',items:['Custom design & development','Mobile-first experience','Performance & SEO foundations']},
  {id:'commerce',icon:'◫',name:'E-commerce',desc:'Turn your catalog into a storefront with checkout, stock management and customer accounts.',price:null,unit:'quote',items:['Online storefront','Checkout & inventory','Customer and admin workflows']},
  {id:'care',icon:'⌘',name:'Website maintenance',desc:'Keep your website up to date long after launch, without the technical stress.',price:50,unit:'month',items:['Content updates','Routine health checks','Technical support']},
  {id:'store',icon:'▤',name:'E-commerce management',desc:'Ongoing support for businesses running an online shop.',price:150,unit:'month',items:['Catalog & storefront updates','Order workflow support','Site maintenance']},
  {id:'redesign',icon:'◈',name:'Website redesign',desc:'Refresh a dated or confusing digital experience while retaining your brand.',price:300,unit:'project',items:['Interface refresh','Responsive layout','Usability review']},
  {id:'seo',icon:'⊕',name:'SEO management',desc:'Improve the technical foundations that help people discover your business.',price:100,unit:'month',items:['Technical SEO review','Page optimization','Monthly priorities']},
  {id:'automation',icon:'✳',name:'AI & automation',desc:'Connect tools, simplify repetitive tasks and explore practical AI workflows.',price:null,unit:'quote',items:['Workflow consultation','Integration planning','Custom implementation']},
  {id:'apps',icon:'▣',name:'Apps & custom systems',desc:'Build tailored digital tools, dashboards and web apps for your team.',price:null,unit:'quote',items:['Requirements & scope','Custom interfaces','Backend integration']}
]
export const plans = [services[0],services[2],services[3]]
export const money = n => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n);
export function estimate(ids) {
  const selected=services.filter(s=>ids.includes(s.id));
  return {oneTime:selected.filter(s=>s.unit==='project').reduce((sum,s)=>sum+s.price,0),monthly:selected.filter(s=>s.unit==='month').reduce((sum,s)=>sum+s.price,0),custom:selected.filter(s=>s.unit==='quote').length}
}
export function makeBrief(values, ids, now=Date.now()) {
  const selected=services.filter(s=>ids.includes(s.id))
  return {id:'YDS-'+now.toString(36).toUpperCase(),created:new Date(now).toISOString(),name:values.name.trim(),business:values.business.trim(),email:values.email.trim(),goal:values.goal.trim(),timeline:values.timeline,services:selected.map(s=>s.name),estimate:estimate(ids)}
}
export function briefText(b) {
  return ['YDS — PROJECT BRIEF',b.id,'Created: '+new Date(b.created).toLocaleDateString('en-US'),'Name: '+b.name,'Business: '+b.business,'Email: '+b.email,'Services: '+b.services.join(', '),'Timeline: '+b.timeline,'Project goals: '+b.goal,'Indicative project cost: '+money(b.estimate.oneTime),'Indicative monthly cost: '+money(b.estimate.monthly),b.estimate.custom?'Custom work requires a quote.':'','These are starting estimates, not a proposal or invoice.'].filter(Boolean).join('\n')
}
