import list from './projects.json'
export const projects=list
export const featuredProjects=projects.filter(p=>p.featured)
export const categories=['All work',...new Set(projects.map(p=>p.category))]
export const findProject=id=>projects.find(p=>p.id===id)
export const filterProjects=category=>category==='All work'?projects:projects.filter(p=>p.category===category)
