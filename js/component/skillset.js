
function SkillSet(){
    return(
        <div className="skill-set" id="myskills">
				<div className="skill-wrape">
					<div className="skill-class">
						<h3>What I Do</h3>
						<div className="skill-items">

							<TalentItem
								talentName="Android"
								component={<AndroidIcon id="icon" size="40" fill="#943D1F" />}
							/>

							<TalentItem
								talentName="Desktop"
								component={<DesktopIcon id="icon" size="40" fill="#943D1F" />}
							/>

							<TalentItem
								talentName="Website"
								component={<WebsiteIcon id="icon" size="40" fill="#943D1F" />}
							/>

						</div>
					</div>
					<div className="skill-stack">
						<h3>My Language Stack</h3>
						<div className="lan-stacks">

							<StackIcon component={<PhpIcon id="icon" size="60" fill="silver" />}/>
							<StackIcon component={<LaravelIcon id="icon" size="60" fill="silver" />}/>
							<StackIcon component={<JsIcon id="icon" size="60" fill="silver" />}/>
							<StackIcon component={<ReactIcon id="icon" size="60" fill="silver" />}/>
							<StackIcon component={<TypescriptIcon id="icon" size="60" fill="silver" />}/>
							<StackIcon component={<HtmlIcon id="icon" size="60" fill="silver" />}/>
							<StackIcon component={<CssIcon id="icon" size="60" fill="silver" />}/>
							<StackIcon component={<PythonIcon id="icon" size="60" fill="silver" />}/>
							<StackIcon component={<JavaIcon id="icon" size="60" fill="silver" />}/>
							<StackIcon component={<CppIcon id="icon" size="60" fill="silver" />}/>
							<StackIcon component={<BashIcon id="icon" size="60" fill="silver" />}/>
							<StackIcon component={<AndroidIcon2 id="icon" size="60" fill="silver" />}/>
						
						</div>
					</div>
				</div>
			</div>
    );
}