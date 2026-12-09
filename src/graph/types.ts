import {z} from 'zod';
export const PortKind=z.enum(['event','data','command','control','graph']);
export const PortSchema=z.object({id:z.string(),name:z.string(),direction:z.enum(['input','output']),kind:PortKind,schema:z.record(z.string(),z.unknown()).optional(),multiple:z.boolean().optional(),exposed:z.boolean().optional()});
export const PropertySchema=z.object({id:z.string(),label:z.string(),type:z.enum(['string','number','boolean','json','secret','select']),value:z.unknown().optional(),required:z.boolean().optional(),description:z.string().optional()});
export const NodeDataSchema=z.object({title:z.string(),subtitle:z.string().optional(),category:z.string(),status:z.enum(['idle','ready','running','warning','error']).optional(),ports:z.array(PortSchema).default([]),properties:z.array(PropertySchema).default([]),canvasId:z.string().optional(),viewType:z.string().optional(),collectiveRef:z.object({id:z.string(),version:z.number().int().positive()}).optional()});
export type NodeData=z.infer<typeof NodeDataSchema>;
export interface CanvasDocument{id:string;name:string;parentCanvasId?:string;portalNodeId?:string;nodes:import('@xyflow/react').Node<NodeData>[];edges:import('@xyflow/react').Edge[];version:number;viewport?:{x:number;y:number;zoom:number};}
export interface CollectivePortBinding{port:z.infer<typeof PortSchema>;nodeId:string;nodePortId:string;}
export interface CollectiveDefinition{id:string;name:string;version:number;sourceCanvasId:string;sourceCanvasVersion:number;graph:CanvasDocument;inputs:CollectivePortBinding[];outputs:CollectivePortBinding[];createdAt:string;}
export interface WorkspaceDocument{id:string;name:string;canvases:Record<string,CanvasDocument>;rootCanvasId:string;version:number;collectives?:Record<string,CollectiveDefinition>;}