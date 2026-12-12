import {readFileSync} from 'node:fs';

const root = new URL('../', import.meta.url);

// Read the same page metadata and disclosures that visitors receive.
// Rebuilding never needs a running server, a browser, or a WebGL context.
export function portfolioIndex(){
  const data = {languages:{}};
  for(const directory of ['', 'zh-hk/']){
    const pages = {};
    for(const key of ['index','about','work','skillset','contact']){
      const html = readFileSync(new URL(directory+key+'.html',root),'utf8');
      const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
      const graph = JSON.parse(json)['@graph'];
      const page = graph.find(item=>item.inLanguage);
      const {name,url,description,inLanguage} = page;
      pages[key] = {name,url,description};
      data.languages[inLanguage] = pages;
      if(key==='work'){
        pages[key].projects = page.mainEntity.itemListElement.map(({name,url})=>({name,url}));
      }
      if(key==='skillset'){
        pages[key].tools = [...html.matchAll(/data-skill-name="([^"]+)"/g)].map(match=>match[1]);
      }
      if(key==='contact' && !directory){
        const {name,alternateName,jobTitle,email,sameAs} = graph.find(item=>item['@type']==='Person');
        data.person={name,alternateName,jobTitle,email,sameAs};
        data.documents=[...html.matchAll(/href="([^"]+\.pdf)"/g)].map(match=>new URL(match[1],url).href);
      }
    }
  }
  return data;
}
