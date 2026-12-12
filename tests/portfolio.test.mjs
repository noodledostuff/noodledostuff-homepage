import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {portfolioIndex} from '../scripts/portfolio-index.mjs';

const root=new URL('../',import.meta.url);
const read=file=>readFileSync(new URL(file,root),'utf8');
const data=portfolioIndex();
const sitemap=read('sitemap.xml');

test('published JSON directory matches both languages and links to real documents',()=>{
  assert.deepEqual(JSON.parse(read('assets/portfolio.json')),data);
  assert.deepEqual(Object.keys(data.languages),['en-HK','zh-HK']);
  assert.equal(data.documents.length,2);
  for(const doc of data.documents)assert.ok(existsSync(new URL(new URL(doc).pathname.slice(1),root)));
});

for(const [lang,pages] of Object.entries(data.languages)){
  const local=url=>new URL(url).pathname.slice(1);
  test(lang+' pages include readable content and reciprocal, canonical links',()=>{
    assert.equal(Object.keys(pages).length,5);
    for(const [key,{url}] of Object.entries(pages)){
      const html=read(local(url)+(url.endsWith('/')?'index.html':''));
      assert.ok(html.includes('<html lang="'+lang+'">'));
      assert.equal(html.match(/<h1[ >]/g)?.length,1);
      assert.ok(html.includes('<div id="record-source">'));
      assert.ok(!html.includes('<template'));
      assert.ok(html.includes('rel="canonical" href="'+url+'"'));
      assert.ok(sitemap.includes('<loc>'+url+'</loc>'));
      const image=html.match(/property="og:image" content="(.*?)"/)[1];
      assert.ok(existsSync(new URL(local(image),root)),image);
      for(const [locale,other] of Object.entries(data.languages)){
        assert.ok(html.includes('hreflang="'+locale+'" href="'+other[key].url+'"'),url);
      }
    }
  });
  test(lang+' links address each work record and every skill is a native disclosure',()=>{
    const html=read(local(pages.work.url));
    const ids=pages.work.projects.map(p=>new URL(p.url).hash.slice(1));
    assert.equal(new Set(ids).size,9);
    for(const id of ids)assert.ok(id && html.includes('id="'+id+'"'));
    assert.equal(new Set(pages.skillset.tools).size,54);
    const skills=read(local(pages.skillset.url));
    assert.equal(skills.match(/<details [^>]+><summary>.+?<\/summary><p>.+?<\/p><\/details>/g)?.length,54);
  });
}
