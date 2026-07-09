function Header({srcImg, altImg, devLink, devPhone}) {
    return (
		<>
			<div className="header">
                <div className="head-wrape">
                    <div className="img-wrape">
                        <img src={srcImg} alt={altImg} />
                    </div>
                    <div className="nav-btn">
                        <div className="win-nav-btn">
                            <ul>
                                <a href="#">
                                    <li>Home</li>
                                </a>
                                <a href="#about">
                                    <li>About Me</li>
                                </a>
                                <a href="#myskills">
                                    <li>My Skills</li>
                                </a>
                                <a href={devLink} target="_blank">
                                    <li>My Projects</li>
                                </a>
                                <a href={`tel:${devPhone}`}>
                                    <li>Contact me</li>
                                </a>
                            </ul>
                        </div>
                        
                        {/* and-nav-btn */}
                        {AndroidViewMenu()}

                    </div>
                </div>
            </div>
            <WaveIcon0_0_1440_320 fill="#222" />
		</>
	);
}