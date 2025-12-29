import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import MainContent from './components/MainContent';

function App() {
  return (
    <div className="flex h-screen bg-[#E8E5E1] overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar />
        <MainContent />
      </div>
    </div>
  );
}

export default App;