(function(root){'use strict';
function resetProfile(storage,prefix){
 const pending=JSON.parse(storage.getItem(prefix+'queue')||'{}');
 if(Object.keys(pending).length)throw Error('Todavía hay avances pendientes de enviar. Espera la confirmación del guardado.');
 const keys=['desktop','puntos','establo','tangram','pixelpaint'].flatMap(a=>['state:'+a,'credits:'+a]);
 const before=Object.fromEntries(keys.map(k=>[k,storage.getItem(prefix+k)]));
 const oldBackups=storage.getItem(prefix+'reset-backups');
 const backups=JSON.parse(oldBackups||'[]');
 storage.setItem(prefix+'reset-backups',JSON.stringify([...backups,{at:new Date().toISOString(),values:before}].slice(-3)));
 try{for(const k of keys){if(k.startsWith('credits:'))storage.setItem(prefix+k,'[]');else storage.removeItem(prefix+k)}}
 catch(e){for(const [k,value]of Object.entries(before)){if(value===null)storage.removeItem(prefix+k);else storage.setItem(prefix+k,value)}if(oldBackups===null)storage.removeItem(prefix+'reset-backups');else storage.setItem(prefix+'reset-backups',oldBackups);throw e}
 return before;
}
if(typeof module==='object'&&module.exports)module.exports={resetProfile};else root.OS1ResetState={resetProfile};
})(typeof window!=='undefined'?window:globalThis);
