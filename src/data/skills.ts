export interface Skill {
  name: string;
}

export interface SkillCategory {
  category: string;
  icon: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: 'Programming Languages',
    icon: '{ }',
    skills: [
      { name: 'PHP' }, { name: 'JavaScript' }, { name: 'TypeScript' }, { name: 'Java' }, { name: 'Python' },
      { name: 'Dart' }, { name: 'C / C++' }, { name: 'HTML5' }, { name: 'CSS3' }, { name: 'SQL' },
    ],
  },
  {
    category: 'Frameworks and Libraries',
    icon: '⬡',
    skills: [
      { name: 'React' }, { name: 'Laravel' }, { name: 'Flutter' }, { name: 'Node.js' }, { name: 'Tailwind CSS' },
      { name: 'Bootstrap' }, { name: 'Vite' }, { name: 'Filament PHP' }, { name: 'MySQL' }, { name: 'PostgreSQL' }, { name: 'REST API' },
    ],
  },
  {
    category: 'Tools & Platforms',
    icon: '⚙',
    skills: [
      { name: 'Git' }, { name: 'GitHub' }, { name: 'Postman' }, { name: 'Docker' }, { name: 'VS Code' },
      { name: 'Railway' }, { name: 'Figma' }, { name: 'Draw.io' }, { name: 'Blender' }, { name: 'Canva' },
    ],
  },
];
