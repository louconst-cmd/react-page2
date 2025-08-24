import { Outlet } from "react-router-dom";
const Profile = () => {
  return (
    <div>
      <h1>Hello from Profile page!</h1>
      <p>How are you doing today?</p>
      <hr />
      <h2>The profile visited is here:</h2>
      <Outlet />
    </div>
  );
};

export default Profile;