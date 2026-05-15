import NavItem from "./NavItem.jsx";
import {navItems} from "../utils/constants.jsx";

const Navigation = () => {
    return (

            <nav className="fixed-top mt-3 ms-5">
                <ul className="nav">
                    {navItems.map(item => <NavItem itemTitle={item} key={item}/>)}

                    {/*<NavItem itemTitle={"Home"} />*/}
                    {/*<NavItem itemTitle={"About me"} />*/}
                    {/*<NavItem itemTitle={"Star Wars"} />*/}
                    {/*<NavItem itemTitle={"Contact"} />*/}



                </ul>
            </nav>

    );
};

export default Navigation;