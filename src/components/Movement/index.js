import React, { useState, useEffect } from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';
import styles from './styles.module.css';

const PAGE_URL = 'https://riskfirst.org/Risk-First-Second-Edition';

export default function Movement() {
    const [formData, setFormData] = useState({
        email: '',
        socialLink: '',
    });
    const [linkedInLoaded, setLinkedInLoaded] = useState(false);
    const [copyStatus, setCopyStatus] = useState('');

    const SUGGESTED_POST = `Software development is risk management.

Just picked up "Risk-First Software Development" — a really interesting way to think about how software actually gets built.

#RiskFirstSoftware`;

    const handleCopyClick = async () => {
        try {
            await navigator.clipboard.writeText(SUGGESTED_POST);
            setCopyStatus('Copied!');
            setTimeout(() => setCopyStatus(''), 2000);
        } catch (err) {
            console.error('Failed to copy text: ', err);
            setCopyStatus('Failed to copy');
            setTimeout(() => setCopyStatus(''), 2000);
        }
    };

    // Load platform SDKs
    useEffect(() => {
        if (typeof window !== 'undefined') {
            // Load LinkedIn SDK
            if (!window.IN) {
                const linkedInScript = document.createElement('script');
                linkedInScript.src = 'https://platform.linkedin.com/in.js';
                linkedInScript.type = 'text/javascript';
                linkedInScript.innerHTML = 'lang: en_US';
                linkedInScript.onload = () => {
                    setLinkedInLoaded(true);
                };
                document.head.appendChild(linkedInScript);
            } else {
                setLinkedInLoaded(true);
            }

            // Load Twitter SDK
            if (!window.twttr) {
                const twitterScript = document.createElement('script');
                twitterScript.src = 'https://platform.twitter.com/widgets.js';
                twitterScript.async = true;
                document.head.appendChild(twitterScript);
            }

            // Load Facebook SDK
            if (!window.FB) {
                const facebookScript = document.createElement('script');
                facebookScript.src = 'https://connect.facebook.net/en_US/sdk.js#xfbml=1&version=v18.0';
                facebookScript.async = true;
                document.head.appendChild(facebookScript);
            }
        }
    }, []);

    // Reinitialize widgets when SDKs load
    useEffect(() => {
        if (typeof window !== 'undefined') {
            // Reinitialize Twitter widgets
            if (window.twttr && window.twttr.widgets) {
                window.twttr.widgets.load();
            }

            // Reinitialize Facebook widgets
            if (window.FB && window.FB.XFBML) {
                window.FB.XFBML.parse();
            }

            // Reinitialize LinkedIn widgets
            if (window.IN && window.IN.parse) {
                window.IN.parse();
            }
        }
    }, [linkedInLoaded]);


    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const subject = encodeURIComponent('Free Risk-First Second Edition request');
        const body = encodeURIComponent(
            `Please send me a free digital copy of Risk-First Software Development (Second Edition).\n\n` +
            `Email: ${formData.email}\n` +
            `Post link: ${formData.socialLink}\n`
        );

        window.location.href = `mailto:risk-first-book@kite9.com?subject=${subject}&body=${body}`;
    };

    return (
        <section className={styles.movementSection}>
            <BrowserOnly>
                {() => {
                    return (
                        <div className={styles.container}>
                            <div className={styles.content}>
                                <h2 className={styles.title}>Read It For Free 🚀</h2>
                                <div className={styles.text}>
                                    <p>
                                        Software development is risk management.  This book shows you how.
                                    </p>
                                    <p>
                                        Want a free copy?  Just share it:
                                    </p>
                                </div>

                                <div className={styles.form}>
                                    <h3 className={styles.formTitle}>👉 Post About It</h3>

                                    <p>Post about this page on LinkedIn, X (Twitter), or your favorite platform.</p>

                                    {/* LinkedIn Share Button */}

                                    <div className={styles.shareButtons}>
                                        <div className={styles.shareWidget}>
                                            <script
                                                type="IN/Share"
                                                data-url={PAGE_URL}
                                                dangerouslySetInnerHTML={{ __html: '' }}
                                            ></script>
                                        </div>

                                        {/* Twitter Share Button */}
                                        <div className={styles.shareWidget}>
                                            <a
                                                href="https://twitter.com/share?ref_src=twsrc%5Etfw"
                                                className="twitter-share-button"
                                                data-url={PAGE_URL}
                                                data-text="Check out Risk-First Software Development - a new way of thinking about how software really gets built!"
                                                data-show-count="false"
                                            >
                                                Tweet
                                            </a>
                                        </div>

                                        {/* Facebook Share Button */}
                                        <div className={styles.shareWidget}>
                                            <div
                                                className="fb-share-button"
                                                data-href={PAGE_URL}
                                                data-layout="button"
                                                data-size="large"
                                            >
                                            </div>
                                        </div>
                                    </div>

                                    <p className={styles.suggestedPostLabel}>Suggested post:</p>
                                    <div className={styles.suggestedPostContainer}>
                                        <div className={styles.suggestedPost}>
                                            {SUGGESTED_POST}
                                        </div>
                                        <button
                                            className={styles.copyButton}
                                            onClick={handleCopyClick}
                                            type="button"
                                        >
                                            {copyStatus || 'Copy Text'}
                                        </button>
                                    </div>
                                </div>

                                <form className={styles.form} onSubmit={handleSubmit}>
                                    <h3 className={styles.formTitle}>👉 Get Your Free Copy</h3>

                                    <div className={styles.formGroup}>
                                        <label htmlFor="email" className={styles.label}>
                                            Email Address *
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            className={styles.input}
                                            required
                                            placeholder="your@email.com"
                                        />
                                    </div>

                                    <div className={styles.formGroup}>
                                        <label htmlFor="socialLink" className={styles.label}>
                                            Link to Your Post *
                                        </label>
                                        <input
                                            type="url"
                                            id="socialLink"
                                            name="socialLink"
                                            value={formData.socialLink}
                                            onChange={handleInputChange}
                                            className={styles.input}
                                            required
                                            placeholder="https://linkedin.com/posts/..."
                                        />
                                    </div>

                                    <button type="submit" className={styles.submitButton}>
                                        Send Me My Free Book
                                    </button>
                                </form>

                                <p className={styles.footerText}>
                                    Help spread the word — and be part of building a better way to think about software.
                                </p>
                            </div>
                        </div>
                    );
                }}
            </BrowserOnly>
        </section >
    );
}
