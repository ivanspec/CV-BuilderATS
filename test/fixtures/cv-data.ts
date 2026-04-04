export const TEST_DATA = {
  personal: {
    fullName: 'John Doe',
    jobTitle: 'Senior Software Engineer',
    email: 'john@example.com',
    phone: '+62 812 3456 7890',
    location: 'Jakarta, Indonesia',
    linkedin: 'https://linkedin.com/in/johndoe'
  },
  summary: 'Experienced developer with a passion for clean code and automation.',
  education: {
    degree: 'Bachelor of Computer Science',
    institution: 'University of Indonesia',
    startYear: '2018',
    endYear: '2022'
  },
  experience: {
    jobTitle: 'Lead Developer',
    company: 'Agile Solutions',
    startDate: '2022-06',
    achievements: 'Led a team of 5 engineers.\nAutomated CI/CD pipelines.'
  },
  skill: 'Playwright'
};

export const LONG_SUMMARIES = {
  block1: 'A'.repeat(350),
  block2: 'B'.repeat(350),
  block3: 'C'.repeat(350),
};

export const COMPLEX_TEST_DATA = {
  experiences: [
    { jobTitle: 'Dev 1', company: 'Co 1', startDate: '2020-01', currentlyWorking: true },
    { jobTitle: 'Dev 2', company: 'Co 2', startDate: '2018-01', endDate: '2019-12' },
    { jobTitle: 'Dev 3', company: 'Co 3', startDate: '2016-01', endDate: '2017-12' },
  ],
  skills: [
    { category: 'hard' as const, name: 'TypeScript, Javascript, python, java' },
    { category: 'soft' as const, name: 'Team Leadership, problem solving, trace bug, communication, collaboration' },
    { category: 'tools' as const, name: 'Docker, git, jira, postman, sql, katalon, playwright, selenium' },
  ],
};
