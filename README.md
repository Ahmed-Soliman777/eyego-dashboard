# EyeGo Dashboard

A professional, high-performance dashboard built with Next.js, Redux Toolkit, and Tailwind CSS. This project demonstrates modern web development practices, including efficient state management, responsive UI components, and containerization.

## 🚀 Key Features

- **Responsive Design**: Mobile-first approach using Tailwind CSS.
- **State Management**: Centralized state with Redux Toolkit to prevent prop drilling.
- **Dynamic Data Table**: Support for sorting, filtering, and pagination.
- **Interactive Charts**: Visual data representation using Recharts.
- **Export Functionality**: Ability to export data to PDF and Excel (XLSX).
- **Performance Optimized**: Debounced search and standalone Docker builds.

## 📁 Project Structure

The project follows a modular and scalable structure:

```text
src/
├── app/            # Next.js App Router (pages and layouts)
├── components/     # Reusable UI components
│   └── ui/         # Base UI elements (Table, Navbar, Sidebar, etc.)
├── features/       # Redux slices (auth, table, chart, ui)
├── hooks/          # Custom React hooks (Typed Redux hooks)
├── lib/            # Utility libraries (export logic)
├── store/          # Redux store configuration
└── utils/          # Global types and helper functions
```

## 🛠 Technical Implementation

### State Management (Redux Toolkit)
We use **Redux Toolkit** to manage global state across the application. This approach prevents "prop drilling" by providing a centralized store that components can access directly.
- **Slices**: State is divided into logical slices (`auth`, `table`, `chart`, `ui`).
- **Hooks**: Custom hooks `useAppDispatch` and `useAppSelector` are provided for type-safe interaction with the store.

### API Mocking
To simulate real-world data fetching, we use `createAsyncThunk` in Redux slices. The `fetchTableData` thunk mocks API calls with:
- **Artificial Delay**: Using `setTimeout` to simulate network latency.
- **Dynamic Generation**: Generating mock data on-the-fly for testing various states (loading, empty, results).

### Performance Logic (Debounce)
To enhance search performance and reduce unnecessary re-renders/API calls, we implemented **Debounce logic** in the `SearchFilter` component.
- **How it works**: Instead of triggering a search on every keystroke, a `setTimeout` waits for 300ms of inactivity before dispatching the search action to the Redux store.

### Component Architecture
We prioritize a clean component structure:
- **Presentational vs. Container**: Components are focused on either rendering UI or managing logic.
- **Atomic-ish Design**: Base UI components are kept small and reusable.

## 🐳 Dockerization

The application is fully containerized for production-ready deployment.

### Using Docker Compose (Recommended)

```bash
docker-compose up --build
```

### Manual Docker Build

1. Build the image:
```bash
docker build -t eyego-dashboard .
```

2. Run the container:
```bash
docker run -p 3000:3000 eyego-dashboard
```

The application uses a **multi-stage build** and **standalone output** to minimize the final image size and optimize performance.

## 🏁 Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
