export type Category = 'experience' | 'robotics' | 'infrastructure' | 'agents' | 'research' | 'achievement' | 'education' | 'products' | 'tooling'
export type ProjectStatus = 'Current' | 'Completed' | 'Built' | 'Research' | 'In development' | 'Prototype' | 'Hackathon' | 'Supporting evidence'
export type EvidenceKind = 'dossier' | 'polaroid' | 'terminal' | 'blueprint' | 'report' | 'clipping' | 'telemetry' | 'note'
export type RelationType = 'powers' | 'extends' | 'shares-method' | 'validates' | 'informs' | 'documents' | 'engineered-at' | 'contributed-to' | 'related-work'

export interface Position { x: number; y: number; width: number; height: number; rotation: number }
export interface Link { label: string; url: string; kind: 'repository' | 'demo' | 'profile' }
export interface Project {
  id: string; caseNo: string; title: string; shortTitle: string; category: Category; status: ProjectStatus; year: string
  kind: EvidenceKind; position: Position; featured?: boolean; summary: string; problem: string; engineered: string[]
  approach: string[]; challenges: string[]; results: string[]; technologies: string[]; links: Link[]; source: string
  projectRole?: string
  /** Optional short stage list drawn as a pipeline strip on the evidence card. */
  pipeline?: string[]
  recordType?: 'project' | 'experience' | 'assignment'; employer?: string; jobTitle?: string; employmentDates?: string
}
export interface Relationship { id: string; source: string; target: string; type: RelationType; label: string; note: string }
export interface Camera { x: number; y: number; scale: number }
