'use client';
import React from "react";
import Footer from "../menu/Footer.jsx";
import Header from "../menu/Header.jsx";

export default function Home() {
    return (
        <>
            <Header />
            <div className="center-hor">
                <h1>Спонсоры</h1>


                <div className="mlg-v1">
                    <h2>Наши спонсоры помогли нам с реализацией этого замечательного события.</h2>

                    <ul>
                        <li>Apple - помогли тем, что не мешали.</li>
                        <li>Огуречная ассоциация "Венера" - реализация скина</li>
                        <li>Google - не стали проверить установщик</li>
                    </ul>
                </div>
            </div>
            <Footer />
        </>
    );
}
