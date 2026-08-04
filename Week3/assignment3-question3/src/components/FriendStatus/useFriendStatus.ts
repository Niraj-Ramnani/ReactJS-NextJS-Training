import { useEffect, useState } from "react";

const useFriendStatus = () => {
  const [status, setStatus] = useState("Loading...");

  const fetchFriendStatus = async () => {
    const response = await fetch(
      "http://127.0.0.1:5000/friend-status"
    );

    if (!response.ok) {
      throw new Error("Unable to fetch status.");
    }

    const data = await response.json();

    return data.status;
  };

  const updateFriendStatus = async () => {
    try {
      const currentStatus = await fetchFriendStatus();
      setStatus(currentStatus);
    } catch {
      setStatus("Server Error");
    }
  };

  useEffect(() => {
    updateFriendStatus();

    const intervalId = setInterval(updateFriendStatus, 3000);

    return () => clearInterval(intervalId);
  }, []);

  return status;
};

export default useFriendStatus;