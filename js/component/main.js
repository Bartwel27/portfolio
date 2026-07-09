function App() {
    return (
        <>
            <Header 
				srcImg="img/carbon--bee.png" 
				altImg="Bartwel's logo" 
				devLink="https://github.com/bartwel27"
				devPhone="0973077465"/>
			<div className="content">
				<Welcome 
					devName="Bartwel"
					srcImg="img/coding-concept-illustration_114360-22486.jpg"
					donateLink="https://web.beecorp.site/beepay/" />
				
				<About />
				<SkillSet />
			</div>
        </>
    );
}
const cont = document.querySelector(".container");
const root = ReactDOM.createRoot(cont);
const myapp = <App/>;
root.render(myapp);