import { friends } from "../utils/constants.jsx";

const Friends = () => {
    return (
        <section className="float-end w-50 row border border-warning rounded-bottom-5 ms-1 me-0">
            <h2 className="text-center">Dream team</h2>

            {friends.map((friend, index) => (
                <img
                    key={index}
                    className="col-sm-4 p-1"
                    src={friend}
                    alt="Friend"
                />
            ))}
        </section>
    );
};

export default Friends;
