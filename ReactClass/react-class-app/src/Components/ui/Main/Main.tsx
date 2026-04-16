import './main.css'
function Main() {
    return (
        <main>
            <section className="">
                <div className="hero">

                    <div className="buttons flex">
                        <a href="#"> Open </a>
                        <a href="#"> Close </a>

                    </div>
                    <h1>
                        HERO SECTION
                    </h1>
                </div>
                <div className="flex main-block">
                    <article className="blck">
                        <img src="../assets/hero.png" alt=""/>
                        
                        block
                    </article>
                    <article className="blck">
                        block
                    </article>
                    <article className="blck">
                        block
                    </article>
                </div>
            </section>
        </main>
    )
}

export default Main