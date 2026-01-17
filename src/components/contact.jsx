export const Contact = () => {
  
  const handleFormSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const formInputData = Object.fromEntries(formData.entries());

    console.log(formInputData);
    e.target.reset();
  };

  return (
    <section className="contact-container">
      <div className="contact-wrapper">
        <div className="contact-title">
          <h1>Contact Us</h1>
          <p>Let’s get in touch and talk about your next destination</p>
        </div>
        <div className="contact-wrap">

        <form onSubmit={handleFormSubmit} autoComplete="off">
          <input
            type="text"
            name="username"
            placeholder="Enter your name"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            required
          />

          <textarea
            name="message"
            rows="5"
            placeholder="Enter your message"
            required
          ></textarea>
          

          <button className="contact-send" type="submit">
            Send
          </button>
        </form>
        </div>
      </div>
    </section>
  );
};
