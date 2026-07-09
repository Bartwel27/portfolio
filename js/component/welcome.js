function Welcome( {devName, srcImg, donateLink} ) {
	return (
		<>
			<div className="wel-cont">
				<div className="msg-cont">
					<h1>
						Coding is Life;
					</h1>
					
					{(devName === "") ? (
						<p>
							I'm a programmer who loves to code all time.<br />
							I develop android and web applications.<br />
							I'm bee
						</p>
					) : (
						<p>
							I'm a programmer who loves to code all time.<br />
							I develop android and web applications.<br />
							I'm {devName}
						</p>
					)}

					<a href={donateLink} target="_blank">
						<button>
							donate now
						</button>
					</a>

					<div className="dis-icons-cont">
						<div className="icon-pad">
							<AndroidIcon id="icon" size="30px" fill="#943D1F" />
							<AppCount count="2"name="App" />
						</div>
						<div className="icon-pad">
							<DesktopIcon id="icon" size="30px" fill="#943D1F" />
							<AppCount count="0" name="App" />
						</div>
						<div className="icon-pad">
							<WebsiteIcon id="icon" size="30px" fill="#943D1F" />
							<AppCount count="18"name="App" />
						</div>
					</div>
				</div>
				<div className="img-illus">
					<img src={srcImg} alt="coding illustration" />
				</div>
			</div>
		</>
	);
}