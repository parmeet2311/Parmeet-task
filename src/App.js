import {
    BrowserRouter as Router, Switch, Route, Redirect
} from "react-router-dom";
import Home from "./pages/Home";
import Menu from "./components/Menu";
import { List } from "./pages/characters";
import { Episodes } from "./pages/episodes";
import { Locations } from "./pages/locations";

function App() {
    return (
        <div>
            <Router>
                <Menu/>
                <Switch>
                    <Route exact path="/">
                        <Home/>
                    </Route>
                    <Route exact path="/characters">
                        <List/>
                    </Route>
                    <Route exact path="/episodes">
                        <Episodes/>
                    </Route>
                    <Route exact path="/locations">
                        <Locations/>
                    </Route>
                    <Redirect to="/"/>
                </Switch>
            </Router>
        </div>
    );
}

export default App;
