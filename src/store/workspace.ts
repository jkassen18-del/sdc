import {create} from 'zustand';
import {persist,createJSONStorage} from 'zustand/middleware';
import type {Edge,Node} from '@xyflow/react';
import type {CanvasDocument,NodeData,WorkspaceDocument} from '../graph/types';
import {createCollectiveDefinition,createCollectiveNode} from '../graph/collectives';
import {initialEdges,initialNodes} from '../data/demo';

const root:CanvasDocument={id:'root',name:'Monitoring system',nodes:initialNodes,edges:initialEdges,version:1};
const child:CanvasDocument={id:'incident-response',name:'Incident response',parentCanvasId:'root',portalNodeId:'portal',version:1,nodes:[
{id:'triage',type:'sdc',position:{x:80,y:140},data:{title:'Triage incident',subtitle:'Review and classify',category:'PROCESS',status:'ready',ports:[{id:'in',name:'Incident',direction:'input',kind:'event'},{id:'out',name:'Classified',direction:'output',kind:'event'}],properties:[{id:'team',label:'Assigned team',type:'string',value:'Infrastructure'}]}},
{id:'resolve',type:'sdc',position:{x:390,y:140},data:{title:'Resolve incident',subtitle:'Document resolution',category:'ACTION',status:'idle',ports:[{id:'in',name:'Classified incident',direction:'input',kind:'event'},{id:'out',name:'Resolution',direction:'output',kind:'event'}],properties:[]}}
],edges:[{id:'triage-resolve',source:'triage',target:'resolve',sourceHandle:'out',targetHandle:'in',type:'smoothstep'}]};
const initial:WorkspaceDocument={id:'sdc-workspace',name:'Operations workspace',canvases:{root,'incident-response':child},rootCanvasId:'root',version:1};

type State={
 document:WorkspaceDocument;activeCanvasId:string;selectedNodeId:string|null;showMap:boolean;
 setNodes:(nodes:Node<NodeData>[])=>void;setEdges:(edges:Edge[])=>void;
 selectNode:(id:string|null)=>void;openCanvas:(id:string)=>void;showWorkspaceMap:()=>void;
 addCanvas:(name:string)=>string;addNode:(type:'sdc'|'chart'|'portal')=>void;
 updateNode:(id:string,update:(node:Node<NodeData>)=>Node<NodeData>)=>void;
 updateProperty:(nodeId:string,propertyId:string,value:unknown)=>void;
 publishActiveCanvasAsCollective:(name:string)=>string;insertCollective:(collectiveId:string)=>void;setPortExposed:(nodeId:string,portId:string,exposed:boolean)=>void;
};

export const useWorkspace=create<State>()(persist((set,get)=>({
 document:{...initial,collectives:{}},activeCanvasId:'root',selectedNodeId:'portal',showMap:false,
 setNodes:nodes=>set(s=>{
  const c=s.document.canvases[s.activeCanvasId];
  return {document:{...s.document,canvases:{...s.document.canvases,[s.activeCanvasId]:{...c,nodes,version:c.version+1}}}};
 }),
 setEdges:edges=>set(s=>{
  const c=s.document.canvases[s.activeCanvasId];
  return {document:{...s.document,canvases:{...s.document.canvases,[s.activeCanvasId]:{...c,edges,version:c.version+1}}}};
 }),
 selectNode:id=>set({selectedNodeId:id}),
 openCanvas:id=>{if(get().document.canvases[id])set({activeCanvasId:id,selectedNodeId:null,showMap:false});},
 showWorkspaceMap:()=>set({showMap:true,selectedNodeId:null}),
 addCanvas:name=>{
  const id=crypto.randomUUID();
  set(s=>({document:{...s.document,canvases:{...s.document.canvases,[id]:{id,name,parentCanvasId:s.activeCanvasId,nodes:[],edges:[],version:1}}},activeCanvasId:id,showMap:false,selectedNodeId:null}));
  return id;
 },
 addNode:type=>{
  const s=get(),canvasId=s.activeCanvasId,c=s.document.canvases[canvasId],id=crypto.randomUUID(),childId=type==='portal'?crypto.randomUUID():undefined;
  const data:NodeData={title:type==='chart'?'New data view':type==='portal'?'New graph portal':'New operation',subtitle:'Configure in the inspector',category:type==='chart'?'DATA VIEW':type==='portal'?'GRAPH PORTAL':'ACTION',status:'idle',ports:[{id:'in',name:'Input',direction:'input',kind:'data'},{id:'out',name:'Output',direction:'output',kind:'data'}],properties:[],canvasId:childId};
  const node:Node<NodeData>={id,type,position:{x:260+c.nodes.length*35,y:180+c.nodes.length*25},data};
  set(s=>({document:{...s.document,canvases:{...s.document.canvases,[canvasId]:{...c,nodes:[...c.nodes,node],version:c.version+1},...(childId?{[childId]:{id:childId,name:'New canvas',parentCanvasId:canvasId,portalNodeId:id,nodes:[],edges:[],version:1}}:{})}}}));
 },
 updateNode:(id,update)=>set(s=>{
  const c=s.document.canvases[s.activeCanvasId];
  return {document:{...s.document,canvases:{...s.document.canvases,[s.activeCanvasId]:{...c,nodes:c.nodes.map(n=>n.id===id?update(n):n),version:c.version+1}}}};
 }),
 updateProperty:(nodeId,propertyId,value)=>get().updateNode(nodeId,n=>({...n,data:{...n.data,properties:n.data.properties.map(p=>p.id===propertyId?{...p,value}:p)}})),
 setPortExposed:(nodeId,portId,exposed)=>get().updateNode(nodeId,n=>({...n,data:{...n.data,ports:n.data.ports.map(p=>p.id===portId?{...p,exposed}:p)}})),
 publishActiveCanvasAsCollective:name=>{
  const state=get(),canvas=state.document.canvases[state.activeCanvasId];
  if(!canvas) throw new Error('Active canvas was not found.');
  const id=crypto.randomUUID(),definition=createCollectiveDefinition(canvas,name,id);
  set(current=>({document:{...current.document,collectives:{...(current.document.collectives??{}),[id]:definition}}}));
  return id;
 },
 insertCollective:collectiveId=>{
  const state=get(),definition=state.document.collectives?.[collectiveId];
  if(!definition) return;
  const canvasId=state.activeCanvasId,canvas=state.document.canvases[canvasId];
  const node=createCollectiveNode(definition,crypto.randomUUID(),{x:260+canvas.nodes.length*35,y:180+canvas.nodes.length*25});
  set(current=>({document:{...current.document,canvases:{...current.document.canvases,[canvasId]:{...canvas,nodes:[...canvas.nodes,node],version:canvas.version+1}}},selectedNodeId:node.id}));
 }
}),{name:'sdc-workspace-v1',storage:createJSONStorage(()=>localStorage),partialize:s=>({document:s.document}) as State}));
