import {createRoot} from 'react-dom/client';
import App from './app/App.jsx';
import './styles/reset.css';
import './styles/variables.css';
import './styles/typography.css';
import './styles/global.css';
import './styles/utilities.css';
import './styles/responsive.css';
createRoot(document.getElementById('root')).render(<App/>);
