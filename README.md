# Solid WebID Profile Viewer

A modern, responsive web application for viewing Solid WebID profiles with a beautiful glassmorphism design in black and white mode.

## Features

- **WebID Profile Viewing**: Display profile information from any valid Solid WebID
- **Contact Information**: Show emails, phone numbers, websites, and social media accounts
- **Glassmorphism Design**: Modern UI with glass-like effects and backdrop blur
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Error Handling**: Comprehensive error messages and retry functionality
- **Loading States**: Elegant loading animations and progress indicators
- **URL Parameter Support**: Direct linking to specific profiles via query parameters

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Routing**: React Router v6
- **Styling**: Tailwind CSS with custom glassmorphism components
- **UI Components**: Radix UI primitives with ShadCN styling
- **State Management**: Zustand
- **Data Fetching**: TanStack Query (React Query)
- **RDF Parsing**: N3.js for Turtle and JSON-LD parsing
- **Icons**: Lucide React
- **Build Tool**: Vite

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm, npm, or yarn (pnpm recommended for faster installs)

### Installation

#### Quick Setup (Recommended)

1. Clone the repository:

```bash
git clone <repository-url>
cd solid-webid-profile-viewer
```

2. Run the setup script:

```bash
chmod +x scripts/setup.sh
./scripts/setup.sh
```

This will automatically detect and use the best available package manager (pnpm > npm > yarn).

#### Manual Setup

1. Clone the repository:

```bash
git clone <repository-url>
cd solid-webid-profile-viewer
```

2. Install dependencies:

```bash
# Using pnpm (recommended)
pnpm install

# Or using npm
npm install

# Or using yarn
yarn install
```

3. Start the development server:

```bash
# Using pnpm
pnpm dev

# Or using npm
npm run dev

# Or using yarn
yarn dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
# Using pnpm
pnpm build

# Or using npm
npm run build

# Or using yarn
yarn build
```

The built files will be in the `dist` directory.

## Usage

### Basic Usage

1. Visit the application
2. Enter a WebID URL in the input field
3. Click "Load" to fetch and display the profile

### URL Parameters

You can link directly to a specific profile using the `webid` query parameter:

```
https://your-domain.com/?webid=https://timbl.solidcommunity.net/profile/card#me
```

If no WebID is provided, the application defaults to Tim Berners-Lee's profile.

### Supported WebID Formats

The application supports WebIDs that return:

- `text/turtle` (primary format)
- `application/ld+json` (JSON-LD)
- `text/html` with embedded RDF data

## WebID Profile Data

The application extracts and displays:

- **Basic Information**: Name, profile image, description
- **Contact Details**: Email addresses, phone numbers, websites
- **Social Media**: GitHub, Twitter/X, LinkedIn profiles
- **Organization**: Workplace or affiliation information
- **Location**: Geographic location

## Architecture

### Components

- `ProfileViewer`: Main component handling routing and state
- `ProfileCard`: Displays the main profile information
- `ContactList`: Shows contact information with copy/link functionality
- `WebIDInput`: Input form with examples and validation
- `LoadingSpinner`: Animated loading state
- `ErrorDisplay`: Error handling with helpful suggestions

### State Management

- **Zustand Store**: Global state for profile data, loading, and error states
- **TanStack Query**: Caching and synchronization of WebID data
- **React Router**: URL state management for WebID parameters

### RDF Parsing

The application uses N3.js to parse RDF data from WebIDs:

1. Attempts to fetch as Turtle format first
2. Falls back to JSON-LD if available
3. Extracts RDFa from HTML as last resort
4. Parses using common vocabularies (FOAF, vCard, Schema.org)

## Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Vercel will automatically detect the Vite configuration
3. Deploy with default settings

### Netlify

1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify
3. Configure redirects for SPA routing

### Manual Deployment

1. Build the project: `npm run build`
2. Serve the `dist` folder with any static file server
3. Ensure proper routing configuration for SPA

## Browser Support

- Chrome/Edge 88+
- Firefox 78+
- Safari 14+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Acknowledgments

- Tim Berners-Lee for creating the Web and Solid
- The Solid Community for WebID specifications
- Radix UI for accessible component primitives
- The React and TypeScript communities
