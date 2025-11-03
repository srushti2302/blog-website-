import './singlePost.css'
import { faEdit } from '@fortawesome/free-solid-svg-icons'
import {faTrashAlt} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Link } from 'react-router-dom'
 
export default function SinglePost() {
  return (
    <div className='singlePost'>
      <div className="singlePostWrapper">
        <img
            src='https://cdn.pixabay.com/photo/2015/04/23/22/00/tree-736885_1280.jpg'
            alt='img'
            className='singlePostImg'
        />
        <h1 className="singlePostTitle">
            Lorem ipsum dolor sit amet.
            <div className="singlePostEdit">
                <FontAwesomeIcon className='singlePostIcon' icon={faEdit}/>
                <FontAwesomeIcon className='singlePostIcon' icon={faTrashAlt}/>
            </div>
        </h1>
        <div className="singlePostInfo">
            <span className='singlePostAuthor'>Author: 
              <b className='singlePostAuthor'>
                <Link className='link' to={'/posts?username=Srushti'}>
                Srushti
                </Link>
              </b>
            </span>
            <span className='singlePostDate'>1 hour ago</span>
        </div>

        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Inventore consequatur quos quod, beatae repudiandae aspernatur accusantium 
          recusandae sapiente repellat consectetur dicta magnam architecto, nisi nihil!Lorem ipsum dolor, sit amet consectetur adipisicing elit. Inventore consequatur quos quod, beatae repudiandae aspernatur accusantium 
          recusandae sapiente repellat consectetur dicta magnam architecto, nisi nihil!Lorem ipsum dolor, sit amet consectetur adipisicing elit. Inventore consequatur quos quod, beatae repudiandae aspernatur accusantium 
          recusandae sapiente repellat consectetur dicta magnam architecto, nisi nihil!Lorem ipsum dolor, sit amet consectetur adipisicing elit. Inventore consequatur quos quod, beatae repudiandae aspernatur accusantium 
          recusandae sapiente repellat consectetur dicta magnam architecto, nisi nihil!Lorem ipsum dolor, sit amet consectetur adipisicing elit. Inventore consequatur quos quod, beatae repudiandae aspernatur accusantium 
          recusandae sapiente repellat consectetur dicta magnam architecto, nisi nihil!Lorem ipsum dolor, sit amet consectetur adipisicing elit. Inventore consequatur quos quod, beatae repudiandae aspernatur accusantium 
          recusandae sapiente repellat consectetur dicta magnam architecto, nisi nihil!
          <br/><br/>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Inventore consequatur quos quod, beatae repudiandae aspernatur accusantium 
          recusandae sapiente repellat consectetur dicta magnam architecto, nisi nihil!Lorem ipsum dolor, sit amet consectetur adipisicing elit. Inventore consequatur quos quod, beatae repudiandae aspernatur accusantium 
          recusandae sapiente repellat consectetur dicta magnam architecto, nisi nihil!Lorem ipsum dolor, sit amet consectetur adipisicing elit. Inventore consequatur quos quod, beatae repudiandae aspernatur accusantium 
          recusandae sapiente repellat consectetur dicta magnam architecto, nisi nihil!Lorem ipsum dolor, sit amet consectetur adipisicing elit. Inventore consequatur quos quod, beatae repudiandae aspernatur accusantium 
          recusandae sapiente repellat consectetur dicta magnam architecto, nisi nihil!Lorem ipsum dolor, sit amet consectetur adipisicing elit. Inventore consequatur quos quod, beatae repudiandae aspernatur accusantium 
          recusandae sapiente repellat consectetur dicta magnam architecto, nisi nihil!
        </p>
      </div>
    </div>
  )
}
