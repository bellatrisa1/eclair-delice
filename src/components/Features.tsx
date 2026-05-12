export default function Features() {
  const features = [
    {
      title: 'Homemade Fresh',
      description:
        'Prepared every morning following traditional French recipes.',
    },
    {
      title: 'Premium Ingredients',
      description:
        'Madagascar vanilla, Belgian chocolate, and hand-selected fresh fruits.',
    },
    {
      title: 'Parisian Atmosphere',
      description:
        'An elegant universe inspired by the finest French pastry shops.',
    },
  ];

  return (
    <section className="features">
      {features.map((feature, index) => (
        <div key={index} className="feature-card hidden">
          <h3>{feature.title}</h3>
          <p>{feature.description}</p>
        </div>
      ))}
    </section>
  );
}
