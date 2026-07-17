import { useContext } from "react";
import UserContext from "../usercontext/UserContext";

function Profile() {

  const user = useContext(UserContext);

  return (
    <div>
      <h2>Profile Component</h2>

      <p>Name: {user.name}</p>
      <p>Age: {user.age}</p>
      <p>City: {user.city}</p>
    </div>
  );
}

export default Profile;