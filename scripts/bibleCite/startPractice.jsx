import React from 'react';
import { createRoot } from 'react-dom/client';
import Practice from './practice.jsx';

import {setupWalkerBook} from '../../src/components/useWalker.js';

setupWalkerBook();
createRoot(document.getElementById('training')).render(<Practice/>);
