import icon from '../images/images.png'

function Header() {
    return (
        <header>
            <div className='img-crop'>
                <img src={icon} alt='meme'></img>
            </div>
            
            <h1>Meme Generator</h1>
        </header>
    )
}

export default Header;