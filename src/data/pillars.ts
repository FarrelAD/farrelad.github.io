export interface Pillar {
  key: string;
  tech: string[];
}

export const pillars: Pillar[] = [
  {
    key: 'backend',
    tech: ['NestJS', 'Express.js', 'FastAPI', 'Laravel', 'MySQL', 'PostgreSQL', 'Redis', 'Docker']
  },
  {
    key: 'data',
    tech: ['Python', 'TimescaleDB', 'MQTT', 'Pandas', 'ETL Pipelines']
  },
  {
    key: 'ai',
    tech: ['PyTorch', 'ONNX', 'Transformers', 'Scikit-learn',]
  }
];
