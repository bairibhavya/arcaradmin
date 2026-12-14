import {URL,KEY} from './config.js';
export const db = URL && KEY ? (await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm')).createClient(URL,KEY) : null;
export async function load(){if(!db) return {data:await (await fetch('/seed.json')).json(),revision:0}; const {data,error}=await db.from('catalogue').select('data,revision').eq('id',1).single();if(error)throw error;return data;}
