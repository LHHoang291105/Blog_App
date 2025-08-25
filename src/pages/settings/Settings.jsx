import "./settings.css";
import Sidebar from "../../components/sidebar/Sidebar";

const Setting = () => {
  return (
    <div className="setting">
      <div className="settingsWrapper">
        <div className="settingsTitle">
          <span className="settingsUpdateTitle">Update Your Account</span>
          <span className="settingsDeleteTitle">Delete Account</span>
        </div>
        <form className="settingsForm">
          <label>Profile Picture</label>
          <div className="settingsPP">
            <img
              src="https://images.pexels.com/photos/6685428/pexels-photo-6685428.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500"
              alt=""
            />

            <label htmlFor="fileInout">
              <i class="settingsPPIcon fa-regular fa-user"></i>
            </label>
            <input type="text" id="fileInput" style={{display: "none"}} />

          </div>
          <label>Username</label>
          <input type="text" placeholder="Hoang" />
          <label>Email</label>
          <input type="email" placeholder="lhoangimt@gmail.com" />
          <label>Password</label>
          <input type="password" />
          <button className="settingsSubmit">Update</button>

        </form>
      </div>
      <Sidebar />
    </div>
  );
};

export default Setting;
