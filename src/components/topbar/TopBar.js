import React from 'react'
import './TopBar.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFacebookSquare, faTwitterSquare, faPinterestSquare,faInstagramSquare } from '@fortawesome/free-brands-svg-icons'
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';

export default function TopBar() {
    const user = true;
  return (
    <div className='top'>
        <div className="topLeft">
            <FontAwesomeIcon className='topIcon' icon={faFacebookSquare}/>
            <FontAwesomeIcon className='topIcon' icon={faTwitterSquare}/>
            <FontAwesomeIcon className='topIcon' icon={faPinterestSquare}/>
            <FontAwesomeIcon className='topIcon' icon={faInstagramSquare}/>
        </div>

        <div className="topCenter">
            <ul className="topList">
                <li className='topListItem'><Link className='link' to={'/'}>HOME</Link></li>
                <li className='topListItem'><Link className='link' to={'/about'}>ABOUT</Link></li>
                <li className='topListItem'> <Link className='link' to={'/'}>CONTACT</Link></li>
                <li className='topListItem'> <Link className='link' to={'/write'}>WRITE</Link></li>
                <li className='topListItem'>
                    {user && "LOGOUT"}
                </li>
            </ul>
        </div>
        <div className="topRight">
            {
                user ? (
                    <Link className='link' to={'/settings'}>
                    <img 
                        className='topImg'
                        src='https://media.istockphoto.com/id/1300845620/vector/user-icon-flat-isolated-on-white-background-user-symbol-vector-illustration.jpg?s=612x612&w=0&k=20&c=yBeyba0hUkh14_jgv1OKqIH0CCSWU_4ckRkAoy2p73o=' 
                        alt='profile'
                        />
                    </Link>
                ) : (
                    <ul className='topList'>
                        <li className='topListItem'>
                            <Link className='link' to={'/login'}>LOGIN</Link>
                        </li>
                        <li className='topListItem'>
                            <Link className='link' to={'/register'}>REGISTER</Link>
                        </li>
                    </ul>
                )
            }
                <FontAwesomeIcon className='topSearchIcon' icon={ faSearch }/>
        </div>
    </div>
  )
}
