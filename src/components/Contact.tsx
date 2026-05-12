export default function Contact() {
  const contacts = [
    {
      title: 'Address',
      lines: ['12 Rue de Paris', '75001 Paris, France'],
    },
    {
      title: 'Opening Hours',
      lines: ['Mon - Sat: 08:00 - 20:00', 'Sun: 09:00 - 18:00'],
    },
    {
      title: 'Reservations',
      lines: ['+33 1 23 45 67 89', 'hello@eclairdelice.fr'],
    },
  ];

  return (
    <section className="contact-section" id="contact">
      <div className="section-title">
        <span>Contact</span>
        <h2>Visit Our Boutique</h2>
      </div>
      <div className="contact-container">
        {contacts.map((contact, index) => (
          <div key={index} className="contact-card hidden">
            <h3>{contact.title}</h3>
            {contact.lines.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
