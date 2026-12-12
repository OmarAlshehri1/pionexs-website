export type MaterialDirection = 'champagne' | 'satin' | 'ceramic';
export type LightingDirection = 'gallery' | 'soft' | 'raking' | 'studio' | 'silk';
export type SceneReview = {
  idle?: 'suspended' | 'drift';
  silhouette?: boolean;
  material?: MaterialDirection;
  lighting?: LightingDirection;
  front?: boolean;
  orthographic?: boolean;
  bevel?: number;
  depth?: number;
};

export const sculpturePalette = {
  forest: '#224d3d',
  sand: '#e3c7a7',
  paper: '#fff9f7',
};

export const materialDirections = {
  champagne: { metalness: 0.88, roughness: 0.34, bumpScale: 0.0014, environment: 1.15 },
  satin: { metalness: 0.66, roughness: 0.5, bumpScale: 0.0008, environment: 0.95 },
  ceramic: { metalness: 0.08, roughness: 0.67, bumpScale: 0.003, environment: 0.7 },
} as const;
