function About() {
    return(
        <>
            <WaveIcon0_0_1440_320_5px fill="#943D1F" />
			<div className="about-cont">
				<div className="ab-wrape">
                    {/* ab-img */}
					<AboutText
                        devName="Bartwel Mwanza"
                        p1="Hello and welcome to my portfolio website. I am passionatee about computer and technology, and I have been developing web and mobile applications for a long time. I enjoy learning new skills and gaining experience through hands-on development."
                        p2="I am highly motivated to create useful application that improve people's lives. I specialize in web developement using the Laravel framework and React and also mobile app development using Java. I also work on both frontend and backend systems. In addition, i offer servicees such as web and song hosting, online programming classNamees, and sometimes do some online gaming. If you need help with any of these feel free to contact me."
                    />
					<AboutImage srcImg="img/images.jpg" altImg="bartwel's pictures" />
                    {/* ab-img */}
				</div>
			</div>
            <WaveIcon0_0_1440_320_1px fill="#943D1F" />
        </>
    );
}