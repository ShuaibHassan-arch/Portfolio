import { portfolioConfig } from '../config/portfolioConfig';

/**
 * Generates and downloads a clean, accurate HTML-formatted CV
 * containing only verified user-supplied information.
 */
export function downloadVerifiedCv(): void {
  const { identity, education, skills, doors } = {
    identity: portfolioConfig.identity,
    education: portfolioConfig.identity.education,
    skills: portfolioConfig.skills,
    doors: portfolioConfig.doors,
  };

  const projectLines = doors
    .flatMap((d) => d.projects)
    .map(
      (p) => `
      <div class="item">
        <div class="item-head">
          <strong>${p.title}</strong>
          <span>${p.category} • ${p.statusLabel}</span>
        </div>
        <p>${p.description}</p>
      </div>`
    )
    .join('');

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${identity.fullName} — Curriculum Vitae</title>
  <style>
    body { font-family: 'Segoe UI', Arial, sans-serif; color: #111827; max-width: 820px; margin: 40px auto; padding: 0 24px; line-height: 1.55; }
    h1 { font-size: 28px; margin: 0 0 4px; letter-spacing: -0.02em; }
    .sub { color: #4b5563; font-size: 14px; margin-bottom: 20px; }
    h2 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; color: #374151; border-bottom: 1px solid #e5e7eb; padding-bottom: 6px; margin-top: 26px; }
    p { margin: 6px 0; font-size: 14px; color: #374151; }
    .item { margin: 12px 0; }
    .item-head { display: flex; justify-content: space-between; font-size: 14px; gap: 12px; }
    .item-head span { color: #6b7280; font-size: 13px; }
    ul { margin: 8px 0; padding-left: 18px; font-size: 14px; color: #374151; }
    li { margin-bottom: 4px; }
  </style>
</head>
<body>
  <h1>${identity.fullName}</h1>
  <div class="sub">${identity.roleLine} • ${identity.location}</div>
  <p>${identity.heroSupporting}</p>

  <h2>Education</h2>
  <div class="item">
    <div class="item-head">
      <strong>${education.degree}</strong>
      <span>Currently Studying</span>
    </div>
    <p>${education.university}</p>
  </div>

  <h2>Technical Skills</h2>
  <ul>
    <li><strong>Advanced Proficiency:</strong> ${skills.advanced.map((s) => s.name).join(', ')}</li>
    <li><strong>Intermediate Proficiency:</strong> ${skills.intermediate.map((s) => s.name).join(', ')}</li>
    <li><strong>Additional Expertise:</strong> ${skills.additional.join(', ')}</li>
  </ul>

  <h2>Selected Projects & Focus Areas</h2>
  ${projectLines}

  <h2>Language & Mentoring</h2>
  <p><strong>IELTS Overall Band 7.0</strong> — Providing practical peer guidance on Listening, Reading, Writing, Speaking, and study planning.</p>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Muhammad-Shuaib-Hassan-CV.html';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
