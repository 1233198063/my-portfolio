import { render, screen, within, fireEvent, act } from '@testing-library/react';
import App from './App';

// Case studies are hash routes; set the hash before rendering to open one.
const renderAt = (hash = '') => {
  window.location.hash = hash;
  return render(<App />);
};

afterEach(() => {
  window.location.hash = '';
});

test('renders the hero heading and primary landmarks', () => {
  renderAt();
  expect(
    screen.getByRole('heading', { level: 1, name: /complicated work/i })
  ).toBeInTheDocument();
  expect(screen.getByRole('navigation', { name: /primary/i })).toBeInTheDocument();
  expect(screen.getByRole('main')).toBeInTheDocument();
});

test('lists the four case studies in order, each linking to its page', () => {
  renderAt();
  const work = screen.getByRole('region', { name: /designed and built/i });
  const links = within(work)
    .getAllByRole('heading', { level: 3 })
    .map((h) => within(h).getByRole('link'));
  expect(links.map((a) => a.textContent)).toEqual([
    'Context-Aware AI CRM',
    'Interactive Career Path Map',
    'Retail Visual Analysis Platform',
    'Room Atelier',
  ]);
  expect(links[0]).toHaveAttribute('href', '#/work/ai-crm');
});

test('home page product visuals are stills, hidden from assistive tech', () => {
  renderAt();
  expect(screen.queryByRole('button', { name: /^chair/i })).not.toBeInTheDocument();
  expect(screen.queryByRole('button', { name: /run batch/i })).not.toBeInTheDocument();
});

test('a case study is told as problem, design, engineering, impact', () => {
  renderAt('#/work/ai-crm');
  expect(screen.getByRole('heading', { level: 1, name: 'Context-Aware AI CRM' })).toBeInTheDocument();
  const chapters = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
  expect(chapters.slice(0, 4)).toEqual(['Problem', 'Design', 'Engineering', 'Impact']);
  expect(screen.getByRole('link', { name: /next case study/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /interactive walkthrough/i })).toHaveAttribute(
    'href',
    'https://1233198063.github.io/my-portfolio/crm-walkthrough/'
  );
});

test('the architecture diagram steps through the request path', () => {
  renderAt('#/work/ai-crm');
  const steps = screen.getByRole('list', { name: /architecture steps/i });
  const guard = within(steps).getByRole('button', { name: /ast allowlist/i });
  fireEvent.click(guard);
  expect(guard).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByText(/step 4 of 6/i)).toBeInTheDocument();
  fireEvent.keyDown(guard, { key: 'ArrowRight' });
  expect(within(steps).getByRole('button', { name: /read-only execution/i })).toHaveAttribute('aria-pressed', 'true');
});

test('room planner demo checks the layout as pieces move and switches to preview', () => {
  renderAt('#/work/room-atelier');
  const chair = screen.getByRole('button', { name: /^chair, 46 by 46 cm/i });
  const demo = chair.closest('.demo');

  // Down to the front wall, then left into the door's swing.
  for (let i = 0; i < 9; i += 1) fireEvent.keyDown(chair, { key: 'ArrowDown' });
  for (let i = 0; i < 21; i += 1) fireEvent.keyDown(chair, { key: 'ArrowLeft' });
  expect(within(demo).getByRole('status')).toHaveTextContent('Chair blocks the door swing by 30 cm');

  fireEvent.click(within(demo).getByRole('button', { name: /reset/i }));
  expect(within(demo).getByRole('status')).toHaveTextContent(/no issues/i);

  fireEvent.click(within(demo).getByRole('button', { name: 'Preview' }));
  expect(within(demo).getByText('Bedroom Study')).toBeInTheDocument();
  expect(within(demo).queryByRole('button', { name: /^chair/i })).not.toBeInTheDocument();
});

test('image analysis demo runs a batch, is searchable and can export', () => {
  jest.useFakeTimers();
  renderAt('#/work/image-analysis');
  const demo = screen.getByRole('list', { name: /image batch/i }).closest('.demo');

  fireEvent.click(within(demo).getByRole('button', { name: /run batch/i }));
  // Each image schedules the next timer from an effect, so advance one step per act().
  for (let i = 0; i < 4; i += 1) {
    act(() => { jest.advanceTimersByTime(800); });
  }
  expect(within(demo).getByRole('status')).toHaveTextContent(/batch complete/i);

  fireEvent.change(within(demo).getByRole('searchbox'), { target: { value: 'luna' } });
  expect(within(demo).getAllByRole('listitem')).toHaveLength(1);

  fireEvent.click(within(demo).getByRole('button', { name: /export report/i }));
  expect(within(demo).getByRole('status')).toHaveTextContent(/report\.csv ready/i);
  jest.useRealTimers();
});

test('projects without a public link show no placeholder link', () => {
  renderAt('#/work/career-map');
  expect(screen.queryByText(/case study in progress/i)).not.toBeInTheDocument();
  const study = screen.getByRole('article', { name: /career path map/i });
  expect(within(study).queryByRole('link', { name: /↗/ })).not.toBeInTheDocument();
});

test('room atelier links the live editor and its code', () => {
  renderAt('#/work/room-atelier');
  expect(screen.getByRole('link', { name: /open the live editor/i })).toHaveAttribute(
    'href',
    'https://1233198063.github.io/room-atelier/'
  );
  expect(screen.getByRole('link', { name: /view code on github/i })).toHaveAttribute(
    'href',
    'https://github.com/1233198063/room-atelier'
  );
});

test('the studio shows all four practices', () => {
  renderAt();
  const studio = screen.getByRole('region', { name: /off the screen/i });
  const names = within(studio).getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
  expect(names).toEqual(['手账 Journaling', '绘画 Painting', '摄影 Photography', '书法 Calligraphy']);
});

test('older projects are listed in the archive, not the showcase', () => {
  renderAt();
  const archive = screen.getByRole('region', { name: /earlier experiments/i });
  expect(within(archive).getByText(/Weather API Platform/i)).toBeInTheDocument();
});

test('lists all three roles from the resume, newest first', () => {
  renderAt();
  const experience = screen.getByRole('region', { name: /where i.ve worked/i });
  const companies = within(experience)
    .getAllByRole('heading', { level: 3 })
    .map((h) => h.textContent);
  expect(companies).toEqual([
    'Blackwave Services',
    'Talentix Solutions Inc.',
    'SiriusMindShare',
  ]);
});

test('shows education and links the publication by DOI', () => {
  renderAt();
  expect(screen.getByText('Northeastern University')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /10\.1007\/978-981-92-1546-1_29/ })).toHaveAttribute(
    'href',
    'https://doi.org/10.1007/978-981-92-1546-1_29'
  );
});
