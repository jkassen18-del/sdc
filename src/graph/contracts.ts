import {z} from 'zod';
import type {Edge,Node} from '@xyflow/react';
import {PortSchema,type NodeData} from './types';

/** Describes a capability independently of the product or runtime providing it. */
export const CapabilityManifestSchema=z.object({
  id:z.string().min(1), version:z.string().min(1), title:z.string().min(1), description:z.string().optional(),
  category:z.enum(['trigger','action','condition','transform','agent','database','protocol','utility']),
  runtime:z.enum(['native','http','mcp','cli','database','webhook','worker']),
  inputs:z.array(PortSchema).default([]), outputs:z.array(PortSchema).default([]),
  configSchema:z.record(z.string(),z.unknown()).default({}), capabilities:z.array(z.string()).default([]),
  executionTarget:z.enum(['central','worker','either']).default('either'),
});
export type CapabilityManifest=z.infer<typeof CapabilityManifestSchema>;

export const CollectiveInterfaceSchema=z.object({inputs:z.array(PortSchema).default([]),outputs:z.array(PortSchema).default([])});
export type CollectiveInterface=z.infer<typeof CollectiveInterfaceSchema>;
export const CollectiveManifestSchema=z.object({
  id:z.string().min(1), version:z.string().min(1), title:z.string().min(1), graphId:z.string().min(1),
  graphVersion:z.number().int().positive(), interface:CollectiveInterfaceSchema,
  executionTarget:z.enum(['central','worker','either']).default('either'),
  retryPolicy:z.object({maxAttempts:z.number().int().min(1).max(20).default(3),backoffMs:z.number().int().min(0).default(1000)}).default({}),
});
export type CollectiveManifest=z.infer<typeof CollectiveManifestSchema>;

export const ExecutionTargetSchema=z.discriminatedUnion('mode',[
  z.object({mode:z.literal('central')}),
  z.object({mode:z.literal('worker'),workerPool:z.string().min(1)}),
  z.object({mode:z.literal('auto'),preferredPool:z.string().optional()}),
]);
export type ExecutionTarget=z.infer<typeof ExecutionTargetSchema>;

export type GraphIssueCode='duplicate-node'|'duplicate-edge'|'missing-node'|'missing-port'|'wrong-direction'|'incompatible-kind'|'incompatible-schema';
export interface GraphValidationIssue {code:GraphIssueCode;message:string;edgeId?:string;nodeId?:string;}

/** The generic data kind is an explicit adapter boundary; schema checks are conservative. */
export function arePortsCompatible(source:z.infer<typeof PortSchema>,target:z.infer<typeof PortSchema>):boolean {
  if(source.direction!=='output'||target.direction!=='input') return false;
  if(source.kind!==target.kind&&source.kind!=='data'&&target.kind!=='data') return false;
  const sourceType=source.schema?.type, targetType=target.schema?.type;
  if(sourceType&&targetType){
    const sourceTypes=Array.isArray(sourceType)?sourceType:[sourceType];
    const targetTypes=Array.isArray(targetType)?targetType:[targetType];
    if(!sourceTypes.every(type=>targetTypes.includes(type))) return false;
  }
  return true;
}

/** Validate graph references and typed endpoints before publishing or execution. */
export function validateGraph(nodes:Node<NodeData>[],edges:Edge[]):GraphValidationIssue[] {
  const issues:GraphValidationIssue[]=[]; const nodeById=new Map<string,Node<NodeData>>();
  for(const node of nodes){
    if(nodeById.has(node.id)) issues.push({code:'duplicate-node',nodeId:node.id,message:'Duplicate node id: '+node.id});
    else nodeById.set(node.id,node);
  }
  const edgeIds=new Set<string>();
  for(const edge of edges){
    if(edgeIds.has(edge.id)){issues.push({code:'duplicate-edge',edgeId:edge.id,message:'Duplicate edge id: '+edge.id});continue;}
    edgeIds.add(edge.id); const source=nodeById.get(edge.source),target=nodeById.get(edge.target);
    if(!source||!target){issues.push({code:'missing-node',edgeId:edge.id,message:'Edge '+edge.id+' references a missing node.'});continue;}
    const output=source.data.ports.find(port=>port.id===edge.sourceHandle);
    const input=target.data.ports.find(port=>port.id===edge.targetHandle);
    if(!output||!input){issues.push({code:'missing-port',edgeId:edge.id,message:'Edge '+edge.id+' references a missing port.'});continue;}
    if(output.direction!=='output'||input.direction!=='input'){issues.push({code:'wrong-direction',edgeId:edge.id,message:'Edge '+edge.id+' must connect output to input.'});continue;}
    if(output.kind!==input.kind&&output.kind!=='data'&&input.kind!=='data'){issues.push({code:'incompatible-kind',edgeId:edge.id,message:'Edge '+edge.id+' connects incompatible kinds.'});continue;}
    if(!arePortsCompatible(output,input)) issues.push({code:'incompatible-schema',edgeId:edge.id,message:'Edge '+edge.id+' has incompatible payload schemas.'});
  }
  return issues;
}