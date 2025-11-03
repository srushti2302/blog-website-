import './setting.css'
import Sidebar from '../../components/sidebar/Sidebar'
import { faUserCircle } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

export default function Setting() {
  return (
    <div className="settings">
    <div className="settingsWrapper">
      <div className="settingsTitle">
        <span className="settingsTitleUpdate">Update Your Account</span>
        <span className="settingsTitleDelete">Delete Account</span>
      </div>
      <form className="settingsForm">
        <label>Profile Picture</label>
        <div className="settingsPP">
          <img
            src="https://pics.craiyon.com/2023-10-28/5ad22761b9cf4196abba9a20dcc50c61.webp"
            alt=""
          />
          <label htmlFor="fileInput">
            <FontAwesomeIcon className='settingsPPIcon' icon={faUserCircle}/>{" "}
          </label>
          <input
            id="fileInput"
            type="file"
            style={{ display: "none" }}
            className="settingsPPInput"
          />
        </div>
        <label>Username</label>
        <input type="text" placeholder="Srushti" name="name" />
        <label>Email</label>
        <input type="email" placeholder="srushti@gmail.com" name="email" />
        <label>Password</label>
        <input type="password" placeholder="Password" name="password" />
        <button className="settingsSubmitButton" type="submit">
          Update
        </button>
      </form>
    </div>
    <Sidebar />
  </div>
  )
}
