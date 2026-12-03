export const openApiSpec = {
  openapi: '3.0.1',
  info: {
    title: '🎿 SKI STATION MANAGEMENT 🚡',
    description: 'Case Study - SKI STATION',
    version: '0.0.3-RELEASE',
    contact: {
      name: 'TEAM ASI II',
      email: 'ons.bensalah@esprit.tn',
      url: 'https://www.linkedin.com/in/ons-ben-salah-24b73494/',
    },
  },
  servers: [{ url: '/stationSki', description: 'Context path /stationSki' }, { url: '/' }],
  tags: [
    { name: '📚 Course Management' },
    { name: '👩‍🏫 Instructor Management' },
    { name: '🎿 Piste Management' },
    { name: '🗓️ Registration Management' },
    { name: '🏂 Skier Management' },
    { name: '👥 Subscription Management' },
  ],
  paths: {
    '/course/all': { get: { tags: ['📚 Course Management'], summary: 'Retrieve all Courses' } },
    '/course/get/{id-course}': { get: { tags: ['📚 Course Management'], summary: 'Retrieve Course by Id' } },
    '/course/add': {
      post: {
        tags: ['📚 Course Management'],
        summary: 'Add Course',
        sampleBody: { level: 2, typeCourse: 'INDIVIDUAL', support: 'SKI', price: 120.5, timeSlot: 10 },
      },
    },
    '/course/update': {
      put: {
        tags: ['📚 Course Management'],
        summary: 'Update Course',
        sampleBody: { numCourse: 1, level: 2, typeCourse: 'COLLECTIVE_CHILDREN', support: 'SKI', price: 95, timeSlot: 9 },
      },
    },
    '/instructor/all': { get: { tags: ['👩‍🏫 Instructor Management'], summary: 'Retrieve all Instructors' } },
    '/instructor/get/{id-instructor}': { get: { tags: ['👩‍🏫 Instructor Management'], summary: 'Retrieve Instructor by Id' } },
    '/instructor/add': {
      post: {
        tags: ['👩‍🏫 Instructor Management'],
        summary: 'Add Instructor',
        sampleBody: { firstName: 'Marc', lastName: 'Morel', dateOfHire: '2024-12-01', courses: [] },
      },
    },
    '/instructor/addAndAssignToCourse/{numCourse}': {
      put: {
        tags: ['👩‍🏫 Instructor Management'],
        summary: 'Add Instructor and Assign To Course',
        sampleBody: { firstName: 'Sophie', lastName: 'Laurent', dateOfHire: '2025-01-15' },
      },
    },
    '/instructor/update': {
      put: {
        tags: ['👩‍🏫 Instructor Management'],
        summary: 'Update Instructor',
        sampleBody: { numInstructor: 1, firstName: 'Lucas', lastName: 'Martin', dateOfHire: '2020-11-15' },
      },
    },
    '/piste/all': { get: { tags: ['🎿 Piste Management'], summary: 'Retrieve all Pistes' } },
    '/piste/get/{id-piste}': { get: { tags: ['🎿 Piste Management'], summary: 'Retrieve Piste by Id' } },
    '/piste/add': {
      post: {
        tags: ['🎿 Piste Management'],
        summary: 'Add Piste',
        sampleBody: { namePiste: 'Combe Bleue', color: 'BLUE', length: 1950, slope: 22 },
      },
    },
    '/piste/delete/{id-piste}': { delete: { tags: ['🎿 Piste Management'], summary: 'Delete Piste by Id' } },
    '/registration/addAndAssignToSkier/{numSkieur}': {
      put: {
        tags: ['🗓️ Registration Management'],
        summary: 'Add Registration and Assign to Skier',
        sampleBody: { numWeek: 8 },
      },
    },
    '/registration/assignToCourse/{numRegis}/{numCourse}': {
      put: { tags: ['🗓️ Registration Management'], summary: 'Assign Registration to Course' },
    },
    '/registration/addAndAssignToSkierAndCourse/{numSkieur}/{numCourse}': {
      put: {
        tags: ['🗓️ Registration Management'],
        summary: 'Add Registration and Assign to Skier and Course',
        sampleBody: { numWeek: 6 },
      },
    },
    '/registration/numWeeks/{numInstructor}/{support}': {
      get: {
        tags: ['🗓️ Registration Management'],
        summary: 'Numbers of the weeks when an instructor has given lessons in a given support',
      },
    },
    '/skier/all': { get: { tags: ['🏂 Skier Management'], summary: 'Retrieve all Skiers' } },
    '/skier/get/{id-skier}': { get: { tags: ['🏂 Skier Management'], summary: 'Retrieve Skier by Id' } },
    '/skier/add': {
      post: {
        tags: ['🏂 Skier Management'],
        summary: 'Add Skier',
        sampleBody: {
          firstName: 'Emma',
          lastName: 'Petit',
          dateOfBirth: '2001-03-20',
          city: 'Grenoble',
          subscription: { startDate: '2026-12-01', price: 380, typeSub: 'SEMESTRIEL' },
        },
      },
    },
    '/skier/addAndAssign/{numCourse}': {
      post: {
        tags: ['🏂 Skier Management'],
        summary: 'Add Skier And Assign To Course',
        sampleBody: {
          firstName: 'Noah',
          lastName: 'Roux',
          dateOfBirth: '2015-06-10',
          city: 'Lyon',
          registrations: [{ numWeek: 7 }],
        },
      },
    },
    '/skier/assignToSub/{numSkier}/{numSub}': {
      put: { tags: ['🏂 Skier Management'], summary: 'Assign Skier To Subscription' },
    },
    '/skier/assignToPiste/{numSkier}/{numPiste}': {
      put: { tags: ['🏂 Skier Management'], summary: 'Assign Skier To Piste' },
    },
    '/skier/getSkiersBySubscription': {
      get: {
        tags: ['🏂 Skier Management'],
        summary: 'Retrieve Skiers By Subscription Type',
        queryExample: '?typeSubscription=ANNUAL',
      },
    },
    '/skier/delete/{id-skier}': { delete: { tags: ['🏂 Skier Management'], summary: 'Delete Skier by Id' } },
    '/subscription/add': {
      post: {
        tags: ['👥 Subscription Management'],
        summary: 'Add Subscription',
        sampleBody: { startDate: '2026-12-01', price: 150, typeSub: 'MONTHLY' },
      },
    },
    '/subscription/get/{id-subscription}': {
      get: { tags: ['👥 Subscription Management'], summary: 'Retrieve Subscription by Id' },
    },
    '/subscription/all/{typeSub}': {
      get: { tags: ['👥 Subscription Management'], summary: 'Retrieve Subscriptions by Type' },
    },
    '/subscription/all/{date1}/{date2}': {
      get: { tags: ['👥 Subscription Management'], summary: 'Retrieve Subscriptions created between two dates' },
    },
    '/subscription/update': {
      put: {
        tags: ['👥 Subscription Management'],
        summary: 'Update Subscription',
        sampleBody: { numSub: 1, startDate: '2026-01-01', price: 790, typeSub: 'ANNUAL' },
      },
    },
  },
};

export function renderSwaggerHtml(): string {
  const specJson = JSON.stringify(openApiSpec);
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>StationSKI — OpenAPI Explorer</title>
  <style>
    :root { --bg:#fafafa; --card:#fff; --border:#d9d9d9; --text:#3b4151; --muted:#6b7280; --get:#61affe; --post:#49cc90; --put:#fca130; --delete:#f93e3e; }
    * { box-sizing: border-box; }
    body { margin:0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background:var(--bg); color:var(--text); }
    header { background:#1b1b1b; color:#fff; padding:18px 28px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; }
    header h1 { margin:0; font-size:20px; font-weight:600; }
    header .meta { font-size:13px; color:#cbd5e1; }
    header a { color:#93c5fd; text-decoration:none; }
    main { max-width:1100px; margin:24px auto; padding:0 20px 60px; }
    .tag { margin-top:26px; }
    .tag h2 { font-size:17px; border-bottom:1px solid var(--border); padding-bottom:8px; margin-bottom:12px; }
    .op { background:var(--card); border:1px solid var(--border); border-radius:6px; margin-bottom:10px; overflow:hidden; }
    .op-head { display:flex; align-items:center; gap:12px; padding:10px 14px; cursor:pointer; }
    .op-head:hover { background:#f8fafc; }
    .method { font-size:12px; font-weight:700; color:#fff; padding:4px 10px; border-radius:4px; min-width:72px; text-align:center; text-transform:uppercase; }
    .GET { background:var(--get); } .POST { background:var(--post); } .PUT { background:var(--put); } .DELETE { background:var(--delete); }
    .path { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size:13px; font-weight:600; }
    .summary { font-size:13px; color:var(--muted); margin-left:auto; }
    .op-body { display:none; border-top:1px solid var(--border); padding:14px; background:#f8fafc; }
    .op.open .op-body { display:block; }
    label { display:block; font-size:12px; font-weight:600; margin-bottom:4px; color:#334155; }
    input, textarea { width:100%; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size:13px; padding:8px; border:1px solid #cbd5e1; border-radius:4px; margin-bottom:10px; background:#fff; }
    textarea { min-height:110px; resize:vertical; }
    button { background:#4990e2; color:#fff; border:none; border-radius:4px; padding:8px 16px; font-weight:600; cursor:pointer; font-size:13px; }
    button:hover { background:#357abd; }
    pre { background:#1e293b; color:#e2e8f0; padding:12px; border-radius:4px; overflow:auto; font-size:12px; max-height:320px; margin-top:10px; }
  </style>
</head>
<body>
  <header>
    <div>
      <h1>🎿 SKI STATION MANAGEMENT 🚡</h1>
      <div class="meta">Case Study - SKI STATION · Context path: <code>/stationSki</code> · <a href="/v3/api-docs" target="_blank">/v3/api-docs</a></div>
    </div>
    <div class="meta">v0.0.3-RELEASE</div>
  </header>
  <main id="app"></main>
  <script>
    const spec = ${specJson};
    const app = document.getElementById('app');
    const grouped = {};
    for (const [path, methods] of Object.entries(spec.paths)) {
      for (const [method, info] of Object.entries(methods)) {
        const tag = (info.tags && info.tags[0]) || 'General';
        grouped[tag] = grouped[tag] || [];
        grouped[tag].push({ path, method: method.toUpperCase(), info });
      }
    }

    const defaultParams = {
      'id-course': '1', numCourse: '1', 'id-instructor': '1', numInstructor: '1',
      'id-piste': '1', numPiste: '1', 'id-skier': '1', numSkier: '1', numSkieur: '1',
      numRegis: '1', 'id-subscription': '1', numSub: '1', support: 'SKI',
      typeSub: 'ANNUAL', date1: '2026-01-01', date2: '2026-12-31'
    };

    for (const [tag, ops] of Object.entries(grouped)) {
      const section = document.createElement('section');
      section.className = 'tag';
      section.innerHTML = '<h2>' + tag + '</h2>';
      ops.forEach((op, idx) => {
        const el = document.createElement('div');
        el.className = 'op';
        let resolvedPath = '/stationSki' + op.path + (op.info.queryExample || '');
        for (const [k, v] of Object.entries(defaultParams)) {
          resolvedPath = resolvedPath.replace('{' + k + '}', v);
        }
        const hasBody = op.method === 'POST' || op.method === 'PUT';
        const bodyStr = op.info.sampleBody ? JSON.stringify(op.info.sampleBody, null, 2) : '';
        el.innerHTML = \`
          <div class="op-head">
            <span class="method \${op.method}">\${op.method}</span>
            <span class="path">\${op.path}</span>
            <span class="summary">\${op.info.summary || ''}</span>
          </div>
          <div class="op-body">
            <label>Request URL</label>
            <input type="text" class="url-input" value="\${resolvedPath}" />
            \${hasBody ? '<label>Request Body (JSON)</label><textarea class="body-input">' + bodyStr + '</textarea>' : ''}
            <button type="button" class="exec-btn">Execute</button>
            <pre class="resp-out" style="display:none"></pre>
          </div>\`;
        el.querySelector('.op-head').addEventListener('click', () => el.classList.toggle('open'));
        el.querySelector('.exec-btn').addEventListener('click', async () => {
          const url = el.querySelector('.url-input').value;
          const out = el.querySelector('.resp-out');
          out.style.display = 'block';
          out.textContent = 'Loading...';
          try {
            const opts = { method: op.method, headers: {} };
            const bodyEl = el.querySelector('.body-input');
            if (bodyEl && bodyEl.value.trim()) {
              opts.headers['Content-Type'] = 'application/json';
              opts.body = bodyEl.value;
            }
            const res = await fetch(url, opts);
            const text = await res.text();
            let formatted = text;
            try { formatted = JSON.stringify(JSON.parse(text), null, 2); } catch {}
            out.textContent = 'HTTP ' + res.status + '\\n' + formatted;
          } catch (err) {
            out.textContent = 'Error: ' + err.message;
          }
        });
        section.appendChild(el);
      });
      app.appendChild(section);
    }
  </script>
</body>
</html>`;
}
