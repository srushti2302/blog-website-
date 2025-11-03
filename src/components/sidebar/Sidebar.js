import './sidebar.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFacebookSquare, faTwitterSquare, faPinterestSquare,faInstagramSquare } from '@fortawesome/free-brands-svg-icons'

export default function Sidebar() {
  return (
    <div className='sidebar'>
      <div className="sidebarItem">
        <span className="sidebarTitle">ABOUT ME</span>
        <div>
        <img
          src="https://images.pexels.com/photos/3220377/pexels-photo-3220377.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
          alt="profile"
          className='custome-img'
        />
          </div>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Id ex doloremque quas nesciunt consectetur ipsa quis nulla non nemo ad?
          </p>
      </div>

      <div className="sidebarItem">
        <span className="sidebarTitle">CATEGORIES</span>
        <ul className="sidebarList">
            <li className="sidebarListItem">Life</li>
            <li className="sidebarListItem">Music</li>
            <li className="sidebarListItem">Style</li>
            <li className="sidebarListItem">Sports</li>
            <li className="sidebarListItem">Tech</li>
            <li className="sidebarListItem">Cinema</li>
        </ul>
      </div>

      <div className="sidebarItem">
        <span className="sidebarTitle">FOLLOW US</span>
        <div className="sidebarSocial">
            <FontAwesomeIcon className='sidebarIcon' icon={faFacebookSquare}/>
            <FontAwesomeIcon className='sidebarIcon' icon={faTwitterSquare}/>
            <FontAwesomeIcon className='sidebarIcon' icon={faPinterestSquare}/>
            <FontAwesomeIcon className='sidebarIcon' icon={faInstagramSquare}/>
         
        </div>
      </div>
    </div>
  )
}
