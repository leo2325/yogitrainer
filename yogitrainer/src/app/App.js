import '../styles/App.css';
import Headband from '../components/header/Headband';

import Header from '../components/header/Header';
import VideoPlayer from '../components/videoPlayer/VideoPlayer';
import YogaType from '../components/yogaType/YogaType';
import SpaceType from '../components/spaceType/SpaceType';
import CoachType from '../components/coachType/CoachType';
import RetreatType from '../components/retreatType/RetreatType';
import Footer from '../components/footer/Footer';

function App() {
    return (
        <div className="App">
            <Header />

            <div className="body">
                <YogaType />
                <SpaceType />
                <CoachType />
                <RetreatType />    
                <VideoPlayer />
            </div>

            <Footer />
        </div>
    );
}

export default App;
