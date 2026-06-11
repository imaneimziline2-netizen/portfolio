"use client";
import { JSX } from "react/jsx-runtime";
import { FormEvent } from "react";

import { useState, ChangeEvent } from "react";

interface FormData {
    name: string;
    email: string;
    message: string;
}

export default function Contact(): JSX.Element {
    const [formData, setFormData] = useState<FormData>({
        name: "",
        email: "",
        message: "",
    });

    const handleChange = (
        e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ): void => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
        e.preventDefault();
        console.log("Form submitted:", formData);
        alert("Message envoyé !");
        setFormData({ name: "", email: "", message: "" });
    };

    return (
        <main>
            <section className="contact-section">
                <div className="contact-info">
                    <h1>ENTRONS EN CONTACT</h1>
                    <h2>Me Contacter</h2>
                    <p>
                        Vous avez un projet en tête ? Remplissez le formulaire.
                    </p>

                    <div className="contact-details">
                        <div className="contact-item">
                            <h3>📧 EMAIL DIRECT</h3>
                            <a href="mailto:imaneimziline2@gmail.com">
                                imaneimziline2@gmail.com
                            </a>
                        </div>
                        <div className="contact-item">
                            <h3>📍 ADRESSE</h3>
                            <p>Béni Mellal, Maroc</p>
                        </div>
                        <div className="contact-item">
                            <h3>⏰ DISPONIBILITÉ</h3>
                            <p>Freelance & CDI</p>
                        </div>
                    </div>

                    <div className="social-links">
                        <a
                            href="https://github.com/imaneimziline2-netizen"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="social-icon"
                        >
                            🐙 GitHub
                        </a>

                        <a
                            href="https://www.linkedin.com/in/imane-imziline-a78a233b1/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="social-icon"
                        >
                            🔗 LinkedIn
                        </a>

                        <a
                            href="mailto:imaneimziline2@gmail.com"
                            className="social-icon"
                        >
                            📧 Email
                        </a>
                    </div>
                </div>

                <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>VOTRE NOM</label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Imane Imziline"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>ADRESSE EMAIL</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="imane@email.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>VOTRE MESSAGE</label>
                        <textarea
                            name="message"
                            rows={5}
                            placeholder="Comment puis-je vous aider ?"
                            value={formData.message}
                            onChange={handleChange}
                            required
                        ></textarea>
                    </div>
                    <button type="submit" className="btn-primary">
                        Envoyer le message
                    </button>
                </form>
            </section>
        </main>
    );
}
