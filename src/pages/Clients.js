import "./Clients.css";

const Clients = () => {
  const clients = [
    { id: 1, name: "Kaiara Spencer", image: "/assets/client1.jpg" },
    { id: 2, name: "Dave Simpson", image:"/assets/client2.jpg" },
    { id: 3, name: "Ben Thompson",   image: "/assets/client3.jpg" },
    // { id: 4, image: "/assets/client4.jpg" },
    // { id: 5, image: "/assets/client5.jpg" },
    // { id: 6, image: "/assets/client6.jpg" },
    // { id: 7, image: "/assets/client7.jpg" },
    // { id: 8, image: "/assets/client8.jpg" },
    // { id: 9, image: "/assets/client9.jpg" },
  ];

  return (
    <section id="clients" className="clients-section">
      <div className="clients-grid">
        {clients.map((client) => (
          <div className="client-card" key={client.id}>
            <img src={client.image} alt={client.name} />
            <h3>{client.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Clients;
