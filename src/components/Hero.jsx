function Hero({ title, subtitle }) {
    return (
        <section className="hero">
            <div className="hero-content">
                <h1>{title}</h1>
                <p>{subtitle}</p>
                <img src="/image/profil.jpeg" alt="Foto Profil" className="profile-photo" />
            </div>
        </section>
    );
}

export default Hero;