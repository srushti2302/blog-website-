import { Link } from 'react-router-dom';
import './post.css';

export default function Post() {
  return (
    <div className='post col-12 col-md-6 col-lg-4'>
      <img
        className='postImg img-fluid rounded'
        src='https://images.unsplash.com/photo-1575936123452-b67c3203c357?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        alt='post'
      />

      <div className='postInfo text-center'>
        <div className='postCats'>
          <span className='postCat'>Music</span>
          <span className='postCat'>Life</span>
        </div>

        <span className='postTitle'>
          <Link className='link' to={'/post'}>
            Lorem ipsum solor sit amit
          </Link>
        </span>
        <hr />

        <span className='postDate'>1 hour ago</span>
      </div>

      <p className='postDesc'>
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Totam ad, sint
        eveniet aliquam eius incidunt, non ab assumenda minima possimus
        doloremque consequatur ipsum beatae laboriosam consequuntur optio velit
        obcaecati quas.
      </p>
    </div>
  );
}
