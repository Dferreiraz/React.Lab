import './styles.css';

export function Contact() {
  return (
    <section id="contato" className="section-contact">
      <h2>Lorem Ipsum is simply dummy text of the printing.</h2>
      <form onSubmit={(event) => event.preventDefault()}>
        <input type="email" placeholder="Enter your email" />
        <button type="submit">Subscribe</button>
      </form>
    </section>
  );
}