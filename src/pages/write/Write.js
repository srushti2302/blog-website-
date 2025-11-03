import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import './write.css'
import { faPlus } from '@fortawesome/free-solid-svg-icons'

export default function Write() {
  return (
    <div className="write">
    <img
      className="writeImg"
      src="https://helpx.adobe.com/content/dam/help/en/photoshop/using/convert-color-image-black-white/jcr_content/main-pars/before_and_after/image-before/Landscape-Color.jpg"
      alt=""
    />
    <form className="writeForm">
      <div className="writeFormGroup">
        <label htmlFor="fileInput">
            <FontAwesomeIcon  className="writeIcon" icon={faPlus}/>
        </label>
        <input id="fileInput" type="file" style={{ display: "none" }} />
        <input
          className="writeInput"
          placeholder="Title"
          type="text"
          autoFocus={true}
        />
      </div>
      <div className="writeFormGroup">
        <textarea
          className="writeInput writeText"
          placeholder="Tell your story..."
          type="text"
          autoFocus={true}
        />
      </div>
      <button className="writeSubmit" type="submit">
        Publish
      </button>
    </form>
  </div>
  )
}
