'use client';
import React from "react";
import Footer from "../menu/Footer.jsx";
import Header from "../menu/Header.jsx";

export default function Home() {
    return (
        <>
            <Header />
            <div className="center-hor">
                <div className="mlg-v1">
                    <h2>Privacy</h2>
                    <p>Находясь на сайте вы отказываетесь от всех претензий к нам.</p>
                </div>
            </div>
            <Footer />
        </>
    );
}
