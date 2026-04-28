'use client';
import Header from "./menu/Header.jsx";
import Footer from "./menu/Footer.jsx";
import Script from "next/script";
import Link from "next/link";

function Main() {
    return (
        <div className="App">
            <Header />
            <main>
                <div className="center-hor">
                    <h1>"Огурец Спайк" - новый ивент</h1>

                    <div className="mlg-v1">
                        <h3>Подробнее о новом ивенте:</h3>

                        <p>Чтобы получить эксклюзивный скин спайка надо игроку пройти испытание</p>
                        <img src="img/game/event.png"height="300" style={{ borderRadius: '20px' }}/>
                        <p>На получиние скина у игроков будет доступно 7 дней.</p>
                        <p>По нашим прогнозам в течении ивента наши игроки сломают около 25к девайсов.</p>

                        <img src="img/game/spike.png" width="300" height="300" style={{ borderRadius: '20px' }} />

                        <p>А так же мы провели совещание с коллегами и создали эксклюзивный пин пина в честь этого ивента.</p>
                        <img src="img/game/pin.png" width="300" style={{ borderRadius: '20px' }} />

                        <br/><button className="mlg-v1-button" onClick={() => window.open('https://youtu.be/dQw4w9WgXcQ', '_blank')}>Получить пин</button>

                    </div>


                    <div className="mlg-v1">
                        <h2>Brawl Tolk: Огуречный Спайк и многое другое</h2>
                        <div style={{
                            position: "relative",
                            paddingBottom: "56.25%",
                            height: 0,
                            overflow: "hidden",
                            borderRadius: "20px",
                            willChange: "transform, box-shadow, border-radius"
                        }}>
                            <iframe
                                src="https://www.youtube.com//embed/7B0-WJ5QYsc"
                                title="YouTube Playlist"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                style={{position: "absolute", top: 0, left: 0, width: "100%", height: "100%"}}
                            ></iframe>
                        </div>
                    </div>
                </div>
            </main>
            <Footer/>
        </div>
    );
}

export default Main;