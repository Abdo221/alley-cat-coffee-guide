import type { Tone } from './drink';

export type NodeId = string;

/** An answer in the guide. It is also the tag a drink needs to belong to that answer. */
export type OptionId = string;

/** The guided questions: each answer narrows the drinks down by one tag. */
export interface Guide {
  firstNodeId: NodeId;
  nodes: GuideNode[];
}

/** One question and the answers the guest can choose from. */
export interface GuideNode {
  id: NodeId;
  layout?: 'list' | 'grid';
  options: GuideOption[];
}

export interface GuideOption {
  id: OptionId;
  icon: string;
  tone?: Tone;
  /** The next question. Without one, the answer ends in a list of drinks. */
  nextNodeId?: NodeId;
}
