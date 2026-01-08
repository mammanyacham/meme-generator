import { useState, useEffect } from 'react'
import  memeImg  from '../images/meme-img.png';


function Main() {

  const [meme, setMeme] = useState({
    topText: 'arghh!',
    bottomText: 'i hate react',
    memeImg: memeImg
  })

  function handleChange(event) {
    const {value, name} = event.target;

    setMeme(prevMeme => ({
      ...prevMeme, [name]:value, 
    })
    )
  }

  const [allMemeImages, setMemeImages] = useState([])

  useEffect(() => {
    fetch("https://api.imgflip.com/get_memes")
      .then(res => res.json())
      .then(memeImgs => setMemeImages(memeImgs.data.memes))
  }, [])

  function getImage() {
    const randomNumber = Math.floor(Math.random() * allMemeImages.length);
    const newMemeUrl = allMemeImages[randomNumber].url;

    setMeme(prevMeme => ({
      ...prevMeme, memeImg: newMemeUrl, topText: '', bottomText: ''

    }))
  }

  return (
    <>
      <main>
        <div className='container'>
          <label>Top Text
             <input 
              name='topText'
              value={meme.topText}
              onChange={handleChange}
             />
          </label>
         

           <label>Bottom Text
            <input 
              name='bottomText'
              value={meme.bottomText}
              onChange={handleChange}
            />
           </label>
          

          <button onClick={getImage}>Get new meme image</button>
        </div>

        
          <div className='meme'>
            <img src={meme.memeImg}/>
         
          
            <span className='top'>{meme.topText}</span>
            <span className='bottom'>{meme.bottomText}</span>
        </div>
      </main>
    </>
  )
}

export default Main