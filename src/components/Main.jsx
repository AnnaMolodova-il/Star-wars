


import Hero from "./Hero.jsx";
import Friends from "./Friends.jsx";
import FarGalaxy from "./FarGalaxy.jsx";

const Main = () => {
    return (
        <div>
            <main className="clearfix">
                <Hero/>
                <Friends/>
                <FarGalaxy/>
            </main>
        </div>
    );
};

export default Main;