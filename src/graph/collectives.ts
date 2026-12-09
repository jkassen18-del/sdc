import type {Node} from '@xyflow/react';
import type {CanvasDocument,CollectiveDefinition,CollectivePortBinding,NodeData} from './types';
export interface CollectiveValidationIssue{code:'empty-interface'|'duplicate-public-port'|'invalid-binding';message:string;nodeId?:string;portId?:string;}

/** Build an immutable, versioned collective snapshot from a canvas and its exposed ports. */
export function createCollectiveDefinition(canvas:CanvasDocument,name:string,id:string,createdAt=new Date().toISOString()):CollectiveDefinition {
 const inputs:CollectivePortBinding[]=[]; const outputs:CollectivePortBinding[]=[];
 for(const node of canvas.nodes) for(const port of node.data.ports){
  if(!port.exposed) continue;
  const binding:CollectivePortBinding={port:{...port,id:node.id+'.'+port.id,exposed:false},nodeId:node.id,nodePortId:port.id};
  if(port.direction==='input') inputs.push(binding); else outputs.push(binding);
 }
 if(inputs.length+outputs.length===0) throw new Error('Expose at least one input or output port before publishing this canvas as a collective.');
 const definition:CollectiveDefinition={id,name:name.trim(),version:1,sourceCanvasId:canvas.id,sourceCanvasVersion:canvas.version,graph:structuredClone(canvas),inputs,outputs,createdAt};
 const issues=validateCollectiveDefinition(definition);
 if(issues.length) throw new Error(issues.map(issue=>issue.message).join(' '));
 return definition;
}

export function validateCollectiveDefinition(definition:CollectiveDefinition):CollectiveValidationIssue[] {
 const issues:CollectiveValidationIssue[]=[]; const ids=new Set<string>();
 for(const binding of [...definition.inputs,...definition.outputs]){
  if(ids.has(binding.port.id)) issues.push({code:'duplicate-public-port',message:'Duplicate collective port ID: '+binding.port.id,nodeId:binding.nodeId,portId:binding.port.id});
  ids.add(binding.port.id);
  const node=definition.graph.nodes.find(item=>item.id===binding.nodeId);
  const nodePort=node?.data.ports.find(item=>item.id===binding.nodePortId);
  if(!nodePort||nodePort.direction!==binding.port.direction||nodePort.kind!==binding.port.kind) issues.push({code:'invalid-binding',message:'Collective port '+binding.port.name+' does not map to a compatible internal port.',nodeId:binding.nodeId,portId:binding.nodePortId});
 }
 return issues;
}

/** Materialise a reusable collective as one opaque node in a parent graph. */
export function createCollectiveNode(definition:CollectiveDefinition,id:string,position:{x:number;y:number}):Node<NodeData> {
 const ports=[...definition.inputs,...definition.outputs].map(binding=>({...binding.port,exposed:false}));
 return {id,type:'sdc',position,data:{title:definition.name,subtitle:'Collective · v'+definition.version,category:'COLLECTIVE',status:'ready',ports,properties:[],collectiveRef:{id:definition.id,version:definition.version}}};
}