import { describe, expect, it } from 'vitest';
import { PROJECTS, PROJECTS_BY_CATEGORY } from '../data/portfolio';

describe('Portfolio projects', () => {
  it('includes PropMail AI in the main project catalog', () => {
    const propMailProject = PROJECTS.find(project =>
      project.title.toLowerCase().includes('propmail')
    );

    expect(propMailProject).toBeDefined();
    expect(propMailProject?.category).toBe('fullstack');
    expect(propMailProject?.technologies).toEqual(
      expect.arrayContaining(['Next.js', 'Firebase', 'Tailwind CSS'])
    );
  });

  it('includes AI Content Repurposer in the main project catalog', () => {
    const contentRepurposerProject = PROJECTS.find(project =>
      project.title.toLowerCase().includes('content repurposer')
    );

    expect(contentRepurposerProject).toBeDefined();
    expect(contentRepurposerProject?.category).toBe('fullstack');
    expect(contentRepurposerProject?.technologies).toEqual(
      expect.arrayContaining(['Next.js', 'Firebase', 'Tailwind CSS'])
    );
  });

  it('includes ZilaCart in the full-stack project catalog', () => {
    const zilaCartProject = PROJECTS.find(project =>
      project.title.toLowerCase().includes('zilacart')
    );

    expect(zilaCartProject).toBeDefined();
    expect(zilaCartProject?.category).toBe('fullstack');
    expect(zilaCartProject?.technologies).toEqual(
      expect.arrayContaining(['Next.js', 'Firebase', 'Genkit AI'])
    );
    expect(zilaCartProject?.githubLink).toBe('https://github.com/GeoAziz/mart');
    expect(zilaCartProject?.image).toBe('/zilacart-cover.jpg');
    expect(PROJECTS_BY_CATEGORY.fullstack).toContain(zilaCartProject);
  });
});
