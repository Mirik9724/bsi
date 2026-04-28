'use client';
import React from "react";
import Footer from "../menu/Footer.jsx";
import Header from "../menu/Header.jsx";

export default function Home() {
    return (
        <>
            <Header />
            <div className="center-hor">
                <h1>Наши планы</h1>

                <div className="mlg-v1">
                    <h2>Список вещей которые мы реализуем в следующих обновлениях</h2>
                    <ul>
                        <li>Платный вход в игру</li>
                        <li>Продавать Шелли за 30 гемов</li>
                        <li>Сделать Эль Примо легендарным бойцом</li>
                    </ul>
                </div>
            </div>
            <Footer />
        </>
    );
}
