import { describe, it, expect } from 'vitest';
import routes from '../routes';

describe('routes', () => {
  it('exports a non-empty array of routes', () => {
    expect(routes.length).toBeGreaterThanOrEqual(1);
  });

  it('each route has path, title, and component', () => {
    routes.forEach((r) => {
      expect(r).toHaveProperty('path');
      expect(r).toHaveProperty('title');
      expect(r).toHaveProperty('component');
    });
  });

  it('includes home route', () => {
    const paths = routes.map((r) => r.path);
    expect(paths).toContain('/');
  });
});
