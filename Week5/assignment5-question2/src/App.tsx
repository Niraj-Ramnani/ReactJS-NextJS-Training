import UserCard from "./components/UserCard/UserCard";
import "./components/UserCard/UserCard.css";

const mockUser = {
    id: 1,
    name: "Niraj",
    email: "neeraj@example.com",
    role: "Junior Software Engineer",
};

const App = () => {
    return (
        <div>
            <h1>Assignment 5 question 2 </h1>

            <UserCard user={mockUser} />
        </div>
    );
};

export default App;