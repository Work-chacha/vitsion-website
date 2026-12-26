import React, { useRef, useState } from "react";
import { Instagram, Linkedin, Youtube, Mail, Send } from "lucide-react";
import { toast } from "sonner";
import VoxPageHead from "@/components/vox/VoxPageHead";
import useReveal from "@/components/VoxHero/useReveal";
import "@/components/VoxHero/VoxHero.css";
import "@/components/VoxHero/VoxSections.css";
import "./Events/vox/eventsVox.css";
import "@/components/vox/voxPages.css";

// Contact: the club's channels as stamps on the left, and the message form as a typed letter on
// the right. Sending works exactly as before (POST /api/contact).

const CHANNELS = [
  { label: "Instagram", href: "https://www.instagram.com/vitsionmoviemakers", Icon: Instagram },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/vitsionmoviemakersclub/", Icon: Linkedin },
  { label: "YouTube", href: "http://www.youtube.com/@VITSIONMovieMakers", Icon: Youtube },
  { label: "vitsionmoviemakers@gmail.com", href: "mailto:vitsionmoviemakers@gmail.com", Icon: Mail },
];

const Contact = () => {
  const root = useRef<HTMLDivElement>(null);
  useReveal(root);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });

      if (response.ok) {
        toast.success("Message sent successfully!");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        toast.error("Failed to send message. Please try again.");
      }
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error("Network error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div ref={root} className="evpage vpg">
      <VoxPageHead title="CONTACT" band="Say hello" />
      <div className="vpg-contact">
        <section className="vpg-contact__left" data-reveal="up">
          <h2 className="vpg-title">
            <span>Get in touch</span>
          </h2>
          <p className="vpg-note">For filmmaking queries, collaborations, or general questions, connect with us through any of our official channels.</p>
          <div className="vpg-channels">
            {CHANNELS.map(({ label, href, Icon }) => (
              <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="vpg-channel">
                <Icon aria-hidden="true" />
                <span>{label}</span>
              </a>
            ))}
          </div>
        </section>

        <form onSubmit={handleSubmit} className="vpg-letter" data-reveal="up">
          <i className="vtape vtape--tl" />
          <i className="vtape vtape--tr" />
          <h2 className="vpg-letter__head">Need help?</h2>
          <p className="vpg-letter__intro">Have a specific question or need assistance? Fill this in and we'll get back to you soon.</p>
          <label htmlFor="name">Your name</label>
          <input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" required />
          <label htmlFor="email">Your email</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" required />
          <label htmlFor="message">Message</label>
          <textarea id="message" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="How can we help you?" required rows={5} />
          <button type="submit" className="vpg-btn vpg-btn--stamp" disabled={loading}>
            {loading ? "Sending..." : "Send message"}
            {!loading && <Send aria-hidden="true" />}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
