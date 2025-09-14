/**
 * First we will load all of this project's JavaScript dependencies which
 * includes React and other helpers. It's a great starting point while
 * building robust, powerful web applications using React + Laravel.
 */

//require('./bootstrap');

// resources/js/app.js

import './bootstrap';
import React from 'react';
//import { createRoot } from 'react-dom/client'; // React 18+
import Routers from './components/Routers';

require('./components/Example');

ReactDOM.render(<Routers />, document.getElementById('root'));
// Mount React only here
//const root = createRoot(document.getElementById('root'));
//root.render(<Routers />);

/**
 * Next, we will create a fresh React component instance and attach it to
 * the page. Then, you may begin adding components to this application
 * or customize the JavaScript scaffolding to fit your unique needs.
 */

//require('./components/Example');

//require('./components/Routers');
