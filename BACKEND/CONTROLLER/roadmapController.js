const { jsonrepair } = require('jsonrepair');
const { getRoadmapsCollection } = require('../CONFIG/MONGODB.JS');

// Parses the model's reply, tolerating markdown fences and small JSON mistakes
function parseRoadmap(textOutput) {
  const jsonMatch = textOutput.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    let roadmap;
    try {
      roadmap = JSON.parse(jsonMatch[0]);
    } catch (e) {
      try { roadmap = JSON.parse(jsonrepair(jsonMatch[0])); } catch (err) { /* handled below */ }
    }
    const isValid = Array.isArray(roadmap?.months) && roadmap.months.length > 0 &&
      roadmap.months.every((m) => Array.isArray(m?.weeks) && m.weeks.length > 0 &&
        m.weeks.every((w) => Array.isArray(w?.tasks) && w.tasks.every((t) => t?.id && t?.description)));
    if (isValid) return roadmap;
  }
  throw new Error('The AI returned an incomplete roadmap. Please try again in a minute.');
}

exports.generateRoadmap = async (req, res) => {
  try {
    const { profileData } = req.body;
    if (!profileData) return res.status(400).json({ error: 'Profile data is required.' });

    const { role, skills, interests, githubProfile } = profileData;

    const prompt = `You are an expert technical career coach. I need a concrete, week-by-week 6-month learning roadmap.

Target Role: ${role}
Current Skills: ${skills}
Interests: ${interests || 'None specified'}
GitHub Profile Context: ${githubProfile ? `Has ${githubProfile.public_repos} public repos, bio: "${githubProfile.bio}"` : 'No GitHub provided.'}

REQUIREMENTS:
- Output ONLY valid JSON containing the roadmap. No markdown fences around the JSON, no explanations.
- Analyze the skill gap based on current skills and target role.

JSON STRUCTURE:
{
  "gapAnalysis": "A short summary of skill gaps",
  "months": [
    {
      "month": 1,
      "focus": "Month focus summary",
      "weeks": [
        {
          "week": 1,
          "title": "Week Topic",
          "tasks": [
            { "id": "task-m1-w1-t1", "description": "Specific task 1" },
            { "id": "task-m1-w1-t2", "description": "Specific task 2" }
          ],
          "resources": ["Resource 1 link or name"],
          "project": "Mini project idea for this week"
        }
      ]
    }
  ]
}`;

    const apiKey = process.env.GROQ_API_KEY;
    const url = 'https://api.groq.com/openai/v1/chat/completions';

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'openai/gpt-oss-120b',
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.3, // lower = fewer JSON mistakes
        // A full roadmap is long. Reasoning uses the same token budget, so keep it low,
        // and stay under Groq's free limit of 8000 tokens per minute (prompt included).
        reasoning_effort: 'low',
        max_completion_tokens: 7000
        // No response_format: Groq's JSON mode often rejects long roadmaps with a 400 error.
        // The reply is parsed below instead.
      })
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      console.error('Groq API error:', errData);
      return res.status(response.status).json({ error: errData.error?.message || 'Failed to generate roadmap' });
    }

    const data = await response.json();
    const textOutput = data.choices[0].message.content;

    res.json(parseRoadmap(textOutput));
  } catch (err) {
    console.error('Generate roadmap error:', err);
    res.status(500).json({ error: err.message || 'Internal server error.' });
  }
};

exports.saveRoadmap = async (req, res) => {
  try {
    const { profileData, roadmap } = req.body;
    if (!roadmap) return res.status(400).json({ error: 'Roadmap data is required.' });

    const roadmaps = await getRoadmapsCollection();
    const newEntry = await roadmaps.insertOne({
      userId: req.user.id,
      profileData,
      roadmap,
      created_at: new Date(),
    });

    res.status(201).json(newEntry);
  } catch (err) {
    console.error('Save roadmap error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
};

exports.getRoadmaps = async (req, res) => {
  try {
    const roadmaps = await getRoadmapsCollection();
    // Newest first
    const history = await roadmaps.find({ userId: req.user.id }).sort({ created_at: -1 });
    res.json(Array.isArray(history) ? history : []);
  } catch (err) {
    console.error('Get history error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
};

exports.deleteRoadmap = async (req, res) => {
  try {
    const roadmaps = await getRoadmapsCollection();
    const result = await roadmaps.remove({ _id: req.params.id, userId: req.user.id });
    if (result === 0) return res.status(404).json({ error: 'Roadmap not found.' });
    res.json({ message: 'Roadmap deleted successfully.' });
  } catch (err) {
    console.error('Delete roadmap error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
};
