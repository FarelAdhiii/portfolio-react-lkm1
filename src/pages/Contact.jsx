import { useState } from 'react';

function Contact() {
    const [form, setForm] = useState({ nama: "", pesan: ""});
    const [status, setStatus] = useState(null);

    function handleChange(c) {
        setForm({ ...form, [c.target.name]: c.target.value });
    }

    function handleSubmit(t) {
        t.preventDefault();
        if (!form.nama.trim() || !form.pesan.trim()) {
            setStatus({ type: "error", text: "Nama dan pesan wajib diisi."});
            return;
        }
        setStatus({
            type: "success",
            text: "Terima kasih, " + form.nama + "! Pesan kamu sudah terkirim.",
        });
        setForm({ nama: "", pesan: ""});
    }
    return (
        <section className='contact'>
            <h2>Hubungi Saya</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" name="nama" value={form.nama} onChange={handleChange} placeholder='Nama Lengkap' />
                <textarea name="pesan" value={form.pesan} onChange={handleChange} placeholder='Pesan'></textarea>
                <button type='submit'>Kirim</button>
            </form>
            {status && <p className={status.type}>{status.text}</p>}
        </section>
    );
}

export default Contact;