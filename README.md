# Lead Capture App

A modern, responsive web application for capturing, managing, and analyzing sales leads. Built with React, Vite, and featuring real-time dashboards with analytics visualizations.

## Features

- **Dashboard** - Interactive dashboard with analytics and lead statistics using Recharts
- **Lead Capture Form** - Simple and intuitive form to capture new leads with validation
- **Lead Management** - View and manage all captured leads in a organized list
- **Lead Details** - View detailed information about individual leads
- **Responsive Design** - Fully responsive UI with sidebar navigation
- **Modern Stack** - Built with React 19, Vite, and React Router

## Tech Stack

- **Frontend Framework**: React 19.2.0
- **Build Tool**: Vite 8.0.0
- **Routing**: React Router DOM 7.13.0
- **HTTP Client**: Axios 1.13.5
- **Charts & Visualization**: Recharts 3.7.0
- **Linting**: ESLint
- **CSS**: CSS3 with responsive design

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd lead_capture
```

2. Install dependencies
```bash
npm install
```

### Running the Application

**Development Mode**
```bash
npm run dev
```
The app will be available at `http://localhost:5173`

**Build for Production**
```bash
npm run build
```

**Preview Production Build**
```bash
npm preview
```

**Run Linting**
```bash
npm run lint
```

## Project Structure

```
lead_capture/
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx        # Main dashboard with analytics
│   │   ├── Header.jsx           # Application header
│   │   ├── LeadForm.jsx         # Form for capturing new leads
│   │   ├── LeadList.jsx         # List view of all leads
│   │   ├── LeadDetails.jsx      # Detailed view of single lead
│   │   └── SidebarLayout.jsx    # Sidebar navigation layout
│   ├── styles/
│   │   ├── LeadForm.css
│   │   ├── LeadList.css
│   │   └── LeadDetail.css
│   ├── App.jsx                  # Main application component
│   └── main.jsx                 # Application entry point
├── public/                      # Static assets
├── vite.config.js               # Vite configuration
├── eslint.config.js             # ESLint configuration
├── index.html                   # HTML template
└── package.json                 # Project dependencies
```

## Available Routes

- `/` - Dashboard with analytics and lead statistics
- `/leadform` - Form page for capturing new leads
- `/leadlist` - List view of all captured leads
- `/leads/:id` - Detailed view of a specific lead

## Features Breakdown

### Dashboard
Interactive dashboard displaying:
- Lead statistics and metrics
- Visual charts and graphs using Recharts
- Quick overview of lead data

### Lead Form
Capture new leads with:
- Name field (required)
- Email field (required)
- Phone number
- Company name
- Message/Notes
- Lead source selection
- Form validation and error handling

### Lead List
Browse all leads with:
- Organized table/grid view
- Lead information display
- Click to view detailed information

### Lead Details
View comprehensive information for individual leads:
- All lead information
- Contact details
- Company information
- Lead source and metadata

## Development

### Code Standards

- ESLint is configured for consistent code quality
- Follow React best practices and hooks patterns
- Maintain component-based architecture

### Making Changes

1. Create a feature branch
2. Make your changes
3. Run linting to check for errors: `npm run lint`
4. Build and test locally: `npm run build` and `npm preview`
5. Submit a pull request

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Hot Module Replacement (HMR) for faster development experience
- Optimized build output with Vite
- Lazy loading of components where applicable

## Future Enhancements

- User authentication
- Database integration
- Email notifications
- Advanced filtering and search
- Bulk lead operations
- Export functionality
- User roles and permissions

## Troubleshooting

**Port already in use:**
```bash
npm run dev -- --port 3000
```

**Dependencies issues:**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Build fails:**
Clear the dist folder and rebuild:
```bash
npm run build
```

## License

This project is proprietary and confidential.

## Support

For issues or questions, please contact the development team.
