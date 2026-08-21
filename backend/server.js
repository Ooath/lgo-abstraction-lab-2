const express = require('express');
const app = express();
const PORT = 3000;

// Enable CORS for future frontend integration
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

// Parse JSON request bodies
app.use(express.json());

// In-memory data store with 3 initial seed ideas
let ideas = [
  {
    id: 'sample-1',
    title: 'Natural Language Search & Filtering',
    status: 'Considering',
    description: 'Allow users to search across their records using natural conversational queries rather than rigid exact keyword matches.',
    createdAt: 1718000000000
  },
  {
    id: 'sample-2',
    title: 'Dark Mode & Theme Customization',
    status: 'Selected',
    description: 'Provide an eye-friendly dark mode option with customizable accent colors to enhance working in low light environments.',
    createdAt: 1718100000000
  },
  {
    id: 'sample-3',
    title: 'Weekly Automated Progress Digest',
    status: 'New',
    description: 'Send a concise summary email every Monday morning showing top accomplishments and upcoming milestone dates.',
    createdAt: 1718200000000
  }
];

// Helper: Handle getting all ideas
const getAllIdeas = (req, res) => {
  res.json(ideas);
};

// Helper: Handle getting single idea by id
const getIdeaById = (req, res) => {
  const { id } = req.params;
  const idea = ideas.find(item => item.id === id);
  if (!idea) {
    return res.status(404).json({ error: `Idea with ID '${id}' not found.` });
  }
  res.json(idea);
};

// Helper: Handle creating an idea
const createIdea = (req, res) => {
  const { title, status, description } = req.body;
  if (!title) {
    return res.status(400).json({ error: 'Title is required.' });
  }
  const newIdea = {
    id: 'idea-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
    title,
    status: status || 'New',
    description: description || '',
    createdAt: Date.now()
  };
  ideas.unshift(newIdea);
  res.status(201).json(newIdea);
};

// Helper: Handle updating an idea
const updateIdea = (req, res) => {
  const { id } = req.params;
  const { title, status, description } = req.body;
  const ideaIndex = ideas.findIndex(item => item.id === id);

  if (ideaIndex === -1) {
    return res.status(404).json({ error: `Idea with ID '${id}' not found.` });
  }

  ideas[ideaIndex] = {
    ...ideas[ideaIndex],
    title: title !== undefined ? title : ideas[ideaIndex].title,
    status: status !== undefined ? status : ideas[ideaIndex].status,
    description: description !== undefined ? description : ideas[ideaIndex].description
  };

  res.json(ideas[ideaIndex]);
};

// Helper: Handle deleting an idea
const deleteIdea = (req, res) => {
  const { id } = req.params;
  const ideaIndex = ideas.findIndex(item => item.id === id);

  if (ideaIndex === -1) {
    return res.status(404).json({ error: `Idea with ID '${id}' not found.` });
  }

  const deletedIdea = ideas.splice(ideaIndex, 1)[0];
  res.json({ message: 'Idea successfully deleted', deletedIdea });
};

// Root endpoint: API Documentation & status check
app.get('/', (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Idea Board Backend API</title>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; padding: 2rem; max-width: 800px; margin: 0 auto; color: #2d3748; }
          h1 { color: #4f46e5; }
          code { background: #f1f5f9; padding: 0.2rem 0.4rem; border-radius: 4px; font-family: monospace; color: #0f172a; }
          ul { list-style: none; padding-left: 0; }
          li { margin-bottom: 0.8rem; padding: 0.6rem 1rem; background: #f8fafc; border-left: 4px solid #4f46e5; border-radius: 4px; }
          a { color: #4f46e5; text-decoration: none; font-weight: 600; }
          a:hover { text-decoration: underline; }
          .badge { display: inline-block; padding: 0.2rem 0.5rem; font-size: 0.75rem; font-weight: bold; border-radius: 4px; background: #e0e7ff; color: #3730a3; margin-right: 0.5rem; }
        </style>
      </head>
      <body>
        <h1>💡 Idea Board Backend Server</h1>
        <p>The backend is running in-memory on port <strong>${PORT}</strong> with <strong>${ideas.length}</strong> seed ideas.</p>
        
        <h2>Direct Browser URL Testing (GET Endpoints):</h2>
        <ul>
          <li><span class="badge">GET</span> <a href="/ideas">/ideas</a> — View all ideas in JSON</li>
          <li><span class="badge">GET</span> <a href="/ideas/sample-1">/ideas/sample-1</a> — View Idea #1</li>
          <li><span class="badge">GET</span> <a href="/ideas/sample-2">/ideas/sample-2</a> — View Idea #2</li>
          <li><span class="badge">GET</span> <a href="/ideas/sample-3">/ideas/sample-3</a> — View Idea #3</li>
          <li><span class="badge">GET</span> <a href="/ideas/non-existent-id">/ideas/non-existent-id</a> — Test 404 error response</li>
        </ul>
        <p><small>Endpoints are also aliased under <code>/api/ideas</code>.</small></p>
      </body>
    </html>
  `);
});

// REST Endpoints (supporting both /ideas and /api/ideas routes)
app.get('/ideas', getAllIdeas);
app.get('/api/ideas', getAllIdeas);

app.get('/ideas/:id', getIdeaById);
app.get('/api/ideas/:id', getIdeaById);

app.post('/ideas', createIdea);
app.post('/api/ideas', createIdea);

app.put('/ideas/:id', updateIdea);
app.put('/api/ideas/:id', updateIdea);

app.delete('/ideas/:id', deleteIdea);
app.delete('/api/ideas/:id', deleteIdea);

// Start server
app.listen(PORT, () => {
  console.log(`Idea Board Backend Server running at http://localhost:${PORT}`);
  console.log(`Endpoints available:`);
  console.log(`  - GET    http://localhost:${PORT}/ideas`);
  console.log(`  - GET    http://localhost:${PORT}/ideas/:id`);
  console.log(`  - POST   http://localhost:${PORT}/ideas`);
  console.log(`  - PUT    http://localhost:${PORT}/ideas/:id`);
  console.log(`  - DELETE http://localhost:${PORT}/ideas/:id`);
});
