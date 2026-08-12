import { useEffect } from "react"
import {useState} from "react"

export default function MemeMain() {

    const [memeImages, setMemeImages] = useState([])

    const [meme, setMeme] = useState({
        imageUrl: "http://i.imgflip.com/1bij.jpg",
        topText: "One does not simply",
        bottomText: "Walk into Mordor"
    })

    useEffect(() => {
        fetch('https://api.imgflip.com/get_memes')
            .then(res => res.json())
            .then(data => setMemeImages(data.data.memes))
    }, [])

    function handleChange(event) {
        const {value, name} = event.target
        setMeme(prevMeme => {
            return {
                ...prevMeme,
                [name]: value
            }
        })
    }

    function getMemeImages() {
        const randomMeme = Math.floor(Math.random() * memeImages.length)
        const newMemeUrl = memeImages[randomMeme].url
        setMeme(prevMeme => ({
            ...prevMeme,
            imageUrl: newMemeUrl
        }))
    }

    return (
        <>
            <main>
                <div className="form">
                    <label>
                        Top Text
                        <input 
                            type="text"
                            placeholder="Meme top Text"
                            name="topText"
                            onChange={handleChange}
                            value={meme.topText}
                        />
                    </label>

                    <label>
                        Bottom Text
                        <input 
                            type="text"
                            placeholder="Meme bottom Text"
                            name="bottomText"
                            onChange={handleChange}
                            value={meme.bottomText}
                        />
                    </label>
                    <button onClick={getMemeImages}>Get a new meme image</button>
                </div>

            <div className="meme">
                {/* <img src={meme.imageUrl} /> */}
                <img src={meme.imageUrl} />
                <span className="top">{meme.topText}</span>
                <span className="bottom">{meme.bottomText}</span>
            </div>
            </main>
        </>
    )
}