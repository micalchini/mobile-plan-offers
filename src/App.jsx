import "./App.css";
import { ElementInspector } from "react-element-prompt-inspector";
import MobilePlanUpgrade from './components/MobilePlanUpgrade';

function App() {
  return (
    <div className="slds-scope react-app-container">
      {import.meta.env.DEV && <ElementInspector />}
      <div className="slds-p-around_medium">
        <MobilePlanUpgrade />
      </div>
    </div>
  );
}

export default App;
