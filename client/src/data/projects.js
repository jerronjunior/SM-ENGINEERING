// Starter portfolio. Shown while Firebase is not configured, and offered as a
// one-click import in /admin. Once Firebase is set up, manage projects in /admin.
//
// slug      unique, used in the URL: /projects/<slug>
// category  a service id from ./services.js
// images    any number of files from client/public/projects (first one is the cover)
// details   optional label/value rows
// example   true marks a sample card that is not a real project
export const PROJECTS = [
  {
    slug: 'bedroom-interior',
    title: 'Bedroom Interior',
    category: 'interior-exterior',
    description: 'Bedroom interior with timber joinery, concealed ceiling lighting and coordinated furnishings.',
    images: [
      '/projects/Completed 3.jpeg',
      '/projects/Completed 1.jpeg',
      '/projects/Completed 2.jpeg',
      '/projects/Completed 4.jpeg',
    ],
    details: { 'Design Category': 'Interior Design', Status: 'Completed' },
  },
  {
    slug: 'foundation-and-column-works',
    title: 'Foundation & Column Works',
    category: 'structural',
    description: 'Site progress photographs showing foundation beams, column reinforcement and cast concrete columns.',
    images: [
      '/projects/Ongoing 11.jpeg',
      ...['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '12', '13'].map(
        (n) => `/projects/Ongoing ${n}.jpeg`,
      ),
    ],
    details: { 'Design Category': 'Structural Details', Status: 'Ongoing' },
  },
  {
    slug: 'modern-two-storey-residential-house',
    title: 'Modern Two-Storey Residential House Design',
    category: '3d-design',
    example: true,
    description: 'A modern two-storey residential house design developed with a focus on functionality, space utilization and contemporary architectural appearance.',
    images: [],
    details: {
      'Project Type': 'Residential House',
      Location: 'Example – Southern Province',
      'Design Category': '3D Exterior Design',
      Floors: 'Ground Floor + First Floor',
    },
  },
]

// Order in which project details are shown.
export const DETAIL_ORDER = ['Project Type', 'Location', 'District', 'Design Category', 'Floors', 'Status']

export const projectsIn = (projects, category) => projects.filter((p) => p.category === category)

// Newest project from each headline category, topped up with other recent work.
export function latestProjects(projects, limit = 4) {
  const headline = ['2d-planning', '3d-design', 'interior-exterior', 'renovation']
    .map((id) => projects.find((p) => p.category === id))
    .filter(Boolean)
  const rest = projects.filter((p) => !headline.includes(p))
  return [...headline, ...rest].slice(0, limit)
}
