import React from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter as Router, Switch, Route, Link } from 'react-router-dom';
import Home from './Home';
import About from './About';
import Contact from './Contact';


//function Routers() {
export default function Routers() {
    return (
        <Router>
            <div>
                {/* Navigation Menu */}
                <nav>
                    <ul>
                        <li><Link to="/home">Home</Link></li>
                        <li><Link to="/about">About</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                    </ul>
                </nav>

                {/* Routes */}
                <Switch>
                    <Route exact path="/" component={Home} />
                    <Route path="/home" component={Home} />
                    <Route path="/about" component={About} />
                    <Route path="/contact" component={Contact} />
                </Switch>
            </div>
        </Router>
    );
}

//export default Routers;

ReactDOM.render(<Routers />, document.getElementById('root'));

//React 18 rendering
//const root = ReactDOM.createRoot(document.getElementById('root'));
//root.render(<Routers />);
