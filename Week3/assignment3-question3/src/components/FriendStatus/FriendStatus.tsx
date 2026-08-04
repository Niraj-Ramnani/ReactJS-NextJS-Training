import useFriendStatus from "./useFriendStatus";

const FriendStatus = () => {
  const status = useFriendStatus();

  return (
    <div>
      <h1>Friend Status</h1>

      <h2>{status}</h2>
    </div>
  );
};

export default FriendStatus;