import {
  HiOutlineClipboardList, HiOutlineCube, HiOutlineColorSwatch,
  HiOutlineOfficeBuilding, HiOutlineCalculator, HiOutlineTemplate,
} from 'react-icons/hi'

// Add a service here and it appears on the home page, services page, footer,
// enquiry forms and as a portfolio category. `id` is what projects refer to.
export const SERVICES = [
  {
    id: '2d-planning',
    icon: HiOutlineClipboardList,
    title: '2D Architectural Planning',
    homeTitle: '2D House Planning',
    projectLabel: '2D Floor Plans',
    summary: 'House Plans, Floor Plans, Elevations, Sections',
    description: 'We provide 2D architectural planning and drawing services for residential building projects.',
    includes: ['House Floor Plans', 'Ground Floor & First Floor Plans', 'Building Elevations', 'Building Sections', 'Door & Window Layouts', 'Architectural Drawing Details'],
    note: "Our goal is to develop practical layouts that suit the client's requirements, available space and design preferences.",
  },
  {
    id: '3d-design',
    icon: HiOutlineCube,
    title: '3D Design & Visualization',
    projectLabel: '3D House Designs',
    summary: '3D House Models, Exterior Rendering',
    description: 'We create 3D building models and visual presentations to help clients understand the appearance and layout of their proposed buildings.',
    includes: ['3D House Modelling', 'Exterior 3D Design', 'Realistic Architectural Rendering', '3D Building Visualization', 'Front Elevation Concepts', '3D Project Presentation'],
  },
  {
    id: 'interior-exterior',
    icon: HiOutlineColorSwatch,
    title: 'Interior & Exterior Design',
    homeTitle: 'Interior Design',
    projectLabel: 'Interior Designs',
    summary: 'Interior Concepts, Exterior Concepts',
    description: 'We provide interior and exterior design concepts to improve the appearance, functionality and overall presentation of residential spaces.',
    includes: ['Living Room Interior Design', 'Bedroom Interior Design', 'Kitchen Design', 'Ceiling Design Concepts', 'Exterior Facade Design', 'Colour & Material Concepts'],
  },
  {
    id: 'renovation',
    icon: HiOutlineOfficeBuilding,
    title: 'Renovation & Building Design',
    homeTitle: 'Renovation Design',
    projectLabel: 'Renovation Projects',
    summary: 'Existing Building Improvements, Extensions',
    description: 'We provide design solutions for existing buildings and planned renovation projects.',
    includes: ['House Renovation Planning', 'Building Extensions', 'Floor Plan Modifications', 'Exterior Improvements', 'Interior Improvements', 'Existing Building Design Proposals'],
    note: 'We help clients visualize potential improvements before proceeding with their renovation projects.',
  },
  {
    id: 'estimation',
    icon: HiOutlineCalculator,
    title: 'Cost & Material Estimation',
    projectLabel: 'Cost Estimation',
    summary: 'BOQ, Quantity Take-off, Material Lists',
    description: 'We provide construction quantity estimation and material requirement preparation based on available drawings and project information.',
    includes: ['Preliminary Construction Cost Estimation', 'Bill of Quantities (BOQ)', 'Material Quantity Calculations', 'Cement & Sand Requirements', 'Aggregate & Brick Requirements', 'Steel Quantity Estimation', 'Material Requirement Lists'],
    note: 'Estimates are prepared based on the available project details, drawings, specifications and applicable assumptions.',
  },
  {
    id: 'structural',
    icon: HiOutlineTemplate,
    title: 'Structural Drafting & Detailing',
    homeTitle: 'Structural Drafting',
    projectLabel: 'Structural Details',
    summary: 'Basic Structural Drawings, Reinforcement Detailing',
    description: 'We provide basic structural drafting and detailing support based on approved design information and project requirements.',
    includes: ['Basic Structural Drafting', 'Column & Beam Detailing', 'Reinforcement Detailing', 'Foundation Drawing Drafting', 'Structural Drawing Preparation'],
    note: 'Structural design, calculations, verification and certification must be undertaken or reviewed by appropriately qualified and authorized professionals wherever required.',
  },
]

export const getService = (id) => SERVICES.find((s) => s.id === id)
