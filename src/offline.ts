export type CachedResponse={ok:boolean;text:()=>Promise<string>};
export async function inspectOfflineAssets(match:(url:string)=>Promise<CachedResponse|undefined>,indexUrl:string,entryUrl:string,assets:string[]){
  if(!entryUrl)return false;
  const index=await match(indexUrl);
  if(!index?.ok)return false;
  const html=await index.text();
  if(!html.includes(new URL(entryUrl).pathname))return false;
  const responses=await Promise.all([...new Set([entryUrl,...assets])].map(match));
  return responses.every(r=>r?.ok===true);
}
