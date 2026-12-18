import { expect,it } from 'vitest'
import {locales, published,registry,route,pages} from './routes'
import * as copy from './content'

it('resolves equivalent pages by key and excludes drafts',()=>{
 expect(locales.map(l=>l.code)).toEqual(['ca','es'])
 for(const locale of locales)for(const page of pages){
 expect(route(new URL(locale.routes[page],'https://example.test')).page).toBe(page)
 }
 expect(route(new URL('https://example.test/projects')).page).toBeUndefined()
 const en={...registry[2],status:'public',lead:'en',routes:{home:'/en/',diagnostic:'/en/assessment',thanks:'/en/thanks'}} as const
 expect(published([...locales,en])).toHaveLength(3)
 expect(()=>published([en,{...en,code:'es',lead:'es'}])).toThrow()
 expect(()=>published([{...en,routes:{...en.routes,thanks:''}}])).toThrow()
 expect(()=>published([{...en,code:'fr'}])).toThrow()
})

function check(actual:unknown,expected:unknown,path:string){
 if(typeof expected==='string'){
 expect(actual,path).toBeTypeOf('string')
 expect((actual as string).trim(),path).not.toBe('')
 return
 }
 const keys=Object.keys(expected as object)
 expect(Object.keys(actual as object).sort(),path).toEqual(keys.sort())
 for(const key of keys)check(Reflect.get(actual as object,key),Reflect.get(expected as object,key),path+'.'+key)
}
it('has complete copy for every public page, including all list entries',async()=>{
 for(const [name,get] of Object.entries(copy)){
 const reference=await get('es')
 for(const l of locales)check(await get(l.code),reference,l.code+'.'+name)
 }
})
