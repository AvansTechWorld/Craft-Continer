export function mutation(x){return x;}
export function query(x){return x;}
export function action(x){return x;}
export const v = new Proxy({}, { get(){ return (x)=>x; } });