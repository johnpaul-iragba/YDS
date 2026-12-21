// Local owner workflow: edit the public catalog source, then commit and deploy.
import {readFile,writeFile,copyFile,mkdir,stat} from 'node:fs/promises'
import {existsSync} from 'node:fs'
import {createInterface} from 'node:readline/promises'
import {stdin as input,stdout as output} from 'node:process'
import {resolve,dirname,extname,basename} from 'node:path'
import {fileURLToPath} from 'node:url'
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..')
const dataPath=resolve(root,'src/projects.json')
const list=JSON.parse(await readFile(dataPath,'utf8'))
const rl=createInterface({input,output})
const ask=async(label,def='')=>{const result=(await rl.question(label+(def?' ['+def+']':'')+': ')).trim();return result||def}
try{
 console.log('YDS — Add a portfolio project. Press Ctrl+C to cancel before saving.\n')
 const name=await ask('Project name')
 if(!name)throw new Error('Project name is required.')
 const slugDefault=name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')
 const id=await ask('URL slug',slugDefault)
 if(!/^[a-z0-9][a-z0-9-]*$/.test(id)||list.some(p=>p.id===id))throw new Error('Choose a unique lowercase slug using letters, numbers and hyphens.')
 const category=await ask('Category','Websites')
 const status=await ask('Status (e.g. Portfolio prototype, In-house storefront, Client project)','Portfolio prototype')
 const summary=await ask('Short summary');if(!summary)throw new Error('Summary is required.')
 const description=await ask('Project description',summary)
 const goal=await ask('Goal')
 const solution=await ask('Solution')
 const role=await ask('Your role')
 const tags=(await ask('Technology tags, comma-separated')).split(',').map(t=>t.trim()).filter(Boolean)
 const url=await ask('Live HTTPS URL (optional)')
 if(url){const parsed=new URL(url);if(parsed.protocol!=='https:')throw new Error('Only HTTPS live links are supported.')}
 const source=await ask('Local screenshot path (optional)')
 let imagePath=null,assetFile=null,file=null
 if(source){file=resolve(source.replace(/^["']|["']$/g,''));const extension=extname(file).toLowerCase();if(!['.png','.jpg','.jpeg','.webp','.avif'].includes(extension))throw new Error('Use a PNG, JPG, WEBP or AVIF screenshot.');const info=await stat(file);if(!info.isFile()||info.size>10*1024*1024)throw new Error('Screenshot must be a file under 10 MB.');assetFile=resolve(root,'public/images',id+extension);if(existsSync(assetFile))throw new Error('Screenshot filename exists; choose a different project slug.');imagePath='/images/'+basename(assetFile)}
 const featured=/^(y|yes)$/i.test(await ask('Feature on homepage? (y/n)','y'))
 console.log('\nProject: '+name+' → /work/'+id+'\nStatus: '+status+'\nLive URL: '+(url||'Not set')+'\n')
 if(!/^(y|yes)$/i.test(await ask('Save project? (y/n)','n'))){console.log('Cancelled. No changes made.');process.exitCode=0}
 else{
  const project={id,name,category,status,summary,description,goal:goal||'Project goals to be documented.',solution:solution||'Project details to be documented.',role:role||'Portfolio entry.',tags,featured,...(imagePath?{image:imagePath,imageAlt:name+' project screenshot'}:{visual:'generic'}),...(url?{url}:{} )}
  if(assetFile){await mkdir(dirname(assetFile),{recursive:true});await copyFile(file,assetFile)}
  list.push(project);await writeFile(dataPath,JSON.stringify(list,null,2)+'\n');console.log('Project saved. Run npm run dev to review, then commit and push to publish your updated gallery. No project is published until deployment.')
 }
}catch(error){console.error(error.message);process.exitCode=1}finally{rl.close()}
