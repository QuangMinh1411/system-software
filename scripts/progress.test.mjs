import {test} from 'node:test';
import assert from 'node:assert/strict';
import {sanitizeProgress, effective, summarize, getProgress, storeProgress, STORAGE_KEY} from '../src/lib/progress.mjs';
const sample = {id:'D001',status:'Chưa học',actualHours:null,notes:'',planHours:2};
test('baseline and local override',()=>{
  assert.equal(effective(sample,{}).status,'Chưa học');
  const change={D001:{status:'Hoàn thành',actualHours:3}};
  assert.equal(summarize([sample],change).done,1);assert.equal(summarize([sample],change).actual,3);
});
test('sanitize rejects invalid values, accepts blank actual hours',()=>{
  assert.deepEqual(sanitizeProgress({D001:{status:'Hoàn thành',actualHours:null,notes:'test'},D002:{status:'bad',actualHours:-5},bad:{status:'Đang học'}}),
  {D001:{status:'Hoàn thành',actualHours:null,notes:'test'}});
  assert.throws(()=>sanitizeProgress([]));
});
test('persist, reset and failure behavior',()=>{
 const memory = new Map();
 const mock={getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)};
 assert(storeProgress({D001:{status:'Đang học',actualHours:1}},mock));
 assert.equal(getProgress(mock).D001.status,'Đang học');
 assert(storeProgress({},mock));assert.deepEqual(getProgress(mock),{});
 assert.equal(storeProgress({}, {setItem(){throw new Error('blocked')}}),false);
});
