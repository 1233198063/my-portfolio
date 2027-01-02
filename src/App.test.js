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
    screen.getByRole('heading', { level: 1, name: /i.m olivia/i })
  ).toBeInTheDocument();
  expect(screen.getByRole('navigation', { name: /primary/i })).toBeInTheDocument();
  expect(screen.getByRole('main')).toBeInTheDocument();
});

test('a sticker comes out of the bag with its note and preview, and goes back', () => {
  renderAt();
  const bag = screen.getByRole('list', { name: /things i.m good at/i });
  const room = within(bag).getByRole('button', { name: '3D & Creative Engineering' });
  expect(room).toHaveAttribute('aria-pressed', 'false');
  expect(screen.getByText(/drag one out or tap/i)).toBeInTheDocument();

  fireEvent.click(room);
  expect(room).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByText(/browser-based room planner/i)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /explore room atelier/i })).toHaveAttribute(
    'href',
    'https://1233198063.github.io/room-atelier/'
  );
  const note = document.getElementById('bag-note');
  expect(within(note).getByRole('img', { name: /room atelier editor/i })).toBeInTheDocument();

  // Picking another sticker switches; clicking it again puts it back
  const ai = within(bag).getByRole('button', { name: 'AI Product Engineering' });
  fireEvent.click(ai);
  expect(room).toHaveAttribute('aria-pressed', 'false');
  expect(ai).toHaveAttribute('aria-pressed', 'true');
  fireEvent.click(ai);
  expect(ai).toHaveAttribute('aria-pressed', 'false');

  // Escape and Reset both put it back
  fireEvent.click(room);
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(room).toHaveAttribute('aria-pressed', 'false');
  fireEvent.click(room);
  fireEvent.click(screen.getByRole('button', { name: /reset/i }));
  expect(room).toHaveAttribute('aria-pressed', 'false');
});

test('the bag zip slides with the keyboard, and reopens when a sticker is taken out', () => {
  renderAt();
  const zip = screen.getByRole('slider', { name: /bag zip/i });
  expect(Number(zip.getAttribute('aria-valuenow'))).toBeGreaterThan(40);

  fireEvent.keyDown(zip, { key: 'Home' });
  expect(zip).toHaveAttribute('aria-valuenow', '0');
  expect(zip).toHaveAttribute('aria-valuetext', 'Closed');
  fireEvent.keyDown(zip, { key: 'End' });
  expect(zip).toHaveAttribute('aria-valuenow', '100');

  fireEvent.keyDown(zip, { key: 'Home' });
  const bag = screen.getByRole('list', { name: /things i.m good at/i });
  fireEvent.click(within(bag).getByRole('button', { name: 'Design Engineering' }));
  expect(Number(zip.getAttribute('aria-valuenow'))).toBeGreaterThan(40);

  fireEvent.keyDown(zip, { key: 'Home' });
  fireEvent.click(screen.getByRole('button', { name: /reset/i }));
  expect(Number(zip.getAttribute('aria-valuenow'))).toBeGreaterThan(40);
});

test('the hero links the resume and the work', () => {
  renderAt();
  expect(screen.getByRole('link', { name: /view my work/i })).toHaveAttribute('href', '#work');
  expect(screen.getByRole('link', { name: /resume/i })).toHaveAttribute('href', '/resume.pdf');
});

test('lists the four case studies in order, each linking to its page', () => {
  renderAt();
  const work = screen.getByRole('region', { name: /selected work/i });
  const links = within(work)
    .getAllByRole('heading', { level: 3 })
    .map((h) => within(h).getByRole('link'));
  expect(links.map((a) => a.textContent)).toEqual([
    'AI-Powered CRM',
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
  expect(screen.getByRole('heading', { level: 1, name: 'AI-Powered CRM' })).toBeInTheDocument();
  // A real screenshot is the cover; the live demo moves into the case study
  expect(screen.getAllByRole('img', { name: /support overview dashboard/i }).length).toBeGreaterThan(0);
  expect(screen.getByRole('button', { name: /approve/i })).toBeInTheDocument();
  // The design principle sits in the project that shows it
  const principle = screen.getByRole('complementary', { name: /principle: clarity first/i });
  expect(within(principle).getByRole('link', { name: /try it/i })).toHaveAttribute('href', '#demo');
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
  const studio = screen.getByRole('region', { name: /made by hand/i });
  const names = within(studio).getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
  // Photographed practices come first as plates; the rest are previewed with what is coming
  expect(names).toEqual(['绘画 Painting', '书法 Calligraphy', '手账 Journaling', '摄影 Photography']);
  expect(within(studio).getByAltText(/天下大美/)).toBeInTheDocument();
  expect(within(studio).getByText(/a spread from my journal/i)).toBeInTheDocument();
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

test('an unknown case study says so, and leads back to the work', () => {
  renderAt('#/work/not-a-project');
  expect(screen.getByRole('heading', { level: 1, name: /this sticker fell off/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /back to the work/i })).toHaveAttribute('href', '#work');
});
