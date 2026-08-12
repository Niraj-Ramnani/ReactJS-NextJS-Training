interface User {
    id: number;
    name: string;
    email: string;
    role : string;
}

interface UserCardProps {
    user: User;
}

const UserCard = ({ user }: UserCardProps) => {
    return (
        <div className="user-card">
            <h2>{user.name}</h2>
            <p>{user.email}</p>
            <p>{user.role}</p>
        </div>
    );
};

export default UserCard;