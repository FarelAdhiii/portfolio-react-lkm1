function Hero({ title, subtitle }) {
    return (
        <section className="hero">
            <div className="hero-content">
                <h1>{title}</h1>
                <p>{subtitle}</p>
                <img src={`${import.meta.env.BASE_URL}images/profil.jpeg`} alt="Foto Profil" className="profile-photo" />
            </div>
        </section>
    );
}

export default Hero;
